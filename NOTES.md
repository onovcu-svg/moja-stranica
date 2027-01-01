# NOTES.md — O novcu / moja-stranica

Radni dnevnik projekta. Odluke, ograničenja i otvorene stavke.
**Claude Code: pročitaj ovaj file prije svakog većeg zadatka i ažuriraj ga kad
se donese nova odluka ili zatvori stavka.**

Zadnje ažuriranje: 7. 12. 2026.

---

## 1. Arhitektura — što je ovo

- Statični projekt, **bez build koraka**. Vercel servira datoteke izravno.
- Jedan `index.html` (~9700 linija). React 18 + Babel Standalone učitani s
  **unpkg CDN-a**, JSX se transpilira **u pregledniku** pri svakom učitavanju.
- `support.js` je vendored runtime ("dc-runtime") iz vizualnog buildera kojim je
  stranica izvorno građena. Sadrži `sc-for` / `sc-if` interpreter i `<helmet>`
  premještanje u `document.head`.
- `data-props` JSON blok u `<script type="text/x-dc">` je ostatak istog buildera.
- Serverless rute u `api/`: `subscribe.js` (beehiiv), `contact.js` (Resend),
  `report.js` (Resend + opcionalni beehiiv opt-in), `yt-subs.js` (YouTube API).
- SPA rutiranje: `_pathFor()`, `_stateFromPath()`, `_syncUrl()`, `go(tab)`.
  `vercel.json` ima generički rewrite `/(.*)` → `/index.html`.

---

## 2. NE DIRATI

- **`support.js`** — vendored runtime. Njegov `FULL_PAGE_CSS` se nadjačava iz
  stranicinog vlastitog `<style>` bloka, ne mijenja se u samoj datoteci.
- **Gumb "Preuzmi PDF"** (`pdfPrint`, `window.print()`) — radi ispravno, ostaje.
- **`@media print` pravila** — odvojena od ekranskog prikaza, ispravna.
- **"Sponzorstvo" kao tema u kontakt formi** — ostaje, smislen kanal.
- **Tvrdnje koje su i dalje točne** i ne smiju se brisati kao "prototip tekst":
  - da se izračuni izvršavaju u pregledniku
  - da su EURIBOR, inflacija i prinos korisnikove *pretpostavke*, ne objavljeni podaci
  - disclaimeri da izračun nije financijski savjet
  - napomene o metodama obračuna pojedinih banaka

---

## 3. Donesene odluke

### Privatnost i podaci
- **PDF izvještaj i HTML mail moraju biti svijetli, uvijek**, neovisno od teme.
  (Provjereno 17.8. — već je tako, sve boje hardkodirane, ništa nije trebalo mijenjati.)
- **BCC** (`CONTACT_BCC_EMAIL`) ide samo na `contact.js` (kontakt + edukacija).
  **NIKAD na `report.js`** — taj mail sadrži korisnikove financijske podatke i
  kopija trećoj strani bila bi u sukobu s politikom privatnosti.
- **Privola mora biti eksplicitna, nikad podrazumijevana.** `mailNews` je bio
  `true` po defaultu — ispravljeno na `false`.
- Double opt-in na beehiivu je **uključen i ostaje tako**.

### Tehničke odluke
- **Sve putanje moraju biti apsolutne** (`/support.js`, `/assets/...`).
  Relativne (`./`) lome deep-linkove na rutama s dva segmenta — vidi §5.
- **Ne koristiti `maximum-scale` ni `user-scalable=no`** u viewport tagu.
  Rješenje iOS auto-zooma su inputi na 16px, unutar media querya za mobilni.
- **Inputi 16px samo na mobilnom** (`data-fs="sm"` + `@media (max-width: 767px)`).
  Desktop ostaje netaknut.
- **`html, body { height: auto; min-height: 100dvh; overflow: visible }`** —
  `body` više nije scroll container. `overflow-x:hidden` uklonjen jer je
  promocija `overflow-y` na `auto` lomila sticky header. Provjereno da nije
  štitio od stvarnog horizontalnog overflowa (1024/1440/1920px).
- **PDF pregled na mobilnom koristi CSS `zoom`, ne `transform: scale()`.**
  Breakpoint `@media screen and (max-width: 814px)` — stvarni potreban prostor
  je 794px list + 2×10px vodoravnog padda `.on-pdf-pad`-a, ne proizvoljnih
  830px. `transform` po specifikaciji ne mijenja prostor koji element
  zauzima u layoutu, pa bi `.on-pdf-pad` ostao visok kao neskalirani list i
  ostavio prazninu ispod lista; `zoom` stvarno smanjuje i layout kutiju, pa
  nema viška prostora niti dodatnog JS-a za ručno podešavanje visine
  wrappera. Centriranje ide kroz postojeći `margin:0 auto`, `zoom` ga ne
  remeti. `screen and` u uvjetu jamči da se pravilo nikad ne aktivira pri
  `@media print`. (Napomena: `calc()` nazivnik mora biti duljina, npr. `794px`,
  ne goli broj — inače preglednik tiho odbaci cijelu `zoom` deklaraciju.)
- **4-stupčana usporedbena tablica STANE na 430px** — izmjereno (20.8.2026,
  kredit) s realnim i ekstremnim iznosima (7 znamenki, `−2.469.135,78 €`) i
  dugim labelama ("Prva mjesečna obveza"). Nijedna ćelija horizontalno ne
  prelijeva; duge labele se prelamaju u dva retka (isti kompromis kao PDF-ova
  vlastita tablica). Relevantno ako se ikad odluči prenijeti usporedbu na
  ekran — danas je takva tablica samo u PDF-u (`pdf.usporedba`, kredit).
- **`pdf.rezPdf` je snimka `pdfRez`-a prije dodavanja usporedbe modela
  otplate** (kredit, 20.8.2026). PDF prikazuje `rezPdf` pod "REZULTAT
  IZRAČUNA", mail i dalje dobiva puni `rez` (nedirano, i dalje isti pet
  redaka iz `7119b9d`) — bez ovoga bi PDF prikazao usporedbu dvaput, jednom
  kao plošne retke i jednom kao tablicu "USPOREDBA MODELA OTPLATE". `base()`
  ima `r.rezPdf = r.rezPdf || r.rez`, pa ostalih devet grana `buildPdf`-a
  ne treba dirati — nikad eksplicitno ne postavljaju `rezPdf`, pa im se
  prikaz uopće ne mijenja.
- **Dinamički title/description po ruti** (`getMeta()`, poziva se iz `_syncUrl()`
  na svaku promjenu rute, uključivo popstate). Naslovi kalkulatora/pokazatelja/
  statičnih stranica su ručno pisani, blog naslov dolazi iz `OBJAVE[].naslov`
  (jedan izvor istine), blog description je ručno pisan po članku jer je
  `OBJAVE[].opis` predugačak i pripovjedan za meta description. `og:*` i
  `twitter:*` ažuriraju se istom logikom. **Poznato ograničenje:** ovo je čisto
  klijentska izmjena (nema SSR-a) — pomaže Googleu (izvršava JS pri indeksiranju)
  ali NE social-share crawlerima (Slack/WhatsApp/LinkedIn/X ne izvršavaju JS),
  koji i dalje vide statičke `og:` vrijednosti iz `<head>`-a bez obzira na rutu.
  Vidi §6, poslijelansirna migracija.
  **`<title>` treba poseban tretman, `document.title = ...` nije dovoljno:**
  support.js-ov interni "helmet" mehanizam (vidi §2, NE DIRATI) na svaki
  re-render vraća `<title>` na statički tekst iz izvornog `<helmet>` bloka u
  `index.html` (potvrđeno mjerenjem — dogodi se već unutar par sekundi, npr. uz
  interval rotacije pokazatelja). Meta/og/canonical se ne diraju nakon prvog
  mounta pa njih nije trebalo braniti. `<title>` jest, pa `_guardTitle()` drži
  `MutationObserver` na `<title>` elementu koji odmah vrati željenu vrijednost
  čim je support.js prepiše — bez izmjene same `support.js` datoteke.
- **Nova ruta ili blog članak — tri mjesta, jedna provjera (20.8.2026).**
  Otkad postoji Edge Middleware za social-share crawlere (`middleware.js`,
  opcija 8 iz nalaza o og: tagovima — vidi §6), ruta→meta podatak postoji na
  **tri** mjesta koja moraju ostati usklađena: `getMeta()`/`META_*` tablice
  (plus `OBJAVE[].naslov` za blog naslove) u `index.html` (klijent i
  Google/JS-crawleri), ručna mirror-tablica u `middleware.js`
  (social-share crawleri bez JS-a) i `sitemap.xml` (popis URL-ova). Pri
  dodavanju bilo koje nove rute:
  1. Upiši title/desc u odgovarajuću `META_*` tablicu u `index.html`, kao i
     danas (za blog: naslov u `OBJAVE`, opis u `META_BLOG_DESC`).
  2. Upiši isti title/desc u mirror-tablicu u `middleware.js`.
  3. Dodaj URL u `sitemap.xml` (osim namjerno izvan-sitemapa ruta poput
     `/kalkulatori/refi` — vidi komentar u kodu).
  4. Pokreni `node scripts/check-meta-sync.js` — mora ispisati "usklađeno"
     prije commita. Isti skript je i Vercelov `buildCommand`
     (`vercel.json`), pa razilaženje blokira deploy i ako se ručni korak
     preskoči — vidi niže što napraviti ako sam skript lažno blokira.
  **Od 14.9.2026. ovo je ČETIRI mjesta, ne tri: `/llms.txt` (korijen
  repozitorija) je dodan kao sažet, ručno pisan pregled portala za AI
  agente.** Pri dodavanju rute koja pripada u njegov opseg (kalkulatori,
  pokazatelji, glavne statične rute — NE blog članci pojedinačno, `/llms.txt`
  namjerno linka samo `/blog` kao ulaz, i NE `refi`/`opcije`/`zatvoriti`, iz
  istog razloga kao sitemap) treba ga ažurirati ručno, istim naslovom/opisom
  kao `META_*`. **`llms.txt` NIJE pokriven `check-meta-sync.js`-em ni bilo
  kojom drugom provjerom** — razilaženje se neće otkriti samo od sebe.
  Namjerno nije dodan mehanički check (kao za JSON-LD FAQPage, vidi niže):
  `llms.txt` nije mehanička kopija `META_*` podataka nego uređivačka proza
  (uvodni odlomak o autoru, grupiranje "Ostale rute", namjerno izostavljene
  rute) — provjera bajt-za-bajt bi lažno pucala na svaku namjernu razliku.
  Izvediva, uža provjera bi bila **samo provjera pokrivenosti**: da svaki URL
  iz `sitemap.xml` (minus tri namjerno izostavljene kalkulator-rute i
  pojedinačni blog slugovi) ima odgovarajući link negdje u `llms.txt`, bez
  provjere teksta — isti opseg kao postojeća provjera "blog slug postoji u
  sitemapu". Nije napravljeno u ovom prolazu; vrijedi razmotriti ako se broj
  ruta poveća ili ako se pokaže da se ruta stvarno jednom zaboravi ažurirati
  ovdje.
  **Ako `check-meta-sync.js` blokira deploy lažno** (greška u samoj skripti,
  ne stvarno razilaženje tablica) — ovo se traži u trenutku kad nešto gori,
  pa koraci moraju biti brzi i bez razmišljanja:
  1. **Prvo: Instant Rollback.** Vercel dashboard → Deployments → zadnji
     poznati ispravan deployment → "..." → *Promote to Production* (ili
     *Instant Rollback* ako je ponuđen). Ovo vraća produkciju na stare,
     poznato ispravne bajtove trenutno, bez ikakvog builda — ispravan prvi
     potez bez obzira zašto je zadnji deploy pao.
  2. **Ako baš treba otići live sa TRENUTNIM kodom unatoč skripti:** Project
     Settings → Build & Development Settings → *Build Command* → override
     na prazno (ili `echo skip`) → pokreni novi deploy. Ovo isporučuje
     trenutni kod bez pokretanja provjere.
  3. **Odmah zatim, ne kasnije: vrati `Build Command` na
     `node scripts/check-meta-sync.js && node scripts/check-faq-jsonld-sync.js`
     (vidi `vercel.json`).** Dok override stoji, drift se više ne blokira ni za
     jedan sljedeći deploy, tiho — točno ono što ovaj mehanizam treba
     spriječiti.
- **JSON-LD FAQPage (`<head>`/`<helmet>`) generira se iz `FAQ` niza skriptom,
  ne piše se ručno (14.9.2026).** Nalaz: JSON-LD je bio ručno prepisan jednom
  i otad se razišao od vidljivog `FAQ`-a — ne samo u decimalama, nego su
  nestale cijele rečenice iz tri od četiri odgovora. Treći slučaj tog obrasca
  u projektu, uz `{CPI}` decimale i `report.js` validaciju (vidi bilješku o
  `buildPdf`).
  **Runtime generiranje (JS nakon renderа) namjerno odbačeno:** JSON-LD u
  `<helmet>` je danas sirovi tekst, prisutan u HTML-u PRIJE hidracije — svaki
  crawler koji ne izvršava JS (dio AI crawlera: GPTBot, ClaudeBot,
  PerplexityBot i sl.) ga zato već vidi. Runtime generiranje bi im vratilo
  prazan/zastario blok — regresija, ne popravak. Umetanje `{{ }}` tokena
  izravno u JSON tekst također odbačeno — isti razred greške kao poznati
  SVG-placeholder problem (§5), samo bi posljedica bila nevažeći JSON prije
  hidracije, gore nego zastario-ali-valjan tekst koji postoji danas.
  **Rješenje: generiranje na commit-vrijeme, ne u pregledniku.**
  `scripts/gen-faq-jsonld.js` regexom izvuče `FAQ` niz (isti stil kao
  `check-meta-sync.js`, bez eval-a) i upiše `Question`/`Answer` blok natrag u
  `index.html` — pokreće se ručno kad se `FAQ` promijeni. Odvojena provjera,
  `scripts/check-faq-jsonld-sync.js`, dio je `vercel.json` `buildCommand`-a
  (dijeli funkcije s generatorom, ne duplicira regex) — razilaženje blokira
  deploy, isti mehanizam kao ruta→meta provjera iznad. Middleware.js namjerno
  NIJE dobio JSON-LD: aktivira se samo za 8 social-share crawlera
  (Facebook/LinkedIn/Slack/WhatsApp/Twitter/Telegram/Discord) koji FAQPage
  strukturirane podatke ne konzumiraju — Googlebot i svi ostali crawleri
  prolaze `middleware.js` passthrough i dobivaju puni `index.html`, gdje
  JSON-LD stvarno živi.
- **`componentDidUpdate(prevProps, prevState)` u `Component` NIKAD ne dobiva
  pravi `prevState`.** Otkriveno 18.8. dok se popravljao reset stanja pri
  promjeni kalkulatora: `support.js`-ov wrapper (`StreamableComponent`, vidi
  §2, NE DIRATI) zove `logic.componentDidUpdate(prevProps)` sa SAMO JEDNIM
  argumentom — drugi parametar je uvijek `undefined`. Stari kod
  (`if (prevState && prevState.calcTab !== ...)`) je zbog toga oduvijek bio
  no-op (tiho, bez greške u konzoli) — mail-modal reset pri promjeni
  kalkulatora **nikad nije radio**, unatoč tome što je izgledao ispravno.
  Ne postoji ispravka u `support.js`-u za ovo (vendored, ne dira se) — svako
  buduće `componentDidUpdate` mora pratiti prethodnu vrijednost ručno, preko
  vlastitog polja na instanci (npr. `this._prevX`), nikad preko drugog
  parametra. Vidi `_calcIdent`/`_prevCalcIdent` u `componentDidUpdate` kao
  primjer obrasca.
- **Cip trake ([data-seg]) s `justify-content:center` + `overflow-x:auto`
  odsijecaju sadržaj s obje strane kad je širi od trake**, i početni
  `scrollLeft` ne bude 0 nego na sredini overflowa. Uklonjeno centriranje s
  `data-seg="calc"`, `"pok"`, `"mir"` (jedine trake koje su kombinirale oboje).
  `resetHScroll()` više ne vraća cip-trake na `scrollLeft:0` (moglo bi sakriti
  aktivni cip) — umjesto toga `scrollActiveChipsIntoView()` centrira aktivni
  cip (`[data-seg-active="1"]`). `[data-hscroll]` (tablice, nemaju aktivni
  element) i dalje se vraćaju na 0. Poziva se i na mountu (isti checkpointi
  kao `syncSegs()`, zbog širine cipova ovisne o fontu) radi izravnih ruta čiji
  aktivni cip nije prvi u nizu.
  **Nužno `setTimeout(fn, 0)`, ne `requestAnimationFrame`** — potonji se ne
  pokreće pouzdano (u pozadinskim/nefokusiranim tabovima ga preglednik može
  suspendirati), pa je "popravak" izgledao neaktivan za pod-tabove kalkulatora.
  **NE koristiti `scrollIntoView` za ovo, ni s `block:'nearest'`** — prošao
  kroz sve scroll-ancestore uključivo stranicu i povlačio vertikalni skrol
  (regresija potvrđena na iPhoneu: Pokazatelji su se otvarali usred grafa
  umjesto na vrhu). Umjesto toga `scrollActiveChipsIntoView()` računa poziciju
  cipa ručno (`act.offsetLeft`) i postavlja `container.scrollLeft` izravno —
  to fizički ne može dirati `window`/`document` skrol.
- **Dvije različite strategije pozicioniranja cipa, po traci — ne dirati jednu
  zbog druge.** `calc`/`calcsub` (Kalkulatori) nikad nisu stvarno "poskakivali"
  jer `calc` ne prelazi širinu ekrana (scroll je matematički prikovan na 0), a
  `calcsub` gotovo uvijek slijeće na indeks 0 (prvi podtab obitelji), gdje se
  centriranje uvijek zaokruži na 0. `pok` (i rjeđe `mir`) *stvarno* prelazi
  širinu I ima realne ulazne točke na ne-nulte indekse (sitemap ravnopravno
  promovira svih 5 kategorija), pa je centriranje na svaki klik bilo vidljivo
  pomicanje trake i kad nije nužno. Rješenje, primijenjeno SAMO na `pok`/`mir`
  (`calc`/`calcsub` i dalje idu kroz `scrollActiveChipsIntoView()`,
  nepromijenjeno):
  - `scrollActivePokChipsIntoView()` — minimalni pomak: ako je aktivni cip već
    potpuno vidljiv, `scrollLeft` se uopće ne dira; inače se pomakne baš toliko
    da rub cipa (+12px razmaka) sjedne na rub trake.
  - Mount: umjesto 5 checkpointa (0/120/600ms/`load`/`fonts.ready`, i dalje
    korišteno za `calc`/`calcsub`), `pok`/`mir` čekaju isključivo
    `document.fonts.ready` (uz ~1s fallback ako se `ready` nikad ne razriješi,
    čuvano `_pokChipsPositioned` zastavicom da se ne pozicionira dvaput) — na
    stvarnom uređaju svaki raniji checkpoint može izračunati drugačiju poziciju
    dok se širina cipova slaže s učitanim fontom (`font-display: swap`
    + zaseban `saira-latin-ext.woff2` za dijakritiku), što se vidi kao skok.
  - **`scroll-behavior: smooth` i `el.scrollTo({behavior:'smooth'})` su se u
    testiranju pokazali nepouzdani — `scrollLeft` se ponekad uopće nije
    pomaknuo** (isti obrazac kao ranije otkriveni `requestAnimationFrame`
    problem — API-ji vezani uz animacijski frame ne moraju napredovati u
    pozadinskim/automatiziranim kontekstima, a `scroll-behavior:smooth` je
    interno vezan za isti mehanizam). Zato `scrollActivePokChipsIntoView()`
    postavlja `scrollLeft` izravno, bez animacije — pouzdanost ispravne
    pozicije ima prednost pred glatkim klizanjem. Ako se poslije pokaže da
    animacija na stvarnom uređaju ipak radi, može se dodati naknadno, ali
    provjeriti uživo na uređaju, ne osloniti se na automatizirano testiranje.
- **Skrol na vrh ide točno onda kad se promijeni vrijednost koju `_pathFor()`
  čita** — `tab`, `calcTab`, `pokKat`, `blogOpen` — dakle kad se stvarno
  mijenja URL. Promjena bilo kojeg drugog polja stanja (čip unutar kartice,
  podtab, filter, smjer, model otplate) NIKAD ne skrola, koliko god vizualno
  velika promjena bila.
  Prijašnja formulacija ("bez iznimke", uz nabrajanje "kategorije/podtaba") bila
  je izvor greške: `mirKat` i `projPort` su tretirani kao "podtab" po analogiji
  s `pokKat`, iako prvi ne mijenjaju rutu a `pokKat` mijenja. Provjera je
  mehanička: mijenja li kontrola `_pathFor()` izlaz.
  Jedina iznimka su sidra na podnaslove blog članka (`/blog/<slug>#<id>`, od
  29.12.2026., vidi „Blog: blokovi teksta"); svaka druga PRAVA navigacija ide na
  vrh. `_onPopState` (natrag/naprijed) do 18.8. NIJE resetirao skrol -
  popravljeno dodavanjem istog `window.scrollTo(0,0)` + `resetHScroll()`
  poziva, i postavljanjem `history.scrollRestoration = 'manual'` u
  `componentDidMount()` da preglednikovo vlastito vraćanje skrol pozicije na
  popstate ne poništi taj reset asinkrono.
  Provjereno 19.8.2026: svih 16 mjesta koja mijenjaju rutu ispravno skaču;
  nijedno mjesto ne mijenja rutu bez reseta skrola. Uklonjen `scrollTo(0,0)` s
  pet mjesta koja rutu NISU mijenjala: `projTab`/`projPortChips`/`projPerChips`
  (projPort/projPer), `mirKat` (2. stup A/B/C), `vrstaF` (blog Sve/Video/Blog) -
  potonji radi konzistentnosti s `filter` (kategorija), koji nikad nije skakao.
  `resetHScroll()` OSTAJE na `projTab`/`projPortChips`/`projPerChips`: traka
  `data-seg="projport"` stvarno ima `overflow-x:auto`, a tablica "Svi
  portfelji" je `[data-hscroll]` (`min-width:640px`) - oboje se moraju vratiti
  na lijevi rub pri promjeni. Uklonjen je s `mirKat` (traka `data-seg="pok2"`
  nema `overflow-x`, ne može prijeći širinu) i s `vrstaF` (traka ima samo 3
  kratke oznake, `/blog` nema nijedan `[data-hscroll]`).
- **Publication ID ostaje u git historyju** — nije eksploatabilan bez API ključa,
  rewrite historyja nije vrijedan rizika.
- **GitHub Pages ugašen** (17.8.) — bila je druga živa kopija na
  `onovcu-svg.github.io/moja-stranica/` gdje API rute ne mogu raditi.
  Nikad nije bila indeksirana.
- **`TRZISTE` je NIZ, ne objekt.** Pristup ide isključivo preko `tz(id)`
  helpera. `TRZISTE.inflacija` i sl. daju `undefined`, a `pct()`/`eur()` tiho
  padnu na 0 — pa se greška prikaže kao vjerodostojan podatak, bez ičega u
  konzoli. Tako su tokeni `{CPI}`, `{HPI_RAST}`, `{MIROVINA}`, `{MIR_RATIO}`
  mjesecima pokazivali 0. Isti razred zamke kao `prevState`.
  **Svaki novi tihi fallback mora imati `console.error`** — vrijedi za `tz()` i
  `pokDatum`, tako je i izvedeno.
- **Brojka mora izgledati identično na svim mjestima gdje se pojavljuje.**
  `{CPI}` je bio `pct(...,1)` → "4,5 %" dok kartica ima "4,50 %". Kod svake
  nove metrike provjeriti broj decimala na svim prikazima.
- **Banner "Zadnje ažuriranje" čita `pokDatum`** — jedan izvor istine,
  hoistan uz `pk`, koristi se i za `{{ trzisteMjesec }}` (2990) i za
  `src.kategorija` (9219). Ne pisati drugu paralelnu mapu datuma.
- **Svaki podatak u Pokazateljima ima zapisan primarni izvor u `IZVORI.md`.**
  Prije izmjene ijedne brojke: otvoriti link iz tog filea, nikad pretraživati
  web, nikad medijski portal ni agregator. Nakon izmjene zapisati datum
  provjere. Izvori se međusobno razlikuju u metodologiji i bazi — mijenjanje
  izvora je urednička odluka, ne tehnička.
- **`style-<pseudo>` je podržan atribut u `support.js`, ne greška.**
  `collectProps()` hvata svaki atribut koji počinje sa `style-` i generira
  pravi `<style>` s pravilom `.scpN:<pseudo>{...!important}`. Koristi se
  ~113 puta u `index.html` (npr. `style-hover` na linkovima). Element može
  imati i `style` i `style-hover` — to su različita imena atributa, ne
  duplikat. Ne "popravljati" u zaseban CSS.
- **`style-hover` pravila se omotavaju u `@media (hover: hover)` zakrpom na
  `insertRule`** (zakrpa je u prvom `<script>` u `<head>` u `index.html`, PRIJE
  `support.js`; stanje 12. 11. 2026.). Razlog: na dodirnim uređajima (iOS) `:hover`
  ostaje zalijepljen nakon dodira, pa gumb za temu, FAQ pitanje, info "i" i
  PDF/mail gumbi ostaju crveni ili povećani kao da su aktivni, a u zaglavlju
  na iPadu bi uz stranicu koja je stvarno aktivna (`ACC`) bio crven i zadnje
  dodirnuti link. `support.js` to ne može (vendored, NE DIRATI), a atribut
  `style-hover` ne prima medija-uvjet; pseudo-ime ide doslovno u selektor, a
  `@media` u vrijednosti ne prolazi kroz `importantify`. Isto vrijedi za dva
  statička pravila `a:hover` i `.on-dark a:hover` u `<style>` bloku: ona su
  omotana izravno u izvoru, jer ne prolaze kroz `support.js`.
  **Ovisnost, poznata:** zakrpa djeluje samo dok runtime pravila ubacuje kroz
  `CSSStyleSheet.insertRule` (danas `createPseudoSheet` u `support.js`). Ako se
  runtime ikad promijeni (npr. `adoptedStyleSheets` ili `textContent`), zakrpa
  tiho prestaje raditi i hover se vraća na nezaštićen, bez greške u konzoli.
  Provjera nakon svake zamjene `support.js`: u učitanoj stranici ne smije biti
  nijedno golo pravilo `.scpN:hover` izvan `@media (hover: hover)`.
  Uvjet je `hover: hover`, ne `any-hover: hover`: `any-hover` bi vratio
  zalijepljeni hover na iPadu s mišem. Cijena: iPad s priključenim mišem nema
  hover ukrase (prihvaćeno, rijetka kombinacija).
- **`:active` (pritisak) postoji samo na dodiru** (stanje 12. 11. 2026.): isti
  mehanizam, ista zakrpa. Zakrpa je proširena na `hover|active`: `style-hover` ide
  u `@media (hover: hover)`, `style-active` u `@media (hover: none)`. Na desktopu
  hover već daje povratnu informaciju prije klika, a bez ovog razdvajanja bi
  hover `!important` (0,2,0) pobjeđivao običan `:active`. Dva izvora pravila:
  1. **Opće pravilo** u statičkom `<style>` bloku, u `@media (hover: none)`:
     `:is(a, button)[style*="border-radius"]:not([data-seg-active]):not(:disabled):active { transform: scale(.98) }`.
     Samo OBLIKOVANI elementi (pilule, kružići, kartice), prepoznati po inline
     `border-radius`. Tekstualni redovi (FAQ pitanja pune širine, navigacija,
     podnožje, poveznice u tekstu, logotip) namjerno nisu uključeni: scale(.98) na
     redu od 394 px pomaknuo bi tekst bočno ~4 px, što je trzaj, ne pritisak.
     Čipovi i segmentirane trake (`data-seg-active`) isključeni su jer nemaju
     vlastitu pozadinu (skalirao bi se samo tekst, ~1 px, nevidljivo); njihova
     povratna informacija je klizni indikator nakon klika.
  2. **`style-active`** na pojedinom elementu, za ono što opće pravilo ne
     hvata: danas samo blog kartica (`div` s nevidljivim preklapajućim `<a>` preko
     cijele kartice). `:active` se prenosi na roditelje, pa pritisak na `<a>`
     aktivira karticu.
  **Ovisnost, poznata:** opće pravilo hvata elemente po inline `border-radius`. Ako
  element izgubi radijus (ili se stil premjesti u klasu), tiho ispadne iz pravila:
  gubitak učinka, ne kvar. Bazni `transition` namjerno NIJE dodan: pritisak
  animira samo elemente čiji inline `transition` već sadrži `transform` ili
  `all` (oko 62 % oblikovanih); ostali (mail, PDF, "Očisti polja", info "i",
  tickerski redovi) skaču za 2 %, što je prihvaćeno. Zakrpa ostaje fail-safe:
  ako `insertRule` nestane, `style-active` bi djelovao i na desktopu (jedna
  kartica); opće pravilo ostaje ispravno jer je statičko.
  Zalijepljeni hover i stvarni pritisak na iOS-u nije moguće reproducirati u
  Chromeu; provjerava se na uređaju.
- **`TRZISTE` retci imaju opcionalno polje `dec`** (broj decimala u tickeru),
  isti obrazac kao postojeći `fmt`. `tickList` čita `x.dec ?? 0` za eurske
  stavke i `x.dec ?? 2` za postotke (`9022`) — **zadana vrijednost ovisi o
  formatu, nije univerzalno 2.** (Ispravljeno 14.9.2026. — prijašnja tvrdnja
  "bez `dec` stavka ostaje na 2 decimale" vrijedila je samo za postotke;
  eurske stavke bez `dec` padaju na 0 decimala.) Postavljeno `dec: 1` na `hpi`
  i `dec: 2` na `mirovina`/`placaProsjek` jer kartice i sažetak prikazuju te
  brojke s decimalama — vidi pravilo o identičnom prikazu brojke. **Svaka
  eurska stavka koja se drugdje prikazuje s decimalama MORA imati eksplicitan
  `dec`** — bez njega tiho pada na 0, kao što je `placaProsjek` dugo činio
  (ticker "1.555 €" naspram kartica "1.555,00 €", nađeno u audit-u 4.9.2026.,
  ispravljeno 14.9.2026.).
- **Cjeloviti nalaz prije lansiranja: `AUDIT-2026-08-18.md`** (89 potvrđenih
  nalaza po kategorijama, s brojevima linija i dokazima, 11 oborenih s
  obrazloženjem, i popis onoga što je provjereno i ispravno).
- **`/api/report` prihvaća SAMO whitelistane naslove i zatvorene obrasce
  vrijednosti** (`dec1d4a`). Bio je otvoreni mail relay: primatelj, subject i
  tijelo pod kontrolom pošiljatelja, bez autentikacije. Sad: `naslov` mora biti
  jedan od 10 iz `buildPdf` grana, svaka vrijednost mora proći jedan od
  obrazaca (eur, postotak, trajanje, datum, broj+riječ, euro s postotkom u
  zagradi, raspon dvaju iznosa sa strelicom, kratka oznaka), labele imaju
  vlastiti širi obrazac. Nijedan URL, `@` ni slobodna rečenica ne može doći u
  mail. Izračun se NE prenosi na server — mail i ekran ostaju na istom `pdf`
  objektu (6898), pa se brojke ne mogu razići.
- **PRAVILO: svaki novi red u `buildPdf` mora proći `report.js` validaciju.**
  Inače mail tiho pukne na 400 i korisnik dobije grešku bez objašnjenja. Ovo je
  već dvaput uhvaćeno u testu: `'Da, do 1.200 €'` (7091, bonus u kalkulatoru
  plaće) i `"667 € → 419 €"` (8482, model otplate "Rate") — oba su legitimni
  fiksni stringovi koje prvi obrasci nisu pokrivali. Šest labela sadrži `%` i
  zagrade (`"Doprinos I. stup, 15 %"`, `"Osobni odbitak (koeficijent 1,0)"`),
  zato labele imaju širi obrazac od vrijednosti. Treći par u projektu koji se
  mora držati usklađen bez mehanizma koji to jamči — kao `{CPI}` decimale i
  `TRZISTE` niz-kao-objekt.
- **`sazetak` više ne ide u mail.** Proza se ne može validirati (10 predložaka
  × ternari unutar svakog). Klijent ga i dalje šalje, server ga ignorira. Mail
  nosi `rez`/`male`/`param`. Ako se ikad vrati, treba mu vlastiti mehanizam.
- **`savjet` i `metoda` ne idu u mail.** `posaljiIzvjestaj` šalje samo
  `naslov`/`sazetak`/`rataLabel`/`rata`/`male`/`rez`/`param`. `metoda` se ne
  šalje uopće, `savjet` se nikad ni ne čita u `buildPdf`. Ista klasa slobodne
  proze kao `sazetak` — ne može se validirati. Izmjene tih tekstova ne diraju
  `report.js`.
- **`reply_to` u `contact.js` (153) NIJE ranjivost.** Primatelj je fiksan
  (`CONTACT_TO_EMAIL`), a adresa pošiljatelja je već vidljiva u tijelu maila
  prije nego odgovoriš. Ne dirati.
- **beehiiv koristi SCC, NE Data Privacy Framework.** Provjereno u beehiiv-ovom
  vlastitom DPA (SCC Module 2, Controller-to-Processor, Odluka Komisije
  2021/914). Ne pisati DPF u politici privatnosti — jedan sekundarni izvor to
  tvrdi, ali je u suprotnosti s njihovim pravnim dokumentom. Resend je
  drugačiji slučaj: tamo DPF stoji.
- **`"trailingSlash": false` u `vercel.json` je namjerno (7. 12. 2026.).**
  Svaki URL s kosom crtom (`/blog/`, `/edukacija/`, `/kalkulatori/hub/`,
  `/link/`, ...) dobiva 308 na oblik bez nje, uz SAČUVAN query
  (`/blog/?utm_source=bio` → `/blog?utm_source=bio`). Prije su `/blog` i `/blog/`
  oba bila 200 s istim sadržajem (dupli URL-ovi; middleware bi crawlerima stavio
  canonical s kosom crtom). Provjereno na Preview deployu, ne lokalno: `vercel
  dev` pri tom redirectu GUBI query, produkcijski Vercel ga čuva — zato se ovo
  ne smije testirati samo lokalno. Posljedice: `/link` ovisi o `?utm_source=bio`,
  pa pri svakoj promjeni routinga ponovo provjeriti query. Ovo je i preduvjet za
  budući popis ruta/pravu 404 (stavka 1 u POZNATE-GRESKE): bez 308 bi svi oblici
  s kosom crtom padali na 404.
- **Atribut s `{{ }}` koji ima mrežnu posljedicu MORA imati `sc-camel-`
  prefiks (`sc-camel-src="{{ … }}"`).** Cijeli predložak je u sirovom HTML-u i
  preglednik ga parsira prije nego `support.js` hidrira stranicu. Običan
  `<img src="{{ x }}">` zato odmah pokrene zahtjev za doslovnim URL-om
  `{{ x }}`; zbog relativne putanje na dvosegmentnim rutama to je
  `/kalkulatori/{{ x }}`, a catch-all rewrite na njega vrati cijeli HTML
  (36–715 KB prije nego preglednik prekine skidanje, kad runtime prepiše
  `src`). Primjer je bio `najVideo.thumb` (index.html:386) na SVAKOJ ruti.
  S prefiksom u sirovom HTML-u nema `src` pa nema zahtjeva, a runtime iz
  `sc-camel-src` postavlja isti React prop (provjereno: nijedan zahtjev s `{{`,
  sličice se prikazuju na `/`, `/blog`, `/kalkulatori/hub`, člancima). Isti
  prefiks vrijedi za svaki budući `src`, `srcset`, `poster` i slično; običan
  tekst i atributi bez mrežnog učinka ne trebaju ga. Ista klasa problema kao
  `{{ a.d }}` u SVG atributima (tamo su posljedica greške u konzoli, vidi
  POZNATE-GRESKE.md). Provjera da nema novih: `grep -nE '<img[^>]*[^-]src="[^"]*\{\{' index.html`
  (mora vratiti 0), te u pregledniku `performance.getEntriesByType('resource')`
  filtrirano na `{{`.
- **Slike portala su smanjene i prebačene u WebP (7. 12. 2026.).** Ukupno
  602 901 B → 79 966 B (−87 %). Nove datoteke, isti obrazac imena:
  `mark-on-light/dark.webp` (96 px), `logotype-on-light/dark.webp` (273 px),
  `intercapital-logo.webp` (480 px), `logotype-on-light-860.webp` (860 px, samo
  vodeni žig PDF-a). Sve su **lossless** WebP (veličina je dovoljno mala, a
  logotipi imaju oštre rubove), pa su pikseli identični smanjenom PNG-u.
  Dimenzije su 2–4× veće od prikazanih (retina).
  - **Vodeni žig PDF-a koristi zasebnu kopiju od 860 px** (prikaz 430 px,
    opacity .055, rotate −24°, 6 ponavljanja); zaglavlje PDF-a (visina 42 px)
    koristi običan `logotype-on-light.webp`. `@media print` nije mijenjan, samo
    putanje slika. Usporedba PDF-a prije/poslije (Chromium, kreditni
    kalkulator): stranica 2 identična; vodeni žig ≤6/255 samo na rubu glifa,
    logo u zaglavlju ≤47/255 samo na rubovima. Prihvaćeno.
  - **WebP vodeni žig potvrđen na iPhoneu u Safariju (7. 12. 2026.)** — PDF
    se ispisuje s vidljivim žigom, ovisnost o WebP-u u ispisu je zatvorena
    (Chromium i Safari iOS provjereni). Ako se ikad ponovi problem u nekom
    drugom pregledniku, vraća se SAMO ta jedna datoteka u PNG (860 px, smanjen
    iz originala od 1370 px) i putanja na retku s `logotype-on-light-860.webp`
    u `index.html`.
  - **Stari PNG-ovi uklonjeni iz `assets/` (7. 12. 2026.)**: `mark-on-light`,
    `mark-on-dark`, `logotype-on-light`, `logotype-on-dark`,
    `intercapital-logo` (`.png`). Prije brisanja provjereno da ih ništa u repou
    ne referencira. Dostupni su u git povijesti do commita `f518dca` (npr.
    `git show f518dca:assets/logotype-on-light.png`), a `logotype-on-light.png`
    od 1370 px je izvor za eventualni PNG žig. U `assets/` ostaju samo
    favicon/touch ikone i `og-image.jpg`.
  - **Svijetla i tamna varijanta učitavaju se obje** jer `<sc-if>` sakriva
    granu tek nakon hidracije (~7 KB viška); poznato, namjerno ostavljeno
    (POZNATE-GRESKE.md). Datoteka vodenog žiga isto se dohvaća pri startu
    stranice jer je `<img>` u sirovom predlošku.
- **`aria-label` ne traži `sc-camel-` prefiks** — `support.js` ga propušta
  nepromijenjeno za obične DOM elemente (432-440). Prefiks postoji samo za
  pravu camelCase sintaksu bez crtice. Svih 76 polja obrasca ima `aria-label`
  izveden iz vidljivog labela; `id`/`for` parovi se NE koriste (tražili bi
  generiranje jedinstvenih id-eva, `aria-label` je dovoljan za dostupno ime).
- **Blog kartice koriste "stretched-link" obrazac, ne `<a>` oko cijele kartice.**
  Unutar kartice postoji YouTube `<a>` (aktivan na svim objavama), pa bi
  omotavanje dalo ugniježđeni `<a>` — nevažeći HTML. Rješenje: kartica ostaje
  `<div>` s `position:relative`, dobiva nevidljivi `<a href="/blog/<slug>">`
  preko cijele površine. **Oba trebaju eksplicitan `z-index`** — unutarnji div
  sa sličicom je `position:relative` i kasnije u DOM-u, pa bez toga prekriva
  overlay (otkriveno `elementFromPoint`-om, ne vidi se iz koda).
- **`otvoriLink` je `lnk(otvoriClanak)`** (vidi niže, "Navigacija je na
  `<a href>`"): `preventDefault()` samo kad nije pritisnut Cmd/Ctrl/Shift/Alt.
  Bezuvjetni `preventDefault()` gasi otvaranje u novom tabu — točno funkciju
  radi koje je stretched-link i uveden. Alt je dodan 11. 11. 2026. (gasio je
  preuzimanje linka).
- **`prenesi()` (refi → kredit) postavlja `kIzvor` u callbacku drugog
  `setState`**, ne u prvom. U prvom bi ga `componentDidUpdate` obrisao u istom
  ciklusu (reset lista, promjena `_calcIdent`), pa banner "Iz refinanciranja"
  nikad nije bio vidljiv. Reset lista i `_calcIdent` mehanizam su netaknuti —
  banner i dalje ispravno nestaje pri prelasku na treći kalkulator.
- **`faqGrupe` ima dvije grupe: "Pokazatelji" i "Kalkulatori".** Druga se puni
  iz `CALC_META[*].faq`. `FAQ` niz se NE mijenja jer se renderira i na
  naslovnici (9676); dva pitanja koja se preklapaju s `CALC_META` verzijama
  izostavljena su samo iz spoja. `CALC_META.faq` ne koristi tokene (statični
  brojčani primjeri u tekstu) — ako se ikad promijeni npr. stopa zdravstvenog
  doprinosa, ti primjeri se neće sami ažurirati.
- **Traka filtera vrste na `/blog` prikazuje se samo kad postoje obje vrste
  objava** — isti obrazac kao `imaKats`. Danas su sve objave video pa je traka
  skrivena; prvi tekstualni članak s `vrsta: 'blog'` je vraća automatski.
- **`visualViewport` korekcija za fiksnu traku** (`_onVVResize`,
  `--mob-rez-shift`, `data-mob-rez`, `_prevHasMobRez`): sluša `resize`/`scroll`
  i preračunava se pri montiranju trake. Na desktopu i Androidu je korekcija
  uvijek 0, dakle no-op. **NE rješava iOS bug iz §6** — provjereno na uređaju
  dvaput. Ne graditi na pretpostavci da radi.
- **`overflow: clip` reže obje osi.** Kad se štiti samo vodoravno širenje,
  koristi `overflow-x: clip`. Shorthand je 20.8. odsjekao tooltip na desktopu
  (`d506ea7` → `72ed82f`).
- **--soft je #696972 u svijetloj temi** (4,94:1 na --sec, 5,43:1 na --bg).
  Prijašnji #71717A davao je 4,40:1 na --sec, ispod AA praga za sitan tekst.
  Tamna tema (#A1A1AA) nije mijenjana — 7,76:1 ima rezervu, a tamnjenje bi
  hijerarhiju spustilo ispod korisne razine.
- **Boja pomoćnog teksta postoji na TRI mjesta**, bez zajedničkog izvora:
  CSS varijabla `--soft`, JS konstanta `SOFT` (7942, boji neaktivne tabove i
  čipove kroz `seg()`), i PDF predložak (oko 4334–4468, deset literala).
  Sva tri su 8.9.2026. postavljena na `#696972` za svijetlu temu. Pri svakoj
  budućoj promjeni provjeri sva tri — nema mehanizma koji ih drži usklađenima.
  Boje grafova koje koriste istu nijansu (8877, 9372, 9488) NISU pomoćni tekst
  i namjerno se ne mijenjaju.
- **Točka je decimalni znak kad nema zareza, ima točno jednu točku i iza nje
  jednu ili dvije znamenke.** Inače je razdjelnik tisućica. Prije 19.10.2026.
  `parseHR` je micao sve točke, pa je "3.5" postajalo 35 a "1500.50" postajalo
  150.050 — tiho, bez upozorenja, u svih 62 putanje unosa.
  Posljedica koju treba znati: pri uređivanju formatiranog iznosa, brisanje
  zadnje znamenke ("150.000" → "150.00") čita se kao 150, ne kao 15.000.
  Vidljivo je odmah u polju.
- **Rok se unosi u godinama ILI mjesecima (prekidač god. | mj. uz polje).**
  Šest polja: `kGodine` (kredit), `rGodine` i `rSlobodno` (refinanciranje),
  `oMax` i `oMin` (kraći ili duži rok), `zGodine` (zatvoriti ili ne); svako ima
  vlastiti ključ jedinice (`ROK_POLJA`, `kGodineJed` …). Fiksni period
  kombinirane stope (`kFiks`) NAMJERNO ostaje samo u godinama, bez prekidača —
  banke ga tako navode. U izračun ulazi samo `rokMj()` (zaokruženi broj
  mjeseci); polje čuva ono što je korisnik upisao. Pretvorba pri prebacivanju
  jedinice je točna u oba smjera (god × 12; mj ÷ 12 bez zaokruživanja, prikaz
  na dvije decimale: 82 mj = 6,83 god).
  **Rezultati se NE prilagođavaju odabranoj jedinici** — svugdje ostaje
  "X g. Y mj." Parametri u PDF-u i mailu za cijele godine ostaju bajt-identičan
  stari tekst ("7 god. (84 mjeseci)"), "X g. Y mj." samo kad rok nije cijela
  godina; oba oblika već prolaze `report.js`, koji nije mijenjan.
  Granice: 1 mjesec do 360 mjeseci (kredit, refinanciranje, kraći/duži: duži
  ≥ 2 mj., kraći ≥ 1 mj. i manji od dužeg). Zatvoriti nema gornju granicu
  (izmjereno 35 godina: račun je ispravan). Kraći/duži rok prikazuje se kao
  "30 g. 0 mj." (bilo "30 god.").
  Vidljive promjene ponašanja:
  1. Polje roka u kreditu za unos 7,5 prikazivalo je "8", a račun je koristio
     90 mjeseci. Prikaz je sad "7,5".
  2. Kraći/duži rok i treći scenarij refinanciranja prihvaćaju decimale
     umjesto tihog zaokruživanja na cijele godine.
  3. Donja granica roka je 1 mjesec (bilo 12 mjeseci u kreditu i zatvoriti,
     1 godina u refinanciranju, 1–2 godine u kraćem/duljem roku).
  4. Ispravak "kraći rok mora biti manji od dužeg" ide na duži minus 1 MJESEC
     (bilo minus 1 godina): duži 10 g., kraći 12 g. → kraći "9 g. 11 mj."
     (bilo "9 god.").
  5. "Prenesi u kredit" iz refinanciranja prenosi točne mjesece (bilo
     zaokruženo na cijele godine).
  6. Polje fiksnog perioda (`kFiks`) prikazivalo je "3" za unos 2,5, a račun je
     koristio 2,5 godine. Prikaz je sad "2,5" (`NUM_DEC.kFiks` na 2).
  Kredit, refinanciranje i kraći/duži rok računaju najviše s 360 mjeseci. Unos
  iznad toga se i dalje steže, ali uz upozorenje: "Rok otplate od 35 g. 0 mj.
  prelazi najveći mogući. Izračunato s 30 g. 0 mj." (stari tekst "duži od 40
  godina" ostao je samo za zatvoriti, koji nema gornju granicu).

- **Blog članak može imati blok „Izvori" (`izvori` u `BLOG_TEKST`).** Poveznice
  unutar rečenice NISU podržane: `x` se ispisuje kao običan tekst (`{{ b.x }}`), pa
  se HTML escapira i prikazuje doslovno — izmjereno, `<a>` ostaje tekst. Zato
  vanjski izvori idu u zaseban blok nakon teksta (poveznica na drugi članak je
  cijeli redak, blok `v`): `[{ n, u, d }]`, `u` mora počinjati s
  `https://` (provjerava `check-meta-sync.js`, renderer inače ne ispisuje
  poveznicu). Napomena o jeziku se računa iz oznake `l` po izvoru (`l: 'hr'` =
  hrvatski; bez oznake = engleski, pa stariji članci ostaju isti): svi hrvatski
  → nema napomene, nijedan → „Izvori su na engleskom jeziku", mješovito →
  „Dio izvora je na engleskom jeziku". Prvi članak s izvorima:
  `sto-najbogatiji-rade-drugacije`. **`llms.txt` ne prima pojedinačne blog
  članke** (vidi gore, „Nova ruta ili blog članak").

- **Napomena na vrhu blog članka (`BLOG_NAPOMENE`, 19.12.2026.).** Sivi okvir
  iznad teksta članka, namijenjen napomenama koje se pišu nad već objavljenim
  tekstom — prvenstveno kad članak **zastari** (npr. zakon je u međuvremenu
  izglasan). **Zastarjeli članak se ne briše ni ne prepisuje:** tekst ostaje
  netaknut, a na vrh dolazi napomena s poveznicom na novi članak.
  - **Gdje je:** konstanta `BLOG_NAPOMENE` u `index.html`, između `BLOG_VEZE` i
    `OBJAVE` (izvan područja koja `check-meta-sync.js` reže za `BLOG_TEKST` i
    `OBJAVE`). Prikaz je u predlošku članka (`clanak.imaNapomenu` /
    `clanak.napomena`), mapiranje u objektu `clanak` pored `slicni`.
  - **Oblik unosa:** ključ je slug članka koji napomenu ima, vrijednost je lista
    dijelova koji se ispisuju redom, bez razmaka među njima (razmak se piše u
    samom `t`). `{ t: '…' }` daje **obični tekst**, `{ t: '…', clanak: '<slug>' }`
    daje **poveznicu** na `/blog/<slug>` (isti `href` + klik bez reloada kao
    kartice „Pročitaj i ovo"). Primjer: `'hrvatski-investicijski-racun-2027': [
    { t: 'Zakon je u međuvremenu izglasan — ' }, { t: 'pogledaj novi članak o
    HIR-u', clanak: 'hrvatski-investicijski-racun-hir' }, { t: '.' } ]`.
  - **Što se promijenilo:** okvir je prije bio `disclaimerRano`, **hardkodiran
    na jedan slug** (`50-eura-mjesecno-u-etf`, tekst upisan u ternarni izraz u
    `clanak`). Sada se uključuje unosom u `BLOG_NAPOMENE` za bilo koji članak;
    tekst za `50-eura-mjesecno-u-etf` preseljen je doslovno. Izmjereno prije i
    poslije (1440 i 375 px, svijetla i tamna tema: tekst, pravokutnik, stilovi,
    položaj redaka, susjedni elementi, visina stranice) — **identično**. Uz
    `promoIstaknuto` (podebljani okvir ispod) i dalje vrijedi stari uvjet po
    slugu; njega ova promjena ne dira.
  - **Provjera:** `check-meta-sync.js` od sada provjerava da **slug članka s
    napomenom** i **svaki `clanak:` u napomeni postoje u `OBJAVE`** (pokvarena
    poveznica na vlastiti članak pada u buildu umjesto da mjesecima ostane
    neprimijećena). Ispis: „N blog napomena (M poveznica)". Provjereno
    negativnim testom na kopiji s pogrešnim slugom (exit 1).
  - **Sidro:** unos s `clanak` smije imati i `sidro` (`id` podnaslova u ciljnom
    članku): `{ t: '…', clanak: '<slug>', sidro: '<id>' }`.
  - **Stil poveznice:** boja naglaska (`--acc`) i podcrtano — portal nema drugi
    stil za poveznice u tekstu. Isti stil koristi blok `v`.

- **Blog: blokovi teksta (`BLOG_TEKST[slug].blocks`, prošireno 29.12.2026.).**
  - `p` odlomak, `li` stavka, `h` podnaslov, `h3` manji podnaslov. `h` i `h3`
    smiju imati `id` (mala slova, brojke i crtice, jedinstven u članku).
  - `v` — redak s poveznicom na drugi članak: `{ t: 'v', x: 'tekst', clanak:
    '<slug>', sidro: '<id>' }` (`sidro` neobavezan). Ključevi `clanak` pa `sidro`
    tim redoslijedom — tako ih čita `check-meta-sync.js`.
  - `t` — tablica: `{ t: 't', stupci: [...], redovi: [[...]], veze: [...], logo:
    [...] }`. `veze` i `logo` su neobavezni i poravnati s `redovi` po rednom
    broju (prazan niz = nema). Veza ide na prvi stupac samo ako počinje s
    `https://`. Na mobitelu se tablica pomiče unutar okvira, prvi stupac stoji.
  - `uska: true` (neobavezno na `t`) — za tablicu s kratkim vrijednostima koja
    na mobitelu stane bez vodoravnog klizanja: nema najmanju širinu, a do 600 px
    ima manji razmak u ćelijama, vrijednosti u jednom retku i prvi stupac bez
    zadane širine. Bez polja tablica je kao prije. Nakon dodavanja provjeriti na
    360 i 375 px da stane (duga vrijednost se ne lomi pa širi tablicu).
  - Tablica nema `x`: novi tip bloka bez `x` mora se uvrstiti u `tekstBloka`
    (vrijeme čitanja).
  - Logotipi banaka: `assets/banke/` (preuzeti sa službenih stranica banaka
    29.12.2026., SVG očišćen, rasterski smanjeni u WebP; nisu preoblikovani ni
    prebojani). Bez okvira: stoje na podlozi tablice, lijevo, jednake visine
    (22 px, mobitel 18 px). Bijela podloga samo u tamnoj temi i samo za one na
    popisu u CSS-u (`.on-dark .on-tbl-logo img:is(...)`); novi logotip s tamnim
    slovima dodati tamo.

- **Sidra u blogu.** `/blog/<slug>#<id>` skače na podnaslov ispod ljepljivog
  zaglavlja (`skociNaSidro`). Položaj se računa iz `offsetTop`, ne iz
  `getBoundingClientRect` — ulazna animacija članka pomiče ga za 14 px. Skok se
  ponavlja do 1,2 s (hidracija, font) i prekida čim korisnik dotakne stranicu.
  Spremljeni skrol (natrag/naprijed) pamti se po `pathname + hash`.

- **Objava bez videa (bez `yt`).** Oznaka „Blog", bez poveznica na YouTube i bez
  poziva na video (i kad su `cta*` polja već upisana). Slika: `slika` (ima
  prednost i kad postoji `yt`) > YouTube sličica > `/assets/og-image.jpg`
  (`slikaObjave`). Video na početnoj uzima prvu objavu koja ima `yt`, ne nužno
  `OBJAVE[0]`. Dodavanje `yt` je jedina izmjena potrebna da postane videočlanak.

- **Ulaganje (mod "rast"): ukupno razdoblje (uplate + isplata) staje na 70 godina
  (`HARD_STOP`, bilo 50).** Stara granica nije imala objašnjenje u kodu, a 40 godina
  uplate dopuštalo je samo 10 godina isplate, dok je realan scenarij 40 + 25–30.
  Podignuta na 70 nakon provjere da formule ne pucaju (s inflacijom i bez, do 70+1)
  i da PDF ostaje isti (nema tablice po godinama, samo tekstualni redovi). Uz fazu
  isplate najveća uplata je 69 (ostaje barem jedna godina isplate), bez faze isplate 70;
  najveća isplata je 70 minus uplata. Prije je uplata od 50 davala fazu isplate
  "51.–51. godina", dakle ukupno 51 — ispravljeno.
  Veći unos se i dalje steže, ali uz upozorenje: "Uplata od 75 god. prelazi najveću
  moguću. Izračunato s 70 god." (uz fazu isplate "…prelazi najveću moguću uz fazu
  isplate. Izračunato s 69 god.") i "Isplata od 25 god. prelazi najveću moguću za
  uplatu od 40 god. Izračunato s 30 god." Upozorenje "duže od 60 godina" ostalo je
  samo za kalkulatore cilja i inflacije, koji ne stežu na 50/70.
  **Graf:** na ekranu užem od 860 px (`!wide`) i uz više od 50 godina jedan stupac
  predstavlja dvije godine (vrijednost na kraju para, zadnja neparna godina ostaje
  sama), uz oznaku "1 stupac = 2 godine" na osi; na širem ekranu uvijek stupac po
  godina. Razlog: na 430 px 70 stupaca po godina imalo bi 2,1 px (100 bi imalo
  0,6 px), a agregirano 7,3 px. Prag je vezan uz širinu ekrana, ne uz broj godina,
  da široki ekran ne gubi detalj. Statična rečenica u kartici "Faza isplate" čita
  granicu iz konstante.

- **Navigacija je na `<a href>`, ne na `<button>` (5.–11. 11. 2026., commiti
  `5fbb8ac`, `e861ddb`, `9fbf1dd`, `71dc8b2`, `539471e`).** Što je pretvoreno i
  što namjerno ostaje gumb: POZNATE-GRESKE.md, §2. Pravila:
  - **Omotač `lnk(fn)` i pravilo da se poveznice rade preko njega.** Svaka
    navigacija koja mijenja adresu je `<a href="…" sc-camel-on-click="{{ … }}">`
    s handlerom `this.lnk(...)`; nikad `<button>` koji zove `go()` i nikad ručni
    `preventDefault()` u pojedinom handleru. `lnk` vraća kontrolu pregledniku na
    Cmd/Ctrl/Shift/Alt (novi tab, prozor, preuzimanje), a plain klik dobiva
    `preventDefault()` pa `fn()`; srednja tipka šalje `auxclick`, pa ne stiže do
    handlera. `go(tab, patch)` prima neobavezan `patch` stanja.
  - **`href` dolazi iz istog izvora istine kao klik.** Statične poveznice
    (zaglavlje, podnožje, CTA, linkovi na privatnost) imaju **literalan** `href`
    u predlošku, vidljiv i crawlerima bez JS-a. Izračunate (kartice, čipovi,
    ticker, veze) koriste `hrefFor(patch)` = `_pathFor` nad stanjem + patch koji
    klik postavlja. Ticker i `applyStopa` dijele tablicu `TICK_POKAZATELJ`.
  - **Kanonske adrese: "Kalkulatori" vodi na `/kalkulatori/hub`, "Pokazatelji"
    na `/pokazatelji/inflacija`** (`on.lnkCalc`, `on.lnkPok`). Prije je klik
    vodio na zadnje otvoreni kalkulator/kategoriju (`go('calc')` čita
    `calcTab`/`pokKat` iz stanja): skriveno stanje, a poveznica mora voditi
    tamo gdje piše. Klik se tako namjerno razilazi od starog ponašanja.
  - **Regresije koje funkcionalni testovi ne vide, a mjerenje prije/poslije
    hvata (obje su se dogodile):**
    1. **`color:inherit` kad element nema inline boju.** Gumb nasljeđuje boju
       (`button{color:inherit}`), a `<a>` dobiva globalno `a{color:#DC2626}`
       (`.on-dark a{color:#EF4444}`), pa tekst kartice bez inline `color`
       postane akcentne boje. Uhvaćeno na hub karticama i pregledu kalkulatora,
       isto vrijedi za logo, autorski blok, "Pročitaj i ovo" i hero sličicu.
       Prije pretvorbe provjeri ima li element inline `color`.
    2. **`display:inline-block` kad roditelj nije flex ili grid.** `<button>` je
       `inline-block`, `<a>` je `inline`: vertikalni padding prestane gurati
       okolinu, a raspored se pomakne (11 px kod "Sva pitanja i odgovori →").
       Isti razlog zadržava `inline-block` na linkovima usred rečenice:
       `inline` bi ih raspao na dva retka ("Politici / privatnosti"), gumb se
       prelamao kao cjelina.
  - **`syncSegs` selektor mora obuhvatiti i `<a>`.** U grani "nijedan čip nije
    aktivan" čipovi se boje s `querySelectorAll('button, a')`; samo `button`
    ostavlja čipove-poveznice bijele na srušenom indikatoru (isti rub kao
    `58a3aa5`). Provjereno: "← Svi kalkulatori" iz kalkulatora, otvaranje i
    zatvaranje PDF pregleda. Funkcija `scrollActivePokChipsIntoView` ne postoji;
    sve trake obrađuje `scrollActiveChipsIntoView`.
- **`/link` je zasebna statička stranica, ne dio SPA** (stanje 6. 12. 2026.).
  "Link in bio" landing za promet s Instagrama i TikToka, cilj mu je YouTube
  kanal. Datoteke: `link/index.html`, `link/o-novcu.png`, `link/icon-192.png`
  ("Sutra ću") i `api/yt-link.js`. Vanilla JS i inline CSS, **bez Reacta,
  Babela i `support.js`**; jedini vanjski resurs su YouTubeove sličice
  (`i.ytimg.com`). Fontovi su self-hostani iz `assets/fonts/`: Saira (ista
  datoteka kao na portalu) i Nunito Sans (`nunito-sans-latin.woff2`,
  `nunito-sans-latin-ext.woff2`, varijabilni wght, Google Fonts v19, preuzeto
  6. 12. 2026. s `fonts.gstatic.com/s/nunitosans/v19/…`; koristi ga samo traka
  Sutra ću, težine 600 i 800; nije subsetiran jer fonttools nije instaliran).
  Preload za `saira-latin` i `saira-latin-ext`. `<meta
  name="robots" content="noindex, follow">`, **nije u `sitemap.xml`**. Putanje
  slika su apsolutne (`/link/...`). Logotip je zasebna, manja kopija
  (`link/o-novcu.png`, 24,6 KB) umjesto `assets/logotype-on-light.png` (116 KB; od 7. 12. 2026. ta je datoteka
  obrisana, portal koristi `logotype-on-light.webp`, 9,8 KB):
  odluka radi učitavanja, jer posjetitelj s Instagrama nema cache portala.
  - **Rutiranje:** statička datoteka ima prednost pred rewriteom `/(.*)`.
    Potvrđeno na produkciji za ostale statičke datoteke i lokalno s `vercel dev`
    (stvarni `vercel.json` + `middleware.js`) za `/link`, `/link/` i
    `/link/index.html`. `vercel.json` nije mijenjan.
  - **`middleware.js`:** matcher izuzima `/link` (`link(?:/|$)`, ne pogađa npr.
    `/linkovi`). Bez toga bi social crawleri za `/link` dobili meta naslovnice,
    a ne stranicin vlastiti `<head>`. Ruta se NE upisuje u META tablice;
    `check-meta-sync.js` ne traži statičke datoteke.
  - **`api/yt-link.js`:** po tri najnovija i najgledanija DUGA videa, prag
    **180 s** (Shorts od listopada 2024. mogu trajati do 3 min). `search.list`
    ima vlastitu kvotu od 100 poziva dnevno, a Vercelov CDN cache je regionalan
    (24 osvježavanja dnevno vrijedi po regiji), pa je uz `s-maxage=3600` i
    memorija modula: latest 1 h, top 6 h, s tvrdim fallbackom na zadnju poznatu
    listu (nikad starija lista nije lošija od prazne). Odgovor je uvijek 200,
    `error: true` samo ako nema ničega. Prazan odgovor se u CDN-u drži samo
    60 s. U Vercel Logs piše najkraći video koji je prošao filter i najduži koji
    je izbačen (provjera praga), te "search.list quota exceeded" pri padu kvote.
  - **Cache za fontove:** `vercel.json` ima zaseban blok `headers` za
    `/assets/fonts/(.*)`: `Cache-Control: public, max-age=31536000, immutable`
    (blok je ispred `rewrites`, `rewrites` nije diran). Datoteke nemaju hash u
    imenu, pa se font koji se mijenja MORA spremiti pod NOVIM imenom (i
    ažurirati `@font-face`/preload), inače posjetitelji godinu dana drže stari.
    `vercel dev` ne primjenjuje taj `Cache-Control` na statičke datoteke (ostaje
    `max-age=0, must-revalidate`, iako druga zaglavlja iz `headers` primjenjuje),
    pa se ispravnost provjerava tek na produkciji.
  - **Sučelje:** kad API padne ili je lista prazna, sekcija (i njezina linija)
    nestaje; skeleton ima iste dimenzije kao konačni sadržaj (CLS 0). Svi linkovi
    na YouTube i portal dobivaju `utm_source=bio`.

### Sadržaj
- Kontakt uklonjen iz mobilnog izbornika, radi simetrije s desktopom. Forma
  dostupna preko footera, "O meni", FAQ CTA-a i politike privatnosti.
- Sekcija `/sponzori` i linkovi "Uvjeti sponzorstva" / "Kako funkcionira
  sponzorstvo" uklonjeni. Naslovi, opisi i logotipi sponzora **ostaju**.
- Regija Resenda: **EU (Irska, eu-west-1)**. Metapodaci se ipak obrađuju u
  SAD-u pod DPF-om — tako i piše u politici privatnosti.
- **Nagrada na naslovnici (21. 12. 2026.).** Jedan blok u hero sekciji, ispod
  uvodnog teksta (dva odlomka) a iznad gumba „Isprobaj kalkulatore" / „Edukacije
  za tvrtke". Nadnaslov „Nagrada 2026" (Saira 600, 13 px, akcent boja,
  `letter-spacing:.04em`, kao ostali nadnaslovi na portalu — bez velikih slova),
  ispod njega službeni naziv **doslovno**: „Nagrada Akademije Zagrebačke burze za
  doprinos edukaciji o tržištu kapitala" (Saira 500, 16 px, `--ink`,
  `text-wrap:balance`, najviše dva retka). Sve centrirano, bez crte, ikona, okvira
  i medalja. Cijeli blok je jedna poveznica (`target="_blank" rel="noopener"`) na
  objavu na zse.hr; adresa i datumi u `IZVORI.md`. Bez trajnog podcrtavanja:
  podcrtava se samo tekst nagrade (ne nadnaslov), samo na hover
  (`.hero-nagrada:hover .hero-nagrada-t`, u `@media (hover: hover)`). Razmak
  iznad i ispod bloka jednak je razmaku odlomak → gumbi (`clamp(26px,4vh,36px)`).
  Odbačene varijante: sitni potpis ispod fotografije (preslab) i kartica ispod
  fotografije. `<a>` mora imati `display:block` i `color:inherit` (globalno
  pravilo za `a` inače boji tekst u akcent).
- **Nagrada na „O meni" i u JSON-LD-u (21. 12. 2026.).** Kartica u bloku „Mediji"
  (`PRESS`, prvi element jer je niz poredan od najnovijeg): `tip: 'Nagrada'`,
  medij „Zagrebačka burza", datum „10. prosinca 2026." (dan dodjele; objava na
  zse.hr je od 11. 12.), poveznica na objavu. Naslov bloka „Gostovanja i
  spominjanja." namjerno nije mijenjan. **JSON-LD `Person` je ručno pisan** (kao i
  `WebSite` i `WebApplication`; generira se samo `FAQPage.mainEntity`) i
  `check-faq-jsonld-sync.js` ga ne provjerava (uspoređuje samo dio od
  `"mainEntity":[`). Polje `award` dodano 21. 12. 2026.: „Nagrada Akademije
  Zagrebačke burze za doprinos edukaciji o tržištu kapitala (2026.)" — tekstualno
  polje, za više nagrada postaje niz. Mora odgovarati onome što je vidljivo na
  stranici (naslovnica i „O meni"); ako se kartica ili blok na naslovnici ukloni,
  ukloni i `award`.

---

## 4. Env varijable (Vercel, Production + Preview)

| Varijabla | Svrha |
|---|---|
| `RESEND_API_KEY` | Resend, slanje mailova |
| `CONTACT_TO_EMAIL` | primatelj upita — `kontakt@onovcu.hr` |
| `CONTACT_FROM_EMAIL` | pošiljatelj, mora biti na verificiranoj domeni |
| `CONTACT_BCC_EMAIL` | rezervni primatelj (opcionalno) |
| `BEEHIIV_API_KEY` | newsletter |
| `BEEHIIV_PUBLICATION_ID` | newsletter |
| `YOUTUBE_API_KEY` | broj pretplatnika |
| `YOUTUBE_CHANNEL_ID` | broj pretplatnika |

Development okruženje je zaključano na Hobby planu — ne treba.
**Ključevi se postavljaju isključivo kroz Vercel dashboard, nikad u terminal ni chat.**

---

## 5. Poznati problemi i njihova povijest

### Riješeno 29. 8. – 1. 9. 2026.
- **Tooltip pretplatnika odsijecao se na desktopu** (`72ed82f`) — `overflow: clip`
  iz `d506ea7` reže OBJE osi, ne samo vodoravnu. Tooltip je na desktopu
  `position:absolute` i viši od sekcije koja ga sadrži, pa se odsijecao na
  njenoj granici — vidio se samo naslov. Zamijenjeno s `overflow-x: clip`.
  **Pravilo: `overflow: clip` nikad kao shorthand kad se štiti samo jedna os.**
  Ikona uz broj pretplatnika istaknuta crvenim obrubom i slovom — kartica koju
  otvara sadrži zanimljiv sadržaj, a ikona je izgledala kao standardni info
  gumb.
- **Thumbnail najnovijeg videa bio je hardkodiran** (`f2d77f4`) —
  `najVideo.thumb` je postojao i ispravno se računao iz `OBJAVE[0].yt`, ali se
  nigdje nije koristio; `src` je imao upisan YouTube ID. Naslov i link na istoj
  kartici ažurirali su se automatski, slika nije — pa bi svaki novi video dobio
  stari thumbnail dok ga netko ručno ne promijeni. Popravljen mehanizam, ne
  vrijednost.
- **Novi blog članak** (`3426550`) — „Sve o tvojoj plaći", kategorija Navike.
  Prvi članak otkad postoji middleware, dakle prvi stvarni test pravila o tri
  mjesta. `check-meta-sync.js` prošao: 38 ruta, 15 slugova.
  **Odluka: „posto" u blog prozi, „%" u kalkulatorima i pokazateljima.** Prije
  je bilo izmiješano (6 članaka „posto", 3 „%"). Postojeći članci nisu mijenjani.
- **Meta naslov bloga pratio „Videi"** (`5a82cdf`) — izbornik je promijenjen u
  „Blog & Video" (`42ac38d`), ali meta naslov i opis ostali su na „videi".
  Nesklad vidljiv u tabu i u rezultatima pretrage. Izmijenjeno na oba mjesta.
- **Tekstovi u hero sekcijama** (`6770276`, `c84d1d4`, `577163e`) — novi naslov
  i podnaslov na `/blog`, nova rečenica na `/projekti`, nova druga rečenica u
  hero tekstu naslovnice.
- **Plaće, lipanj 2026.** (`19ff14a`) — 1.555 € neto, 2.184 € bruto, 1.345 €
  medijalna, 1.850 € medijalna bruto. `TRZISTE.placaProsjek` dobio stvarni
  `prev` (1552) — dosad je bio jednak `val`, pa strelica u tickeru nikad nije
  pokazivala promjenu.
- **Udjeli mirovine u plaći preuzimaju se od HZMO-a** (`1d1047c`) — portal ih je
  računao iz vlastitih konstanti. HZMO ih objavljuje doslovno, s izričito
  navedenim razdobljem plaće koje koristi. Preuzimanje uklanja rizik razilaženja
  kad DZS objavi noviji mjesec a HZMO još koristi stariji.
  Usput ispravljeno: `STUP1.mirovina40` bio je 879,17 €, HZMO objavljuje
  879,28 €. Razlika od 11 centi bila je uzrok zašto je izračun davao 56,6 %
  umjesto 56,65 %.
  Postotci se prikazuju na dvije decimale — na jednoj bi 56,65 % zaokružilo na
  56,7 % i prestalo biti doslovno preuzeto.
- **HZMO i HNB, srpanj 2026.** (`c4c30d1`) — mirovina 722,01 €, udjeli 46,43 %
  i 56,57 %. HZMO sad računa s lipanjskom plaćom od 1.555 €, pa se
  `STUP1.prosjecnaPlaca` konačno promijenila — to je bilo namjerno odgođeno u
  `1d1047c`.
  `mirovina40Mjesec` više nije zaseban literal nego čita `ZADNJE_HZMO` — izvor
  ne navodi zaseban mjesec za tu brojku, pa je prijašnja tvrdnja o „mjesec iza"
  povučena.
  HNB: stambeni 2,91 % / EKS 3,27 %, gotovinski 5,39 % / EKS 5,71 %.
  **Zamka: mediji su naveli „gotovinski 5,29 %" — to je redak „Za ostale
  namjene", ne „Gotovinski nenamjenski krediti".**

### Riješeno 18. 8. 2026.
- **Stanja kalkulatora "curila" na sljedeći kalkulator/sekciju.** Otvoreni
  accordion "Kako koristiti kalkulator", mail modal, PDF pregled i napredne
  opcije ("+") ostajali su otvoreni nakon prelaska na drugi kalkulator, drugu
  sekciju (`go()`) ili pod-tab. Uzrok: `componentDidUpdate` nikad nije dobivao
  `prevState` (vidi §3) pa je stari uvjet bio no-op. Popravljeno praćenjem
  identiteta kalkulatora ručno (`_prevCalcIdent`); uneseni podaci (iznosi,
  e-mail adresa u modalu) namjerno ostaju sačuvani.
- **Aktivni čip nije vidljiv u kategorijskim trakama.** Na `/pokazatelji`
  (i drugdje) traka je pri prvom otvaranju bila skrolana na sredinu
  (`justify-content:center` + `overflow-x:auto` odsijeca simetrično), a
  `resetHScroll()` je nakon toga vraćao na `scrollLeft:0`, sakrivajući aktivni
  čip ako nije prvi. Vidi §3.
- **Sažetci u Pokazateljima pokazivali 0,0 % / 0,00 €** — `TRZISTE` je niz a
  tokeni su mu pristupali kao objektu. Vidi §3. Popravljeno u `d71eb73`.
- **Nedovršena rečenica u sažetku inflacije** ("...koštala 100,00 € danas
  više.") — dovršena i gramatički ispravljena, iznos preko tokena
  `{KOSARICA_100}`, izveden iz `tz('inflacija')`, nije hardkodiran.
- **Banner "Zadnje ažuriranje" pokazivao isti datum za sve kategorije** — za
  Nekretnine netočan ("lipanj 2026." umjesto "prvo tromjesečje 2026.").
- **Tablica cijena po m² po gradovima uklonjena** (`4ffd793`) — brojke bez
  potvrdivog izvora, MPGI ne objavljuje jedinstvenu cijenu za Grad Zagreb.
  Zamijenjena karticom s objašnjenjem i linkom na MPGI. Detalji u `IZVORI.md`.
- **Rast cijena nekretnina bio 11,0 %, DZS objavio 14,3 %** (`1d74c37`).
  Usput otkriveno da ticker formatira sve postotke na 2 decimale fiksno, pa je
  ista brojka bila "14,3 %" na kartici i "14,30 %" u tickeru — riješeno
  poljem `dec`.
- **`/api/report` bio otvoreni mail relay** (`dec1d4a`) — bilo kome, bilo
  kakav tekst, s verificirane domene. Rizik je bio suspenzija Resenda ili
  blacklist `onovcu.hr`, nakon čega prestaju raditi sve tri forme. Vidi §3.
- **`image-slot.js` obrisan** (`701036a`) — 1225 linija, 64 KB, nula referenci,
  ali se deployao i bio javno čitljiv na `onovcu.hr/image-slot.js`, uz interne
  detalje razvojnog alata u komentarima. README.md ispravljen.
- **Politika privatnosti tvrdila dvije neistine** (`701036a`) — pohranu teme u
  pregledniku (`localStorage` = 0 pojava) i obradu newslettera unutar EGP-a
  (beehiiv je američki). Oboje ispravljeno.
- **Lažna potvrda uspjeha na sve tri forme** (`d280f9f`) — `t0` s korisnikovog
  sata; pomaknut sat naprijed davao je 200 bez slanja maila uz punu potvrdu.
- **Rate limit se sam produžavao** (`d280f9f`) — odbijeni zahtjev je pomicao
  prozor.
- **Privola za newsletter nije se bilježila serverski** (`d280f9f`).
- **`null` se prikazivao kao nula u Pokazateljima** (`e31b8fb`) —
  `isFinite(null) === true`. Promjena kroz razdoblje za gotovinske kredite bila
  je +5,42 pp umjesto −0,06 pp; medijan plaće 0,00 € dok je tekst dva reda
  iznad govorio da nije riječ o nuli.
- **`/cesta-pitanja` prikazivala samo pola pitanja** (`a5c2516`) — 24 od 50.
  Nedovršena implementacija, ne urednička odluka.
- **Meta, rute, klizači, meni, `_syncUrl`** (`285ea67`) —
  `/kalkulatori/povijest` nasljeđivao naslov kalkulatora plaće; čip "Mediji"
  slao temu "Sponzorstvo"; `/kalkulatori` tiho otvarao plaću; `pokOd/pokDo` bez
  uparivanja; mobilni meni ostajao otvoren na Natrag; četiri putanje
  preskakale `_syncUrl`/skrol.
- **Pristupačnost** (`96dd7d4`) — 76 polja bez dostupnog imena, blog kartice
  bez `href`.

### Riješeno 19. 8. 2026.
- **`ZADNJE_HZMO` odvojen od `ZADNJE_HANFA`** (`64029a6`). HZMO (1. stup) i
  HANFA (2./3. stup) su različite institucije s vlastitim kalendarima; to što
  danas nose istu vrijednost je slučajnost. `STUP1.mirovina40Mjesec` je treća,
  neovisna vrijednost. Obrisan mrtvi kod (`STUP3.razdoblje`, `mjHnb`,
  `mjPlace`, `mjHanfa`).
- **HPI izračuni miješali tromjesečno očitanje s godišnjim prosjekom**
  (`e445976`, `205a75e`). Tooltip je pokazivao 10,9 % dok kartica pokazuje
  14,3 %, a "Ukupni rast", "Prosjek godišnje" i "kupiš X m²" bili su
  kontaminirani u ZADANOM prikazu. Uveden `HPI_PUNE` — zadnji redak ostaje
  kao podatak ali ne ulazi u aritmetiku. Tekst prepisan: 115,6 % i 23,2 m²
  za 2015.–2025., "danas" zamijenjeno stvarnom godinom.
- **Tablica `SEKTORI` uklonjena** (`ed23250`) — od 21 vrijednosti samo 2 su
  bile objavljene, 1 u izravnoj suprotnosti s izvorom (farmaceutska
  proizvodnja 4.281 € nasuprot DZS-ovom izričitom maksimumu od 2.364 €), 18
  bez izvora. Miješala je dvije razine NKD klasifikacije, a prikazivala se
  pod "Izvor: DZS, statistika plaća".
- **Blok "Aktivnost tržišta" (`NEK_AKT`) uklonjen** (`a4ca504`) — nijedna od
  8 provjerenih vrijednosti nije odgovarala izvoru. Kupoprodaje 79–87 %
  previsoke (36.400 nasuprot 20.293 stanova), a smjer OBRNUT: portal je
  prikazivao rast dok je tržište palo 21,7 % (2025.) i 9,7 % (2024.).
  Zamijenjeno karticom sa stopama promjene iz DZS priopćenja (−42,2 % broj,
  −35,4 % vrijednost) i kvartalnim rastom 3,3 %.
- **"Rata prva → zadnja" za model rata** (`7a24501`) — filter `bal > 0.01`
  odbacivao je zadnji mjesec i prikazivao pretposljednju ratu. Za anuitete ima
  smisla (zadnja rata je ostatak), za rate nema — svaki mjesec ima drugačiju
  ratu jer kamata pada.
- **Gumb natrag, odsječeni čip, pilula na hubu** (`6d0c638`) — `_onPopState` je
  bezuvjetno zvao `scrollTo(0,0)`; native `scrollRestoration` ne pomaže u SPA
  jer preglednik pokušava vratiti poziciju dok React još prikazuje staru
  stranicu. Rješenje: `_scrollMem` (pathname → scrollY), prigušen upis,
  vraćanje u callbacku `setState`-a.
  `scrollActiveChipsIntoView()` je centrirao aktivni čip, pa je prvi i širi čip
  ostajao odsječen — sad pomak samo ako čip nije vidljiv, na svim `[data-seg]`
  trakama.
  `syncSegs()` na `if (!act) continue` nije kolabirao indikator ni vratio boju.
- **`syncSegs` boja i `pdfClose`** (`58a3aa5`) — `syncSegs` nikad nije imao
  povratni put za boju: grana `if (w <= 0)` postavlja `var(--acc)` kad je `main`
  skriven pri ispisu, ništa je nije vraćalo. `pdfClose` sad okida sintetički
  `resize`. **Drugi simptom (odsječen sadržaj nakon zatvaranja PDF pregleda)
  nije se ponovio nakon ovog popravka, ali uzrok nije bio dokazan.**
- **Usporedba anuiteta i rata u PDF i mail** (`7119b9d`, `d2df1df`) — ekran je
  prikazivao usporedbu, izvoz samo anuitete. Pet redaka u `pdfRez` za mail,
  zasebna PDF sekcija s rečenicom zaključka i tablicom. `pdf.rezPdf` je snimka
  prije usporedbe; `base()` ima `r.rezPdf = r.rezPdf || r.rez` pa ostalih 9
  grana ne treba mijenjati.
- **Isti obrazac na "Kraći ili duži rok"** (`5046f35`, `bcf465e`) — plus
  uklonjen "REZULTAT IZRAČUNA" iz PDF-a za taj kalkulator, jer se svih 9 redaka
  100 % preklapalo s novom tablicom. Cijeli taj kalkulator JEST usporedba;
  nema "odabranog rezultata" kao kod kredita.
- **Tri kalkulatora nisu mogla poslati mail** (`8b6685e`) — sustavna provjera
  svih redaka u `male`/`rez`/`param` za svih 10 kalkulatora našla je osam
  vrijednosti koje ne prolaze `report.js` validaciju. Bezuvjetne: refi
  ("264 mj. (22,0 god.)"), zatvoriti ("45/300"), cilj (postotak u rečenici),
  plaća s olakšicom mladih i s invaliditetom. Uvjetne: plaća `×`,
  kamata/rast faza isplate, renta `–`.
  Uz to dodani ulazi koji nisu stizali nigdje: `sIsplataRast`, primijenjena
  porezna stopa po gradu, umanjenje osnovice I. stupa, sažeti raspored
  prijevremenih uplata, `sc.ukupno` u PDF.
- **`color-scheme` prati temu** (`b28c4e9`, `b0bc593`) — nikad nije bio
  postavljen, pa je preglednik bojao native kontrole (datalist gradova, dva
  `<input type="date">`, scrollbar) prema OS preferenciji umjesto prema temi
  na portalu. Korisnik s tamnom OS temom i svijetlim portalom vidio je taman
  popup s tamnim tekstom.
  `:root, html, body` dijele jedno pravilo, pa je `light` bio postavljen
  izravno na `body` — izravna vrijednost pobjeđuje naslijeđenu, trebao je par
  na `html.on-dark body`.

### Riješeno 17. 8. 2026.
- **Deep-linkovi slomljeni na 23/30 URL-ova.** `./support.js` na ruti s dva
  segmenta postajao `/kalkulatori/support.js`, Vercel rewrite vraćao HTML umjesto
  JS-a, runtime se nije pokretao, stranica ostajala nehidrirana sa sirovim
  `{{ }}` i zaglavljenim PDF modalom. **Popravak: apsolutne putanje (13 mjesta).**
- **Forme lažirale uspjeh.** Kontakt, B2B i "Pošalji izvještaj na mail"
  prikazivale su potvrdu bez ikakvog slanja (`setTimeout` + `Sent: true`).
  Spojene s Resendom.
- **Newsletter honeypot bio samo klijentski** — `nlHp` se nikad nije šalo
  serveru. Sad se provjerava server-side.
- **Reset skrola** — `window.scrollTo(0,0)` nije radio jer je `body` bio scroll
  container. Popravljeno na 8 mjesta + `resetHScroll()` za horizontalne kontejnere.
- **Bijeli prostor ispod footera na mobilnom** — vidi §3.

### Riješeno 20.–21. 8. 2026.
- **`color-scheme` prati odabranu temu** (`b28c4e9`, `b0bc593`) — nikad nije bio
  postavljen, pa je preglednik bojao native kontrole (datalist gradova, dva
  `<input type="date">`, scrollbar) prema OS preferenciji umjesto prema temi na
  portalu. `:root, html, body` dijele jedno pravilo, pa je `light` bio postavljen
  izravno na `body` — izravna vrijednost pobjeđuje naslijeđenu, trebao je par
  na `html.on-dark body`.
- **`/kalkulatori/povijest` dodan u sitemap** (`eec9a1d`) — samostalan kalkulator
  istog ranga kao inflacija. Za razliku od refi/opcije/zatvoriti nema komentar
  koji objašnjava izostanak. `lastmod` namjerno nije dodan: bez build koraka
  tražio bi ručno održavanje za 33 URL-a, a netočan `lastmod` je gori od
  izostanka.
- **Forme: nijedan put ne završava bez povratne informacije** (`e93703e`,
  `d139825`) — honeypot grana bila je jedini put kroz `nlSubmit` bez ikakvog
  traga. Prijavljeno da se dogodilo u Edgeu na Windowsu; uzrok nije reproduciran
  (ne radi ni u InPrivate, Edge na macOS-u radi), pa se ne popravlja uzrok nego
  se svaki ishod čini vidljivim. Dodani: poruka za honeypot, vlastita poruka za
  429, i timeout od 12 s na sve četiri forme.
  Uz to: kontakt, B2B i report na popunjen honeypot vraćali su **lažni 200
  {ok:true}** — korisnik je vidio punu potvrdu, poruka nikad nije poslana.
  Dodana klijentska provjera; server je nediran.
- **Tooltip pretplatnika izlazio izvan ekrana** (`d506ea7`) — apsolutno
  pozicioniran s `left:-10px` i širinom `min(340px, 78vw)`, bez provjere prostora.
  Ozbiljnije: otvaranje je širilo layout viewport s 430 na 600px, pa je cijela
  stranica postajala vodoravno skrolabilna. Ispod 767px sad `position:fixed`,
  `left:12px`, `right:12px`. `overflow:clip` na omotaču sekcije, lokalno —
  `overflow-x:visible` na html/body NIJE diran.
- **Interne radne datoteke bile javno dostupne** (`b7e0b51`) — `NOTES.md`,
  `AUDIT-2026-08-18.md` i `IZVORI.md` servirali su se kao pravi statički fileovi.
  `NOTES.md` sadrži imena honeypot polja, vremenski prag i brojke rate limita.
  Riješeno `.vercelignore`-om. `scripts/` i `middleware.js` ostaju javni —
  bezopasni, isti obrazac kao `support.js`.
- **Social-share crawleri dobivaju ispravne `og:` tagove** (`6a207cf`) —
  `_applyMeta()` postavlja ih JavaScriptom, a LinkedIn, WhatsApp i Slack ga ne
  izvršavaju, pa je svaka podijeljena podstranica pokazivala meta naslovnice.
  Edge Middleware prepoznaje crawlera po User-Agentu i vraća minimalan HTML s
  ispravnim tagovima. Običan posjetitelj i Googlebot dobivaju bajt-identičan
  `index.html` — provjereno MD5 usporedbom.
- **Traka s pokazateljima vodi isključivo na Pokazatelje** (`2d3140f`) — tri od
  pet stavki vodile su na kalkulatore i usput tiho postavljale polja koja
  korisnik ne vidi (`sInflacija` u kalkulatoru ulaganja, `kGodine: 25` i
  `kIznos: 150000` u kreditu — brojke koje nisu ni iz `TRZISTE` ni izračunate).
  Sad sve vode na svoj pokazatelj i ne diraju nijedno polje. `hint` uklonjen —
  postojao je samo kao `title` atribut, nevidljiv na mobitelu.
- **Netočne tvrdnje o kategorijama mirovinskih fondova** (`6c030cc`, `1113b23`) —
  portal je tvrdio da je kategorija C obvezna zadnjih pet godina prije mirovine.
  HANFA brošura kaže suprotno: u C se ulazi neovisno o dobi, prelazak iz B u C
  je dobrovoljan, REGOS automatski prebacuje samo A u B. Uz to riječ "zadana" uz
  kategoriju B uklonjena na tri mjesta — REGOS danas raspoređuje u A, visok udio
  u B je nasljeđe ranijih pravila.
- **Preciznije formulacije** (`bb89f2c`, `db83bf8`, `809b1a6`, `42ac38d`) —
  neoporezivi primici i kreditna sposobnost ("banke ih ne moraju uzeti" umjesto
  "ne ulaze"); naziv metode obračuna kamate ispravljen iz "konformni" u
  "proporcionalni" (konformna je geometrijska konverzija); dopunjen opis metode
  za "cilj" i za uloženu razliku kod "kraćeg ili dužeg roka"; "Blog & Videi"
  preimenovan u "Blog & Video".

### Poznato, namjerno neriješeno
- **`{{ a.d }}` i slični placeholderi u SVG atributima** (`index.html:822` i
  `3762` za `d`/`transform`, `3615` i `3622` za `width`/`height` kućica).
  Preglednik parsira sirovi `d="{{ a.d }}"` prije hidracije, javi grešku, pa
  runtime prepiše ispravnom vrijednošću. **Grafovi rade** — provjereno uživo.
  **Konzola ima 8 poznatih grešaka po učitavanju** (4 mjesta × 2 atributa), i to
  na SVAKOJ ruti — cijeli template je u sirovom HTML-u pa preglednik parsira sve
  placeholdere neovisno o tome koja se sekcija prikazuje. Izmjereno 18.8.2026. u
  čistom tabu; prije je ovdje pisalo 4 i linije 766/3753/3573/3580, što su bile
  zastarjele vrijednosti (linije su se pomaknule uklanjanjem `NEK_GRAD`).
  Nestat će s migracijom na build. Filter u DevToolsu: `-a.d -nek.kuca`
  **Chrome dodatno prikazuje 2 upozorenja (warning, ne error) koje Safari ne
  pokazuje**: `index.html:1062` i `1066` — `<input type="date">` s
  `{{ ikIsplata }}`/`{{ ikPrvi }}` placeholderom u `value` atributu, "ne
  odgovara formatu yyyy-MM-dd". Ista klasa problema kao SVG placeholderi
  (predložak u sirovom HTML-u, parsiran prije hidracije). Polja rade ispravno.
  **Ukupno u Chromeu: 8 grešaka + 2 upozorenja.** Safari grupira drugačije —
  prikazuje 6 grešaka za istu stvar, ne 8.
- **Nema prave 404 stranice, i "preusmjerava na `/`" vrijedi SAMO za
  jednosegmentne rute.** Zaštita u `componentDidMount` (6395) gleda samo
  `init.tab !== 'home'`, pa se za dvosegmentne rute `history.replaceState('/')`
  nikad ne izvrši: `_stateFromPath` za `/pokazatelji/bilo-što` vrati
  `{ tab: 'pok', pokKat: 'bilo-što' }`, `tab` nije `'home'`, URL ostaje i Vercel
  rewrite vraća **200 s djelomičnim sadržajem (soft-404)**. Konkretno:
  `/pokazatelji/bilo-što` prikaže inflacijski sažetak i 4 inflacijske stat
  kartice (3009/3014 nisu pod nijednim `sc-if`, fallback 8297) ali bez ijednog
  grafa i bez aktivnog čipa; `/kalkulatori/bilo-što` prikaže objašnjenje
  kalkulatora plaće (fallback 7869) bez ijednog kalkulatora;
  `/blog/<nepostojeći-slug>` prazan članak (7835). Loše i za korisnika i za
  indeksiranje. Vidi `AUDIT-2026-08-18.md`.
- **Kamatne stope, plaće i ostali podaci u Pokazateljima su hardkodirani**
  (`TRZISTE` konstanta). `marketApiUrl` prop postoji ali je prazan — mehanizam
  za povlačenje nikad nije spojen. Ažurira se ručno.
- **`POK_KAT.nekretnine.graf.key` i `POK_KAT.krediti.graf.key` oba su
  `'stambeni'`** (5802, 5812). Spava jer je `imaGraf: false` (9522) tvrdo za
  sve kategorije. Ako se `imaGraf` ikad uključi, `SERIJE['stambeni']`
  (kamatna stopa, 2,90–3,90 %) napunio bi graf indeksa cijena nekretnina
  (raspon 66–239). Provjeriti prije uključivanja.
- **`STUP2_IMOVINA_MIL` (5675) se nikad ne prikazuje** — mrtav podatak.
- **Rate limit u `api/*` je slab i to je svjesno prihvaćeno.** In-memory `Map`
  ne preživljava hladne startove ni više instanci, pa limit 5/10min po IP-u
  praktično ne postoji. Pravi popravak traži dijeljeno stanje (KV/Upstash) što
  bi uvelo novog izvršitelja obrade i izmjenu politike privatnosti. Provjeriti
  ima li Vercel Hobby platformski rate limit — to bi bilo rješenje bez koda.
- **Rate limit se sam produžuje**: `arr.push(now)` je izvan grane pa i odbijeni
  zahtjev pomiče prozor. Korisnik koji pritišće "Pokušaj ponovno" drži se u
  blokadi. Ide u prolaz 2.
- **62 gumba s `tabindex="-1"` bez zamjenske tipkovničke navigacije.** Uzorak
  je uobičajen kod segmentiranih kontrola kad postoji roving tabindex s
  upravljanjem strelicama — ovdje ga nema, pa su te kontrole izvan tab reda.
  Uključuje "Izvoz u Excel" (jedini način preuzimanja otplatnog plana) i
  zatvaranje mail modala (koje nema ni Escape handler). Posljedica vizualnog
  buildera; ide s migracijom.
- **Skala grafa inflacije: pozitivna i negativna zona nisu na istoj skali**
  (8047-8052, i 7886-7892 u kalkulatoru povijesti). −1,1 % izgleda kao ~35 %
  stupca od +10,8 %, a stvarno je 10 %. Predznaci i tooltipovi su ispravni,
  pogrešan je samo vizualni odnos.
- **"Indeks 100 → X" protuslovi vlastitom grafu** (3607). Za "Od 2010." traka
  tvrdi 100 → 204,9, tooltipovi pokazuju DZS skalu 116,7 → 239,1, opis kartice
  tvrdi bazu 2015. Zadano (Od 2015.) se slučajno poklapa.
- **58 handlera u `on:` bez reference u predlošku**, od toga ~40 `*S` za
  slidere kojih više nema. Plus 5 nekorištenih tokena u `faqTokens`, mrtvi
  `schedule()`, `mirScenView`, i ~40 mrtvih ključeva u objektima koje
  `renderVals` vraća. Puni popis u `AUDIT-2026-08-18.md` §E.
- **Rate limit off-by-one**: propušta 6 zahtjeva prije blokade, ne 5.
- **`syncSegs` prebojava aktivni čip i nikad ne vrati boju** (6517). Nakon PDF
  print pregleda aktivni čip može ostati crven na crvenom do prve promjene
  čipa.

  Uzrok utvrđen 19.8.2026: kad `@media print` postavi `main` na
  `display:none`, aktivni čip ima `offsetWidth === 0`, pa grana `if (w <= 0)`
  postavi boju na `var(--acc)` kao fallback i nikad je ne vrati kad se `main`
  vrati. Reproducirano na `/kalkulatori/kredit`, sve četiri `[data-seg]` trake
  (calc, calcsub, kmod, ktip) — aktivni čip ostaje crven na crvenom,
  nečitljiv. Indikatori ostaju ispravni.

  **Popravljeno 20.8.2026.** `syncSegs()` je dobio `else` granu: čim
  pokazivač ponovno ima širinu, boja se eksplicitno vraća na `'#FFF'` (jedina
  moguća boja za aktivan čip). Pravi uzrok nije bio "poziva se u krivom
  trenutku" nego da grana nikad nije imala povratni put. Potvrđeno uživo na
  `/kalkulatori/kredit` (sve četiri trake), `/kalkulatori/placa` i
  `/pokazatelji` — nije vezano uz jedan kalkulator.

  Dio je šireg problema: **zatvaranje PDF pregleda ne obnavlja stanje
  stranice.** Drugi simptom, potvrđen na desktopu: nakon zatvaranja pregleda
  sadržaj se prekida i ispod ostaje prazan prostor do dna, a desna kolona je
  odsječena. `pdfClose` sad (20.8.2026) dispatcha sintetički `resize` event
  nakon zatvaranja kao protumjera — ali **taj drugi simptom NIJE reproduciran
  u testnom okruženju ni u jednoj varijanti** (1440px, 700px s aktivnim
  `zoom`-om na `.on-pdf-sheet`, simuliran `@media print` prijelaz), pa učinak
  protumjere na njega ostaje nepotvrđen. Ne tretirati kao riješeno dok se ne
  potvrdi na stvarnom pregledniku.

  Napomena o testiranju: `window.print()` blokira headless preglednik nativnim
  dijalogom, pa se CSS posljedica mora simulirati. Konačna potvrda popravka
  traži stvarni preglednik.
- **`<input type="email">` sam obrezuje razmake** po WHATWG specifikaciji,
  prije nego JS vidi vrijednost. Trim u tri forme (`d280f9f`) je dodan radi
  dosljednosti s `posaljiIzvjestaj`, ne zato što je rupa bila iskoristiva.
- **`kSlobodno` (prijevremene uplate kod kredita) nema gornju granicu.**
  Gumb "+ Dodaj još jednu uplatu" (`index.html`, `dodajUplatu`) može se
  klikati neograničeno — zaštita je samo vizualna (crveni rub kod
  nemonotonog mjeseca), ne sprječava unos. Zato raspored uplata ide u
  izvještaj kao JEDAN sažeti redak ("N uplata, prva u X. mjesecu, zadnja u
  Y. mjesecu"), ne redak po uplati — inače bi dovoljno uplata raznijelo
  `report.js` cap od 30 u `rez` i mail bi tiho pukao na 400 (isti obrazac
  koji je NOTES.md §3 već triput zabilježio).
- **Tri kalkulatora (refi, zatvoriti, cilj) nisu mogli poslati mail od
  `dec1d4a`.** Otkriveno tek sustavnom provjerom svih redaka u `male`/`rez`/
  `param` protiv `report.js` obrazaca, 19.8.2026. — dosad se svaki nalaz ovog
  tipa otkrivao slučajno, testiranjem jednog kalkulatora odjednom.
- **`sekcije` ne stižu u mail ni za jedan kalkulator.** `posaljiIzvjestaj` šalje
  samo `naslov`/`sazetak`/`rataLabel`/`rata`/`male`/`rez`/`param`. Sve izvedeno
  kao sekcija automatski nedostaje u mailu — 11 potvrđenih slučajeva
  (detalji prijelaza na kombiniranu stopu, prijevremena otplata, interkalarna
  kamata, godišnji iznosi plaće, faza isplate, "gdje si u otplati" i drugo).
  Rješava se jednom izmjenom, ali ona dira `report.js` — kod koji je bio
  otvoreni mail relay — pa je odgođeno.
- **PRAVILO: nakon svake izmjene u `buildPdf`, `male`, `rez` ili `param`,
  provjeriti prolazi li vrijednost `report.js` obrasce** — i to za SVE
  kalkulatore, ne samo za onaj koji se mijenja. Tri kalkulatora bila su
  bezuvjetno slomljena i to se otkrilo tek sustavnom provjerom 19.8.2026.
- **Datalist popup za grad/općinu nečitljiv je u macOS Safariju.** Kad se popis
  prijedloga suzi na dva ili manje, popup postaje taman s tamnim tekstom.
  S tri ili više prijedloga je čitljiv.
  Opseg, provjereno na uređaju 20.8.2026:
  - macOS Safari: pogođeno
  - macOS Chrome: radi ispravno
  - iOS Safari: ne koristi popup nego popis iznad tipkovnice, nije pogođeno
  Sve pod kontrolom stranice je čisto: `color-scheme` ispravno daje `light` na
  `<html>`, `<body>` i samom inputu (`b28c4e9`, `b0bc593`), nijedno CSS pravilo
  ne cilja `datalist`/`option`, popup je 100 % native i ne postoji u DOM-u pa
  se ne može ni izmjeriti ni stilizirati.
  Jedini potpun popravak bio bi zamjena `<datalist>` prilagođenom padajućom
  listom — pola dana rada uz nove rizike (fokus, tipkovnica, pristupačnost,
  pozicioniranje, mobilno ponašanje) u polju koje danas radi u tri od četiri
  okruženja. Odgođeno.
  Ublažavanje: korisnik može upisati naziv grada ručno i portal ga prepoznaje;
  popis je pomoć, ne jedini put.
- **`STUP2[*].uvjet` je mrtvo polje** — opisuje pravila o kategorijama, nigdje
  se ne prikazuje. Ispravljeno je 20.8.2026. jer je sadržavalo netočnu tvrdnju,
  ali ostaje neprikazano.
- **Kalkulator ulaganja koristi proporcionalni obračun** (`godišnja ÷ 12`), ne
  konformni. Prijavio korisnik 20.8.2026. Svjesna odluka radi usporedivosti s
  drugim kalkulatorima; metoda je navedena u PDF sekciji "Kako je izračunato"
  za sva tri moda i za uloženu razliku. Razlika je oko 2,6 % kroz 20 godina i
  ide u smjeru optimističnijeg rezultata.
- **Banner na `/pokazatelji/mirovine` čita `ZADNJE_HANFA`**, a stranica ima tri
  razdoblja: HANFA (2./3. stup), HZMO (1. stup) i plaću koju HZMO koristi za
  udjele. Nekretnine su za isti problem dobile poseban label („Indeks cijena:
  ..."), mirovine nisu. Otvoreno.
- **Razdvojeni banner je NORMALNO stanje, ne iznimka.** HZMO i HANFA imaju
  različite kalendare objava, pa se razdoblja razilaze svaki put kad jedan
  objavi prije drugog. Banner tada pokazuje oba datuma. To ne treba
  provjeravati ni komentirati pri svakom ažuriranju.
- **Nizovi `KS_PREKORACENJE`, `KS_KARTICE`, `KS_OSTALE`, `KS_EKSOSTALE`,
  `KS_IZNOSREVOLVING` nikad se ne indeksiraju** — mrtvi, ali se **ipak
  ažuriraju** svaki mjesec jer su nizovi koji rastu; preskakanje bi ostavilo
  rupu ako se ikad počnu prikazivati.
- **Mrtvo polje u `STUP1`:** `prosjecnaBruto`. Ažurira se radi točnosti izvora,
  ne prikazuje se. (`mirovina40Bez` obrisano 3.10.2026. — duplikat nove mjere
  za 40+ staža, vidi `IZVORI.md`.)

### iOS-specifično — ne može se reproducirati u Chromeu
Auto-zoom na inpute, ponašanje visual viewporta pri tipkovnici, `height:100%`
obrada. Testirati na pravom uređaju.

---

## 6. Otvorene stavke

### Prije lansiranja
- [x] PDF pregled — cijeli list stane u širinu ekrana na mobilnom (CSS `zoom`, vidi §3)
- [x] Dinamički naslovi i description po ruti (svih 30 URL-ova + og:/twitter:, vidi §3)
- [x] **Funkcionalna provjera cijele stranice** (što izgleda da radi a ne radi) —
      odrađena kao `AUDIT-2026-08-18.md` (89 nalaza). Popravljeno danas:
      sigurnosna blokada, lažna potvrda formi, netočni podaci, FAQ spoj,
      meta/rute/klizači, pristupačnost. Preostalo je zapisano u §5 "Poznato,
      namjerno neriješeno" i §6 "Poslije lansiranja".
- [x] **Layout provjera cijele stranice na 430px.** Prošao ju je Marko na
      uređaju 19.8.2026: svi kalkulatori, sve kategorije Pokazatelja,
      naslovnica, projekti, edukacija, statične stranice, blog članak, u
      svijetloj i tamnoj temi. Nalazi iz tog prolaza (odsječeni čip, pilula na
      hubu, gumb natrag) popravljeni u `6d0c638`.
- [ ] **Fiksna traka s rezultatom sjedne usred ekrana na iOS-u.** Pojavi se
      preko sadržaja kad se prvi put montira DOK je tipkovnica otvorena; nakon
      zatvaranja i ponovnog otvaranja je ispravno na dnu. Reproducirano na
      Kredit → Refinanciranje (iPhone 16 Pro Max, Safari).
      **Dva pokušaja popravka nisu uspjela** (`9fea78f`, `20b6328`), iako oba
      prolaze u simulaciji. Ostavljeni su u kodu jer je `visualViewport`
      logika sama po sebi ispravna i pokriva promjene viewporta — ali stvarni
      scenarij i dalje pada. Sljedeći pokušaj traži novu hipotezu, ne varijaciju
      postojeće. Prihvaćeno kao poznato za lansiranje: traka se ispravno
      postavi čim se tipkovnica zatvori.
- [x] **Cmd/Ctrl-klik na blog karticu otvara novi tab** — potvrđeno na uređaju.
- [x] **Tab tipkom do blog kartice, Enter otvara članak** — potvrđeno na uređaju.
- [x] Provjera da logika izračuna nije dotaknuta: `git diff 580b606 HEAD -- index.html` —
      provedeno, nijedna formula nije dirana kroz 41 commit koji dira
      `index.html` i 2.013 promijenjenih redaka (1.217 dodanih, 796 obrisanih).
      Promjene u izračunu su bile isključivo prikaz: redak "Grad ili općina" u
      PDF-u, decimala u oznaci stope, labele u KOSARICA sažetku ("zbroj
      doprinosa" umjesto "ukupna inflacija" gdje je bilo dvosmisleno).
      Konstante netaknute: pragovi, doprinosi 15/5/16,5 %, osobni odbitak,
      koeficijenti, 365 dana.
- [x] **Provjera izvora i točnosti svih podataka u Pokazateljima.**
      Interna konzistentnost popravljena (`d71eb73`), točnost provjerena prema
      DZS / HNB / HZMO / HANFA / MPGI — 12 od 13 provjerivih brojki bilo je
      točno. Rast cijena nekretnina ispravljen s 11,0 % na 14,3 % (`1d74c37`).
      Tablica cijena po m² po gradovima uklonjena umjesto ispravljanja
      (`4ffd793`) — nije imala potvrdiv izvor. Banner za Nekretnine sad kaže
      "Indeks cijena: prvo tromjesečje 2026." jer kategorija ima tri razdoblja.
      **Svi izvori, linkovi i ritam objava zapisani su u `IZVORI.md`** — prije
      svake buduće izmjene brojke otvoriti link odande.
- [x] **Stopa za Oroslavje u kalkulatoru plaće (`GRADOVI`) — riješeno (`1b7d82c`).**
      Službena tablica Porezne uprave za 2026. navodi Oroslavje kao
      `OROSLAVJE*` — jedini naziv u 592 retka sa zvjezdicom, bez legende koja
      objašnjava što ona znači. Odluka Grada Oroslavja objavljena u NN
      152/2023 (na snazi od 1.1.2024.) navodi nižu stopu **18,0 %**; službena
      zbirna tablica i naša konstanta imaju **20,0 %**. Iz dostupnih izvora
      (Zagorje.com, Radio Stubica) ta odluka gradskog vijeća bila je
      politički/pravno sporna — gradonačelnik ju je smatrao nezakonitom
      (nedostajalo javno savjetovanje, pogrešan predlagatelj); ishod spora
      nije potvrđen. **Odluka: 20/30 ostaje, zvjezdica uklonjena iz naziva.**
      Portal slijedi propisani primarni izvor (zbirna tablica Porezne
      uprave) i ne ispravlja ga vlastitim čitanjem NN-a — isti princip kao
      kod HNB revizija (vidi §3). Obrazloženje uz sam unos u `GRADOVI`, izvor
      i poveznice u `IZVORI.md`, odjeljak "JLS stope poreza na dohodak".
- [x] beehiiv i EGP u politici privatnosti — ispravljeno (`701036a`)
- [x] **InterCapital disclosure u sekciji Projekti — provedeno (`89b4175`).**
      Dodan u karticu "Investiram svaki mjesec", nakon opisa četiriju
      portfelja i prije grafa i brojki, kako §7 propisuje. Diskretan stil:
      `border-left:2px solid var(--line2)`, `font-size:12.5px`,
      `color:var(--soft)`, bez pozadine — potvrđeno da ne izgleda kao alert.
      Tekst usklađen s §7 istim commitom.
- [x] **`"O novcu"` u navodnike na naslovnici — provedeno (`89b4175`).**
      Primijenjeno SAMO u hero tekstu (dva odlomka ispod naslova "Novac nije
      kompliciran."), hrvatskim niskim-visokim navodnicima „..." — isti par
      koji projekt već koristi na 42 druga mjesta (npr. „Spremi kao PDF").
      Logotip, meta/og/JSON-LD i sve ostale sekcije nedirani.
- [x] **Provjera sitemapa i svih ruta (`eec9a1d`).** Svih 36 ruta hidrira
      čisto s jedinstvenim naslovom, sitemap ima 33 URL-a, robots.txt
      ispravan, canonical i og:url već postavljeni na onovcu.hr.
- [x] **Finalni test svih formi.** Testirano na produkciji 18.8.2026. sa
      stvarnim Resendom: kontakt, Mediji (tema ispravna), B2B, izvještaj
      kredita (anuiteti i rate), izvještaj plaće (bonus), newsletter s
      privolom i bez. Svi mailovi dostavljeni, sažetak ispravno izostavljen iz
      izvještaja.
- [x] **Odabrana tema se pamti** (`localStorage`, ključ `on-tema`).
      Primjenjuje se inline skriptom u `<head>` prije prvog rendera, pa nema
      bljeska svijetle teme — dokazano tako da se tema ispravno postavi čak i
      kad `support.js` potpuno padne (HTTP 500, React se nikad ne montira).
      Bez ranijeg izbora poštuje `prefers-color-scheme`. Kad `localStorage`
      nije dostupan (privatni tab), tema se mijenja ali se ne pamti, bez
      greške. Politika privatnosti dopunjena istim commitom.
- [x] **Povezati `onovcu.hr` u Vercel Domains — ZADNJA STAVKA.** Portal je
      lansiran 20.8.2026. Gola domena je Production, `www` radi 308 redirect
      na nju, što se poklapa s canonical tagovima. DNS je već bio postavljen u
      Cloudflareu (A zapis 76.76.21.21 i CNAME `cname.vercel-dns.com`, proxy
      isključen).
      Vercel Hobby plan zadržan — uvjeti ograničavaju komercijalnu upotrebu na
      naplatu, oglašavanje prodaje i plaćeni rad na sajtu, ništa od toga se ne
      primjenjuje. Repo je osobni, ne org-owned. Hobby dopušta 50 domena po
      projektu.

### Poslije lansiranja
- [ ] **Migracija na build** (Vite/Astro). Rješava: Babel u pregledniku,
      `{{ }}` u sirovom HTML-u, prerender po ruti, SVG placeholder greške.
      Procjena: dan do tjedan. **Raditi na Opusu.**
      Dodatni razlog: per-route `og:` tagovi ne rade za social preview dok
      nema SSR-a — svaki podijeljeni blog članak na LinkedInu/WhatsAppu
      pokazuje meta naslovnice. Jedan od glavnih razloga za migraciju.
- [ ] **Headless CMS** (Sanity / Payload / Contentful) — ide s migracijom.
      Trenutno se članci i videi dodaju ručno u `index.html`.
- [ ] Živi podaci HNB/DZS — scraping ruta + cache
- [ ] PDF u prilogu maila — odgođeno, HTML u tijelu ostaje
- [ ] **`on.goPlaca` i sedam srodnih handlera** — funkcionalni skokovi na drugi
      kalkulator, nikad zakačeni na element. `goHome` i `goHub` istog obrasca
      jesu spojeni. Ako se prikazuju, traži dizajnersku odluku gdje i kako.
- [ ] **Privola u beehiiv kao `custom_field`.** Serverska provjera radi
      (`d280f9f`), ali privola se ne zapisuje u beehiiv. Traži ručno kreiranje
      polja u beehiiv dashboardu prije nego kod može poslati `custom_fields`.
- [ ] **Rate limit s dijeljenim stanjem.** In-memory `Map` ne preživljava
      hladne startove. Provjeriti ima li Vercel Hobby platformski rate limit —
      to bi bilo rješenje bez koda i bez novog izvršitelja obrade.
- [ ] **Prava 404 stranica.** Soft-404 na dvosegmentnim rutama vraća 200 s
      djelomičnim sadržajem — loše za korisnika i za indeksiranje. Vidi §5.
- [ ] **Neovisno otvaranje FAQ-a po grupi.** `faqSveOpen` je jedna dijeljena
      vrijednost, pa je samo jedno pitanje otvoreno na cijeloj stranici.
- [ ] Preispitati jesu li /kalkulatori/refi, /opcije i /zatvoriti stvarno samo
      "pod-scenariji" kreditnog kalkulatora. Svaki ima vlastitu rutu, naslov i
      opis, a "Refinanciranje kredita: isplati li se?" je pretraživani upit.
      Danas su namjerno izvan sitemapa (komentar u kodu, 6227-6229).
- [ ] **`sekcije` u mail** — vidi §5. Jedna izmjena rješava 11 slučajeva.
- [x] Dokument s poznatim greškama — `POZNATE-GRESKE.md`.
- [x] Revizija cijele stranice vanjskim alatom.
- [x] `AZURIRANJE.md` — vodič za ručno ažuriranje podataka.
- [ ] **Korekcije tekstova u PDF-u.**
- [ ] **Upit institucijama (DZS, HNB, HZMO, HANFA)** o strojno čitljivim
      izvorima i o najavi revizija objavljenih podataka, kroz zahtjev za
      ponovnu uporabu informacija.
- [x] Schema.org WebApplication — dodano
- [ ] **BlogPosting po članku čeka SSR.** U statičkom head-u bio bi prisutan na
      svakoj ruti, što Google tretira kao obmanjujuće strukturirane podatke —
      kazna gasi rich results za cijelu domenu, ne samo za pogođenu stranicu.
      Uz to datePublished traži parser za hrvatski datum, koji ne postoji.
- [x] Kontrast `--soft` u svijetloj temi — riješeno, `#696972` (vidi §3).
- [ ] **Trošak ulaganja u kalkulatoru ulaganja.** Godišnja naknada za
      upravljanje kao postotak imovine, s prikazom usporedbe: koliko bi bilo
      bez naknade, koliko s njom, i koliko je naknada odnijela. Poanta je
      pokazati da 1 % godišnje kroz 30 godina pojede puno više od 1 %.
      Odlučeno: samo godišnja naknada, ne ulazna. Prikaz mora biti usporedni,
      ne samo umanjena vrijednost.
      Otvoreno: ide li u sva tri moda (rast, cilj, renta) ili samo u rast. Kod
      cilja naknada znači veću potrebnu uplatu, kod rente kraće trajanje.
- [ ] **Kalkulator raspodjele odbitka za djecu između roditelja.** Zaseban
      kalkulator, ne proširenje postojećeg — necijeli broj djece je godišnja
      kategorija, a kalkulator plaće je mjesečni obračun.
      Prije izrade razriješiti: računa li se po mjesecima ili po udjelu, i koje
      se dijete dijeli — koeficijenti se razlikuju po redoslijedu (0,5 za prvo,
      0,7 za drugo, 1,0 za treće), pa "2,2 djeteta" nema jednoznačno značenje
      bez te informacije.

### Sporedno
- Domena `onovcu.hr` istječe **13. 11. 2026.** (registrar: Hrvatski Telekom /
  Regica.net, DNS: Cloudflare)
- Mail na domeni ide preko **iCloud Custom Email Domain** — Resend koristi
  subdomenu `send`, nema konflikta sa SPF-om
- iCloud **tiho odbacuje** mailove (Delivered u Resendu, ali nema ih ni u spamu).
  Zato postoji BCC.

---

## 7. InterCapital disclosure — tekst

**Provedeno (`89b4175`)** — vidi §6. Ide u sekciju Projekti, unutar kartice
"Investiram svaki mjesec", **nakon** opisa četiriju portfelja i **prije** grafa
i brojki. Diskretno izdvojeno (sivi okvir ili tanka linija lijevo), manji font,
neutralne boje, **ne** stil alerta.

> Dugogodišnji sam zaposlenik InterCapitala i trenutačno Growth Strategist u
> Geniusu. Ni ovaj prikaz ni ijedna objava o Geniusu nisu plaćeni oglas ni
> suradnja.

---

## 8. Radni proces

- **Nikad ne commitati bez potvrde.** Nikad ne pushati bez izričitog odobrenja.
- **Mjerenje u pregledniku: baseline PRIJE izmjene, usporedba poslije.** Za
  izmjene koje ne smiju promijeniti izgled (npr. navigacija na poveznice)
  snimi računski stil, pravokutnike i položaj kliznih indikatora prije, pa
  usporedi ista mjerenja poslije; funkcionalni testovi ne hvataju promjenu
  boje ili pomak od nekoliko piksela.
- **Skriveno okno preglednika prigušuje timere, pa mjerenje traje bez razloga.**
  Dok je Browser pane skriven, preglednik usporava `setTimeout` (najmanje oko
  1 s, nakon nekoliko minuta i do jednom u minuti). Isto mjerenje koje u
  vidljivom oknu traje desetak minuta može trajati i sat vremena. Prije dugog mjerenja prikaži okno
  (`show_pane` → `preview`), smanji broj čekanja, a ne oslanjaj se na
  vremena izmjerena u skrivenom oknu. Bez iscrtanih okvira ne napreduju ni CSS
  prijelazi, pa `transition:color .2s` može vratiti staru boju: pri mjerenju
  isključi prijelaze (`*{transition:none !important}`).
- **Nalaz prvo, izmjena poslije** kod svega što nije trivijalno.
- **Odvojeni commitovi** za izmjene koje diraju temeljni layout.
- **Regresijska provjera na desktopu** (1024/1440/1920px) nakon svake layout izmjene.
- Git remote: SSH (`git@github.com:onovcu-svg/moja-stranica.git`).
  Autor: `Marko Bogdan <kontakt@onovcu.hr>`.
- Testiranje isključivo na Vercel URL-u. **Ne** na GitHub Pages (ugašen).
