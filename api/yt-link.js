// Vercel serverless funkcija za stranicu /link ("link in bio"): vraća po tri
// najnovija i tri najgledanija DUGA videa s kanala, server-side, tako da
// YouTube API ključ nikad ne ide u preglednik. Frontend (link/index.html)
// poziva /api/yt-link.
//
// Odgovor: { latest: [...], top: [...] }, svaki video { id, title, views, publishedAt }.
// Pad API-ja NIKAD nije 500: status ostaje 200, a ako nema nikakvih podataka
// tijelo je { latest: [], top: [], error: true } — stranica tada sakrije
// video sekcije i ostaje upotrebljiva.
//
// Env varijable (iste kao api/yt-subs.js, ništa novo):
//   YOUTUBE_API_KEY     API ključ s omogućenim "YouTube Data API v3"
//   YOUTUBE_CHANNEL_ID  ID kanala "O novcu" (počinje s "UC...")
//
// KVOTA. search.list ima VLASTITI limit od 100 poziva dnevno, odvojen od
// glavnih 10.000 jedinica (ostali pozivi koštaju po 1). Zato su tri sloja:
//   1) Cache-Control s-maxage=3600 na CDN-u. Vercelov CDN cache je REGIONALAN
//      (i rijetko tražen odgovor može biti izbačen), pa je to samo gornja
//      granica od 24 osvježavanja dnevno PO REGIJI, ne ukupno.
//   2) Memorija modula, dvije odvojene stavke: latest 1 h, top 6 h. Top (jedini
//      koji zove search.list) se mijenja mjesečno, ne satno.
//   3) Tvrdi fallback za top: ako search.list padne ili kvota istekne, vraća se
//      zadnja poznata lista iz memorije bez obzira na starost. Prazna lista samo
//      ako nikad nije uspjelo. Isti princip i za latest. Nakon greške se ponovni
//      pokušaj odgađa (RETRY_*), da prazna kvota ne dobije po jedan poziv na zahtjev.
// Memorija modula živi samo dok je instanca topla i nije dijeljena među regijama.

const API = 'https://www.googleapis.com/youtube/v3';
const MIN_SEKUNDI = 180; // Shorts mogu trajati do 3 min (od listopada 2024.), pa se kraće od 180 s izbacuje: sekcija vodi na duge formate
const TTL_LATEST_MS = 60 * 60 * 1000;      // 1 h
const TTL_TOP_MS = 6 * 60 * 60 * 1000;     // 6 h
const RETRY_LATEST_MS = 5 * 60 * 1000;     // nakon greške latest ne pokušavaj ponovno 5 min
const RETRY_TOP_MS = 30 * 60 * 1000;       // nakon greške top ne pokušavaj ponovno 30 min

let cacheLatest = { data: null, at: 0, retryAt: 0 };
let cacheTop = { data: null, at: 0, retryAt: 0 };
let uploadsId = null; // ID "uploads" playliste ne mijenja se, pa se channels.list zove jednom po instanci

// "PT1H2M3S" / "PT48S" / "P1DT2H" -> sekunde. Live/premijera ima "P0D" -> 0 (isključuje se).
function trajanjeSekundi(iso) {
  const m = /^P(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/.exec(iso || '');
  if (!m) return 0;
  return (+m[1] || 0) * 86400 + (+m[2] || 0) * 3600 + (+m[3] || 0) * 60 + (+m[4] || 0);
}

async function yt(endpoint, params, apiKey) {
  const qs = new URLSearchParams(Object.assign({}, params, { key: apiKey }));
  const r = await fetch(`${API}/${endpoint}?${qs}`);
  if (!r.ok) {
    let reason = '';
    try {
      const j = await r.json();
      reason = (j.error && j.error.errors && j.error.errors[0] && j.error.errors[0].reason) || '';
    } catch (e) { /* tijelo greške nije JSON */ }
    const err = new Error('HTTP ' + r.status + (reason ? ' ' + reason : ''));
    err.status = r.status;
    err.reason = reason;
    throw err;
  }
  return r.json();
}

function jeKvota(err) {
  return err && (err.reason === 'quotaExceeded' || err.reason === 'dailyLimitExceeded' || err.reason === 'rateLimitExceeded');
}

// videos.list za popis ID-eva: naslov, datum, pregledi i trajanje odjednom (1 jedinica).
// Redoslijed se zadržava prema ulaznom popisu, a ne prema redoslijedu odgovora.
async function detalji(ids, apiKey) {
  if (!ids.length) return [];
  const j = await yt('videos', { part: 'snippet,statistics,contentDetails', id: ids.join(',') }, apiKey);
  const mapa = {};
  (j.items || []).forEach((v) => {
    const s = v.snippet || {};
    mapa[v.id] = {
      id: v.id,
      title: s.title || '',
      views: parseInt(v.statistics && v.statistics.viewCount, 10) || 0,
      publishedAt: s.publishedAt || '',
      sekundi: trajanjeSekundi(v.contentDetails && v.contentDetails.duration),
      uZivo: s.liveBroadcastContent === 'live' || s.liveBroadcastContent === 'upcoming'
    };
  });
  return ids.map((id) => mapa[id]).filter(Boolean);
}

function duge(lista, naziv) {
  const proslo = lista.filter((v) => !v.uZivo && v.sekundi >= MIN_SEKUNDI);
  // Provjera praga: u Vercel Logs se vidi najkraći video koji je PROŠAO filter i
  // najduži koji je IZBAČEN. Ako su blizu 180 s, prag je vjerojatno pogrešan.
  const izbaceni = lista.filter((v) => !proslo.includes(v) && !v.uZivo).map((v) => v.sekundi);
  const sekundi = izbaceni.length ? Math.max.apply(null, izbaceni) + ' s' : '-';
  console.log('yt-link: ' + naziv + ': kandidata ' + lista.length + ', prošlo ' + proslo.length
    + (proslo.length ? ', najkraći prošli ' + Math.min.apply(null, proslo.map((v) => v.sekundi)) + ' s' : '')
    + ', najduži izbačeni ' + sekundi);
  return proslo;
}

function izlaz(lista) {
  return lista.slice(0, 3).map((v) => ({ id: v.id, title: v.title, views: v.views, publishedAt: v.publishedAt }));
}

async function dohvatiLatest(apiKey, channelId) {
  if (!uploadsId) {
    const c = await yt('channels', { part: 'contentDetails', id: channelId }, apiKey);
    uploadsId = c.items && c.items[0] && c.items[0].contentDetails && c.items[0].contentDetails.relatedPlaylists && c.items[0].contentDetails.relatedPlaylists.uploads;
    if (!uploadsId) throw new Error('uploads_playlist_not_found');
  }
  // 50 kandidata (maksimum), ne 15: kanal objavljuje puno Shortsa (u 15 najnovijih
  // uploada bilo ih je 12, pa je ostajalo točno 3 duga). Kvota je ista: i
  // playlistItems.list i videos.list koštaju po 1 jedinicu, videos.list prima do 50 ID-eva.
  const p = await yt('playlistItems', { part: 'contentDetails', playlistId: uploadsId, maxResults: 50 }, apiKey);
  const ids = (p.items || []).map((i) => i.contentDetails && i.contentDetails.videoId).filter(Boolean);
  return izlaz(duge(await detalji(ids, apiKey), 'latest'));
}

async function dohvatiTop(apiKey, channelId) {
  const s = await yt('search', { part: 'snippet', channelId: channelId, order: 'viewCount', type: 'video', maxResults: 10 }, apiKey);
  const ids = (s.items || []).map((i) => i.id && i.id.videoId).filter(Boolean);
  const lista = duge(await detalji(ids, apiKey), 'top');
  // search.list rangira približno, pa se poredak potvrđuje stvarnim brojem pregleda
  lista.sort((a, b) => b.views - a.views);
  return izlaz(lista);
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');

  const apiKey = process.env.YOUTUBE_API_KEY;
  const channelId = process.env.YOUTUBE_CHANNEL_ID;
  if (!apiKey || !channelId) {
    console.error('yt-link: not_configured (nedostaje YOUTUBE_API_KEY ili YOUTUBE_CHANNEL_ID)');
    res.setHeader('Cache-Control', 's-maxage=60');
    res.status(200).json({ latest: [], top: [], error: true });
    return;
  }

  const now = Date.now();
  const treba = (c, ttl) => (!c.data || now - c.at >= ttl) && now >= c.retryAt;

  const [rLatest, rTop] = await Promise.allSettled([
    treba(cacheLatest, TTL_LATEST_MS) ? dohvatiLatest(apiKey, channelId) : Promise.resolve(null),
    treba(cacheTop, TTL_TOP_MS) ? dohvatiTop(apiKey, channelId) : Promise.resolve(null)
  ]);

  if (rLatest.status === 'fulfilled') {
    if (rLatest.value) cacheLatest = { data: rLatest.value, at: now, retryAt: 0 };
  } else {
    cacheLatest.retryAt = now + RETRY_LATEST_MS;
    console.error('yt-link: latest greška: ' + rLatest.reason.message + (cacheLatest.data ? ' (vraćam zadnju poznatu listu)' : ' (nema stare liste)'));
  }

  if (rTop.status === 'fulfilled') {
    if (rTop.value) cacheTop = { data: rTop.value, at: now, retryAt: 0 };
  } else {
    cacheTop.retryAt = now + RETRY_TOP_MS;
    const poruka = jeKvota(rTop.reason) ? 'search.list quota exceeded' : 'search.list greška';
    console.error('yt-link: ' + poruka + ' (' + rTop.reason.message + ')' + (cacheTop.data ? ', vraćam zadnju poznatu listu' : ', nema stare liste: top ostaje prazan'));
  }

  const latest = cacheLatest.data || [];
  const top = cacheTop.data || [];
  if (!latest.length && !top.length) {
    // Prazan odgovor ne smije ostati u CDN-u sat vremena (+ stale-while-revalidate)
    res.setHeader('Cache-Control', 's-maxage=60');
    res.status(200).json({ latest: [], top: [], error: true });
    return;
  }
  res.status(200).json({ latest, top });
};
