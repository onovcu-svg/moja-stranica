# IZVORI.md — odakle dolazi svaki podatak u Pokazateljima

Sve brojke u `TRZISTE`, `CPI`, `KS_*`, `STUP*`, `PLACE_GOD`, `HPI_GOD`
su hardkodirane i ažuriraju se RUČNO. Ovaj file je jedini zapis o tome
odakle. Prije svake izmjene brojke: otvori izvor, prepiši, zapiši razdoblje.

**Pravilo: isključivo primarni izvor (DZS, HNB, HZMO, HANFA, APN, NN).
Nikad medijski portal, nikad agregator, nikad drugi kalkulator.**

Zadnja potpuna provjera: 21. 8. 2026. (inflacija ažurirana 22. 11. 2026. na listopad;
mirovinski fondovi (HANFA) ažurirani 21. 12. 2026. na studeni; plaće i HZMO ažurirani
21. 10. 2026.; plaće za rujan nisu
objavljene do 22. 11. 2026.)

---

## Inflacija (CPI)

- Izvor: DZS, priopćenja "Indeksi potrošačkih cijena"
- Pregled: https://podaci.dzs.hr/hr/podaci/cijene/
- Zadnje korišteno: listopad 2026. — CIJ-2026-1-1/10, https://podaci.dzs.hr/2026/hr/120907
  (prethodno rujan 2026. — CIJ-2026-1-1/9, https://podaci.dzs.hr/2026/hr/121033;
  kolovoz 2026. — CIJ-2026-1-1/8, https://podaci.dzs.hr/2026/hr/121029;
  srpanj 2026. — https://podaci.dzs.hr/2026/hr/121443)
- Ritam: prva procjena ~1. u mjesecu, KONAČNI podaci ~15.
- **Koristiti konačne, ne prvu procjenu.** Šifra `1-1` = mjesečna (konačna)
  serija; `1-2` je prva procjena.
- Provjereno 19.8.2026: godišnje 3,9 %, mjesečno −0,2 % — poklapa se s kodom.
  Portal je prije ove provjere bio jednu objavu u zaostatku (imao je lipanj
  4,5 % / −0,4 % dok je srpanj već bio objavljen 14.8.2026.).
- Provjereno 17.9.2026: godišnje 4,2 %, mjesečno +0,4 % — konačni podaci,
  objavljeno 15.9.2026. (CIJ-2026-1-1/8, ne prva procjena — provjerena šifra
  publikacije i stvarni datum objave u sirovom HTML-u DZS-ove stranice, ne
  medijski prepis). Svih 13 stopa po skupinama potvrđeno riječ-po-riječ iz
  priopćenja (T1): Prijevoz +13,5 %, Stanovanje +10,8 %, Restorani +6,1 %,
  Zdravstvo +5,1 %, Alkoholna pića i duhan +3,9 %, Osiguranje i financijske
  usluge +3,6 %, Osobna njega i ostalo +2,8 %, Informacije i komunikacije
  +2,7 %, Rekreacija +2,4 %, Pokućstvo −0,3 %, Hrana −0,6 %, Usluge
  obrazovanja −2,0 %, Odjeća i obuća −5,1 %. Ponderi identični srpanjskima
  (potvrđeno usporedbom T1 oba mjeseca, red po red) — DZS ih revidira samo
  jednom godišnje, u siječnju. Zbroj doprinosa (Σw·r/100) = 4,09 %, poklapa se
  sa zbrojem DZS-ovih objavljenih doprinosa po skupinama (4,08 pp) naspram
  naslovne stope 4,2 % — isto očekivano odstupanje kao svaki mjesec.
- Provjereno 19.10.2026: godišnje 4,7 %, mjesečno +0,9 % — objavljeno
  15.10.2026. (CIJ-2026-1-1/9, https://podaci.dzs.hr/2026/hr/121033). Pročitano iz
  sirovog HTML-a stranice priopćenja (tablica 1), ne iz sažetka ni medijskog
  prepisa. **Status podatka:** prva procjena za rujan je CIJ-2026-1-2/9
  (2.10.2026., u popisu objava označena "prva procjena"); 15.10. objavljen je
  CIJ-2026-1-1/9 bez te oznake. Stranica priopćenja NE sadrži riječ "konačni",
  pa se status zaključuje iz šifre (1-1) i iz popisa objava, gdje se samo 1-2
  označava "prva procjena". U popisu DZS-a nema "druge procjene" (mediji su pisali
  o "drugoj procjeni"; DZS tako ništa ne označava).
  Svih 13 stopa (CPI, ECOICOP ver. 2, IX. 2026. / IX. 2025.): Prijevoz +16,0 %,
  Stanovanje, voda, električna energija, plin i ostala goriva +11,7 %, Restorani
  i usluge smještaja +6,5 %, Rekreacija, sport i kultura +5,0 %, Zdravstvo
  +4,6 %, Alkoholna pića i duhan +3,5 %, Usluge osiguranja i financijske usluge
  +3,5 %, Osobna njega, socijalna zaštita i razna roba i usluge +3,5 %, Usluge
  obrazovanja +2,9 %, Informacije i komunikacije +2,6 %, Hrana i bezalkoholna
  pića −0,5 %, Pokućstvo −0,6 %, Odjeća i obuća −6,6 %. Tri stope koje su stigle
  iz medija (Prijevoz, Stanovanje, Hrana) poklapaju se s tablicom. Ponderi
  identični kolovoškima, red po red (svih 13 i ukupno 1 000,00). Zbroj
  doprinosa (Σw·r/100) = 4,62 %, zbroj DZS-ovih objavljenih doprinosa 4,64 pp,
  naslovna stopa 4,7 % — isto očekivano odstupanje (−0,08 odnosno −0,06 pp).
  HICP za rujan: 4,3 % godišnje, 0,0 % mjesečno (NE koristi se).
- Provjereno 22.11.2026: godišnje 4,9 %, mjesečno +0,7 % — objavljeno
  16.11.2026. (CIJ-2026-1-1/10, https://podaci.dzs.hr/2026/hr/120907). Pročitano iz
  sirovog HTML-a stranice priopćenja (tablica 1), ne iz medijskog prepisa.
  **Status podatka:** prva procjena za listopad je CIJ-2026-1-2/10 (4.11.2026.,
  u popisu objava označena "prva procjena"); 16.11. objavljen je CIJ-2026-1-1/10
  bez te oznake (šifra 1-1, isto kao u prethodnim mjesecima).
  Svih 13 stopa (CPI, ECOICOP ver. 2, X. 2026. / X. 2025.): Prijevoz +17,3 %,
  Stanovanje, voda, električna energija, plin i ostala goriva +11,7 %, Restorani
  i usluge smještaja +5,9 %, Rekreacija, sport i kultura +5,1 %, Zdravstvo
  +4,8 %, Usluge osiguranja i financijske usluge +4,4 %, Alkoholna pića i duhan
  +3,8 %, Osobna njega, socijalna zaštita i razna roba i usluge +3,7 %, Usluge
  obrazovanja +3,5 %, Informacije i komunikacije +2,8 %, Hrana i bezalkoholna
  pića −0,4 %, Pokućstvo −0,3 %, Odjeća i obuća −7,1 %. Tri stope koje su
  stigle iz medija (Prijevoz, Stanovanje, Hrana) poklapaju se s tablicom.
  Ponderi identični rujanskim, red po red (svih 13 i ukupno 1 000,00). Zbroj
  doprinosa (Σw·r/100) = 4,85 %, zbroj DZS-ovih objavljenih doprinosa 4,84 pp,
  naslovna stopa 4,9 % — isto očekivano odstupanje (−0,05 odnosno −0,06 pp).
  HICP za listopad: 4,4 % godišnje, 0,3 % mjesečno (NE koristi se).
- Provjereno 16.12.2026: godišnje 4,0 %, mjesečno −0,3 % — **KONAČNI podaci**
  za studeni, objavljeni 15.12.2026. (CIJ-2026-1-1/11,
  https://podaci.dzs.hr/2026/hr/121175). Pročitano iz sirovog HTML-a stranice
  priopćenja (tablica 1), ne iz medijskog prepisa. Prva procjena (CIJ-2026-1-2/11,
  1.12.2026.) imala je iste stope (4,0 % / −0,3 %) i priopćenje o reviziji ne
  govori; ta procjena NIJE imala tablicu s 13 skupina, pa je portal čekao
  konačne podatke.
  Svih 13 stopa (CPI, ECOICOP ver. 2, XI. 2026. / XI. 2025.): Prijevoz +13,8 %,
  Stanovanje, voda, električna energija, plin i ostala goriva +9,3 %, Restorani
  i usluge smještaja +5,6 %, Rekreacija, sport i kultura +5,0 %, Zdravstvo
  +4,8 %, Usluge osiguranja i financijske usluge +4,7 %, Alkoholna pića i duhan
  +3,5 %, Osobna njega, socijalna zaštita i razna roba i usluge +3,9 %, Usluge
  obrazovanja +3,2 %, Informacije i komunikacije +3,1 %, Hrana i bezalkoholna
  pića 0,0 %, Pokućstvo −0,7 %, Odjeća i obuća −8,5 %. Ponderi identični
  listopadskima, red po red (svih 13 i ukupno 1 000,00). Zbroj doprinosa
  (Σw·r/100) = 3,98 %, zbroj DZS-ovih objavljenih doprinosa 3,98 pp (Hrana u
  tekstu bez doprinosa, tretirana kao 0), naslovna stopa 4,0 % — isto
  očekivano odstupanje (−0,02 pp).
  HICP za studeni: 3,8 % godišnje, −0,4 % mjesečno (NE koristi se).
- **Brojke izvedene iz CPI-ja i upisane RUČNO** (ne preko tokena) mijenjaju se
  zajedno s njim: `FAQ` niz (4,0 %, 10.000,00 € → 6.755,64 €; JSON-LD se zatim
  regenerira `node scripts/gen-faq-jsonld.js`) te `CALC_META.inflacija.faq`
  (realni prinos oročenja približno −2,2 % = 1,0167 / 1,04 − 1, stopa oročenja
  iz HNB tablice G1, vidi "Kamatne stope i iznosi kredita"; "10.000 / 1,04^10
  ≈ 6.755,64 €"). Zapis potencije prati stopu bez završne nule ("1,04", ne
  "1,040"; odluka 16.12.2026.). Samo stopa u tim tekstovima dolazi tokenom `{CPI}`.
- **HICP (harmonizirani indeks) NIJE CPI** — u istom priopćenju, u tablici T3,
  stoji i harmonizirana stopa (za srpanj 2026: 3,6 % godišnje, +0,6 %
  mjesečno). Lako se zamijeni s CPI-jem jer su brojevi blizu i u istom
  dokumentu. Portal koristi ISKLJUČIVO CPI (tablica T1 u prilogu), nikad HICP.
- Napomena: od siječnja 2026. CPI se računa po ECOICOP ver. 2, nova bazna
  godina 2025 = 100. Serije prije toga nisu na istoj bazi.
- **Od siječnja 2026. ECOICOP ver. 2 ima 13 skupina, ne 12** (ver. 1 je imala
  12). Razdvojene su npr. "Usluge osiguranja i financijske usluge" i "Osobna
  njega, socijalna zaštita i razna roba i usluge" — ranije spojene u "Ostala
  dobra i usluge". `KOSARICA` u kodu mora imati svih 13 skupina.
- **`KOSARICA` (težine i stope po skupinama) ažurira se ZAJEDNO s naslovnom
  stopom**, ne zasebno. Izvor: prilog priopćenja
  (`cij-2026-1-1_N_tablice-hr.xlsx`, list T1), stupac "Ponderi" (DZS ih
  objavljuje u PROMILIMA — podijeliti s 10 za %) i stupac s godišnjom stopom
  promjene za zadnji mjesec.
- **Zbroj doprinosa po skupinama (Σ w·r / 100) NIJE jednak naslovnoj stopi, i
  to NIJE greška.** Za srpanj 2026: zbroj doprinosa = 3,77 %, naslovna stopa =
  3,9 %. CPI se agregira preko indeksa i ulančavanja, ne kao ponderirani
  prosjek zaokruženih stopa po skupinama — isto "odstupanje" (3,76) postoji i
  u samom priopćenju, u zbroju objavljenih doprinosa. Portal to eksplicitno
  objašnjava korisniku (kartica "Od čega se sastoji potrošačka košarica").
  Prijašnja verzija `KOSARICA` (12 skupina, ver. 1) imala je stope koje se
  NISU poklapale ni s jednom stvarnom DZS objavom — bile su obrnuto izvedene
  da zbroj ispadne točno jednak naslovnoj stopi, i pogrešno pripisane DZS-u.
  Ne vraćati taj pristup: unositi isključivo objavljene brojke.

## Plaće

- Izvor: DZS, priopćenja "Prosječne mjesečne neto i bruto plaće"
- Pregled: https://podaci.dzs.hr/hr/podaci/trziste-rada/
- Zadnje korišteno: listopad 2026. — RAD-2026-1-1/10, https://podaci.dzs.hr/2026/hr/121179
  (prethodno rujan 2026. — RAD-2026-1-1/9, https://podaci.dzs.hr/2026/hr/120955;
  kolovoz 2026. — RAD-2026-1-1/8, https://podaci.dzs.hr/2026/hr/121041;
  srpanj 2026. — https://podaci.dzs.hr/2026/hr/121009)
- Ritam: mjesečno, s ~2 mjeseca zaostatka (zato ZADNJE_PLACE kasni za CPI-om)
- Provjereno 18.8.2026: neto 1.552 €, bruto 2.178 €, medijalna neto 1.324 € — poklapa se.
- Provjereno 21.8.2026: neto 1.555 €, bruto 2.184 €, medijalna neto 1.345 €,
  medijalna bruto 1.850 € — poklapa se.
- Provjereno 23.9.2026 (izvorni HTML priopćenja, ne medijski prepis): neto
  1.540 €, bruto 2.164 €, medijalna neto 1.346 €, medijalna bruto 1.853 € —
  poklapa se doslovno. Priopćenje eksplicitno navodi da je prosječna neto
  plaća nominalno pala 1,0 % naspram lipnja (medijalna porasla 0,1 %) —
  uobičajeno za srpanj jer lipanj nosi regres. `STUP1.prosjecnaPlaca` (HZMO,
  1. stup) NIJE dirana — HZMO za srpanj još uvijek računa s lipanjskom plaćom
  (1.555 €), vidi odjeljak "Mirovine (1. stup)".
- Provjereno 21.10.2026 (izvorni HTML priopćenja RAD-2026-1-1/8 od 21.10.2026.,
  ne medijski prepis): neto 1.543 €, bruto 2.180 €, medijalna neto 1.336 €,
  medijalna bruto 1.850 € — poklapa se doslovno (medijalna bruto nije bila u
  zadanim brojkama, uzeta iz tablice 2 priopćenja). Priopćenje navodi prosječnu
  neto nominalno +0,2 % naspram srpnja (realno −0,2 %), bruto +0,7 %,
  medijalnu neto −0,7 %, medijalnu bruto −0,2 %: **prosjek raste, medijan
  pada**, razlika prosjek−medijan (neto) sad 207 € (bila 194 €), bruto 330 €
  (bila 311 €). `PLACE_GOD` zadnji redak PREPISAN (ne dodan) na
  `[2026, 1543, 1336, 2180, 1850]`. `STUP1.prosjecnaPlaca`/`prosjecnaBruto`
  (HZMO) NISU dirani — HZMO još nije objavio rujansku statistiku, a
  kolovoška (`STUP1`) računa sa srpanjskom plaćom (1.540 €).
- Provjereno 22.11.2026: priopćenje RAD-2026-1-1/9 (rujan 2026.) još NIJE
  objavljeno. Na popisu objava (podaci.dzs.hr/hr/podaci/trziste-rada/) kartica
  ima planirani datum objavljivanja 23.11.2026. i nema priloga za preuzimanje;
  zadnje objavljeno je RAD-2026-1-1/8 (kolovoz 2026., 21.10.2026.). Portal ostaje
  na kolovozu: `ZADNJE_PLACE`, `TRZISTE.placaProsjek` i `PLACE_GOD` nisu
  mijenjani.
- Provjereno 7.12.2026 (izvorni HTML priopćenja RAD-2026-1-1/9 od 23.11.2026.,
  https://podaci.dzs.hr/2026/hr/120955, ne medijski prepis): rujan 2026. neto
  **1.543 €**, bruto **2.177 €**, medijalna neto **1.346 €**, medijalna bruto
  **1.859 €** (peta brojka je u priopćenju, nije izvedena računom). Prosječna
  neto je nominalno ista kao u kolovozu, pa je `TRZISTE.placaProsjek.prev`
  postavljen na 1543 (ticker "bez promjene"). `PLACE_GOD` zadnji redak PREPISAN
  na `[2026, 1543, 1346, 2177, 1859]`; ručna kartica "Prosječna bruto plaća"
  (literal, ne token) usklađena na 2.177,00 €. `PLACE_PUNE` i dalje izuzima
  2026. (rast 2010.-2025. nepromijenjen). `STUP1` (HZMO) NIJE dirano.
- Provjereno 22.12.2026 (izvorni HTML priopćenja RAD-2026-1-1/10 od 21.12.2026.,
  https://podaci.dzs.hr/2026/hr/121179, ne medijski prepis): listopad 2026. neto
  **1.555 €**, bruto **2.195 €**, medijalna neto **1.357 €**, medijalna bruto
  **1.879 €**. `TRZISTE.placaProsjek.prev` = 1543 (rujan). `PLACE_GOD` zadnji
  redak PREPISAN na `[2026, 1555, 1357, 2195, 1879]`; ručna kartica "Prosječna
  bruto plaća" (literal) usklađena na 2.195,00 €. **Zamka:** u tablici 1
  priopćenja uz listopad stoje 1.543 (neto) i 2.170 (bruto) — to je prosjek
  siječanj–listopad, NE rujan. `STUP1` (HZMO) NIJE diran.
- Minimalna bruto plaća: Uredba Vlade RH, NN 132/2025 → 1.050,00 € za 2026.
  https://mrosp.gov.hr/vijesti/minimalna-placa-za-2026-godinu-1-050-eura-bruto/13826
  Mijenja se jednom godišnje, uredbom u listopadu za sljedeću godinu.
  **Od 14.9.2026. konstante `MIN_PLACA` i `MIN_PLACA_GODINA`** (prije bio
  string literal zakopan izravno u kartici) — ažurirati oba polja, ne samo iznos.
- Napomena: od siječnja 2026. podaci se iskazuju prema NKD-u 2025.
- **`PLACE_GOD` (godišnji niz 2010.-2026., graf na `/pokazatelji/place`)
  zamijenjen stvarnim DZS vrijednostima 14.9.2026., nakon što je nalaz
  8.9.2026. pokazao da je bio dijelom izveden, ne prepisan.**
  Prosjek (neto i bruto) je **godišnji prosjek**, iz DZS-ovih godišnjih
  priopćenja: Narodne novine za 2010.-2022. (kune, preračunato po fiksnom
  tečaju 7,53450 kn/€), izravno u eurima za 2023.-2025. Provjereno za svih
  16 godina, primarni izvor za svaku.
  Medijan (neto i bruto, 2016.-2025.) je **prosinačka** vrijednost te godine,
  ne godišnji prosjek — **DZS medijalnu plaću ne objavljuje kao godišnji
  prosjek, samo mjesečno.** Provjereno u svih 7 godišnjih priopćenja
  2016.-2022. (nijedno je ne spominje) i u godišnjim objavama 2023.-2025.
  (isto). Medijan je zato uzet iz DZS-ovih PROSINAČKIH mjesečnih objava,
  svih 10 godina, primarni izvor za svaku (arhiva `web.dzs.hr` za
  2016.-2022., `podaci.dzs.hr`/`dzs.gov.hr` izravno u eurima za
  2023.-2025.). Ovo je sad i eksplicitno označeno na portalu (graf, tooltip,
  kartice, FAQ), gdje je prije bilo predstavljeno kao da je iste vrste kao
  prosjek.
  Zadnji redak (2026.) ostaje zadnji objavljeni mjesec (lipanj), nedirano —
  već potvrđeno u ovom fileu iznad.
  **Prijašnje vrijednosti bile su dijelom izvedene, ne prepisane:** omjer
  neto/bruto (prosjek) bio je 0,7120-0,7126 kroz svih 17 godina niza — dok
  stvaran DZS omjer u istim tim godinama varira 0,696-0,736 (dvije porezne
  reforme). Isti potpis kod bruto medijana (omjer 0,716-0,717 naspram
  stvarnog 0,849-0,857). Zaključak: bruto stupac (prosjek i medijan) nije bio
  neovisno preuzet od DZS-a nego računat kao `neto × ~1,404`. Neto stupac je
  bio jednom prepisan pa otad zastario bez ponovne provjere — 2010. je
  gotovo točno pogodio izvor, ali odstupanje raste kroz godine i posebno
  ubrzava 2022.-2025. (2024. odstupao 53 €, 2025. čak 99 €).
  Uveden `PLACE_GOD_NEPUNA`/`PLACE_PUNE` (isti obrazac kao `HPI_GOD_NEPUNA`/
  `HPI_PUNE` kod nekretnina): zadnji redak ne ulazi u izračun "Rast
  prosjeka"/"Rast medijana", jer bi usporedio godišnji prosjek (ili
  prosinac) s jednim mjesecom. Rast prosjeka sad ide 2010.-2025.: **104,4 %**
  (bilo 119,3 %, staro poklapanje bilo je slučajno, ne metodom — oba kraja
  starog niza bila su gotovo točna pa je greška u sredini niza bila
  nevidljiva u ovom izračunu). Rast medijana ide prosinac 2016.-prosinac
  2025.: **96,0 %** (bilo 100,4 %, i miješalo je prosinac s lipnjem).
- **ODLUKA (19.8.2026): tablica SEKTORI (plaće po djelatnostima) uklonjena je
  u cijelosti.** Od 21 vrijednosti samo 2 su bile objavljene (dva ekstrema iz
  DZS vijesti), 1 je bila u izravnoj suprotnosti s izvorom (farmaceutska
  proizvodnja 4.281 € nasuprot DZS-ovom izričito navedenom maksimumu od
  2.364 € za isto razdoblje), a 18 bez ikakvog izvora. Tablica je miješala
  dvije razine NKD klasifikacije (sekcije i uže odjeljke u istom stupcu) i
  prikazivala se pod oznakom "Izvor: DZS, statistika plaća". DZS u mjesečnom
  priopćenju NE objavljuje raščlambu plaća po djelatnostima — samo najvišu i
  najnižu, u prozi vijesti, ne u tablici. Ako se prikaz ikad vrati, mora imati
  puni objavljeni raspon, ne interpolaciju između krajnosti.

## Kamatne stope i iznosi kredita

- Izvor: HNB, **Tablica G2** — Kamatne stope kreditnih institucija na kredite
  kućanstvima (novi poslovi), vagani mjesečni prosjeci
- Stranica: https://www.hnb.hr/statistika/statisticki-podaci/financijski-sektor/druge-monetarne-financijske-institucije/kreditne-institucije/kamatne-stope
- Lokalna kopija tablice: `h-g2-2.xlsx` (nije u repozitoriju)
- Zadnje korišteno: listopad 2026.
- Ritam: mjesečno
- Provjereno 18.8.2026: stambeni 2,90 %, gotovinski nenamjenski 5,42 %,
  novi stambeni krediti 316,59 mil € — poklapa se s kodom u decimalu.
- Provjereno 1.9.2026: stambeni 2,91 %, gotovinski nenamjenski 5,39 %,
  novi stambeni krediti 370,46 mil € — poklapa se s kodom u decimalu.
  Lipanjske vrijednosti u tablici (prije ovog ažuriranja) poklapale su se s
  onim što je portal imao, mapiranje stupaca potvrđeno neovisnim
  preračunom "godišnje promjene" (ZI−12) iz postojećih nizova.
- Provjereno 22.12.2026 (`h-g2.xlsx` sa stranice HNB-a, datoteka od
  30.11.2026., list `EUR`): dodana TRI mjeseca, kolovoz, rujan i listopad 2026.
  (stupci FW, FX, FY; portal je dotad bio na srpnju = FV), u svih 14 `KS_*`
  nizova, `KS_MJ` 175 → 178. **Bez revizija**: svih 175 ranijih mjeseci u portalu
  poklapa se s tablicom. Listopad: stambeni 2,92 % (FY19), stambeni EKS 3,29 %
  (FY76), gotovinski nenamjenski 5,45 % (FY31), EKS 5,78 % (FY78), novi stambeni
  krediti 420,68 mil € (FY52), gotovinski 461,89 mil € (FY64).
  `TRZISTE.stambeni.prev` = 2,94 (rujan, FX19). Iznosi se uzimaju iz bloka
  nominalnih stopa (redci 52, 64, 47), ne iz bloka EKS (85, 87, 84).
  Uočeno, NIJE dirano: `KS_EKSGOTOVINSKI`, `KS_EKSOSTALE` i
  `KS_IZNOSGOTOVINSKI` imaju `null` za siječanj 2023., a tablica ima 5,79, 5,69
  i 189,90.
- **Kamata na oročenje u FAQ-u kalkulatora inflacije** (`CALC_META.inflacija.faq`,
  "Je li oročenje isplativo uz trenutnu inflaciju?"): HNB **tablica G1**,
  `h-g1.xlsx`, list `EUR`, **ćelija FY16** (kućanstva, oročeni depoziti od 6
  mjeseci do 1 godine, novi poslovi, listopad 2026.) = **1,67 %**. Realni prinos
  = 1,0167 / 1,04 − 1 = **−2,2 %** (inflacija 4,0 %, studeni 2026.). Stopa i
  oznaka mjeseca u tekstu upisane su RUČNO: mijenjaju se s HNB ažuriranjem, a
  realni prinos i sa svakom novom inflacijom. Prijašnjih 1,15 % nije imalo
  dokumentiran izvor (u kodu od prvog uploada 17.8.2026.).
- **ODLUKA (18.8.2026, revidirana 19.8.): portal prikazuje i nominalnu i
  EKS.** Kartice na vrhu prikazuju nominalnu (2,90 % stambeni, 5,42 %
  gotovinski), a tablica niže na istoj stranici ("Prosječne kamatne stope na
  jednom mjestu") ima oba stupca — Nominalna i EKS — uz stupac Razlika u
  postotnim bodovima i uvodni tekst koji objašnjava razliku i upućuje da se
  ponude uspoređuju po EKS-u. Kod ažuriranja podataka ažurirati OBA stupca.
  (Ranija verzija ove odluke tvrdila je da EKS treba dodati i da izmjena
  "još nije provedena" — netočno, tablica je već imala oba stupca.)
- **HNB tiho revidira već objavljene mjesece — nema oznake koja bi to trajno
  pamtila.** Ažuriranje datoteke od 4.8.2026. bilo je opisano kao "ispravak
  EKS-a travanj i lipanj 2026.", što znači da je **3,25 % (stambeni EKS,
  lipanj 2026.) koje portal prikazuje samo revidirana vrijednost**, ne
  izvorno objavljena. `?version=` na URL-u datoteke vraća 404 (nema povijesti
  verzija), a marker koji HNB ponekad stavlja uz revidirane brojke u samoj
  tablici se naknadno briše. Praktična posljedica: ne pretpostavljati da je
  jednom pročitana brojka za prošli mjesec i dalje ista — kod svake provjere
  pročitati cijeli zadnji objavljeni mjesec iznova, ne samo najnoviji.
- Napomena: od siječnja 2023. svi podaci se odnose samo na kredite u eurima;
  povijesni redci uključuju kune s valutnom klauzulom.
- **UPOZORENJE (1.9.2026): "Za ostale namjene" NIJE "Gotovinski nenamjenski
  krediti".** Mediji su za srpanj 2026. navodili "gotovinski 5,29 %" — to je
  redak "Za ostale namjene" (`KS_OSTALE`), portal koristi "Gotovinski
  nenamjenski krediti" (`KS_GOTOVINSKI`, 5,39 % za srpanj). Dvije različite
  kategorije u istoj tablici G2, lako se zamijene.
- **ODLUKA (1.9.2026): svih 14 KS_* nizova ažurira se svaki mjesec**, uklj.
  `KS_PREKORACENJE`/`KS_KARTICE`/`KS_OSTALE`/`KS_EKSOSTALE`/
  `KS_IZNOSREVOLVING` koji se danas nigdje ne prikazuju (dead — nijedan se
  ne indeksira s `[ZI]` u predlošku). Odstupa od pravila "ne ažuriraj mrtvo
  polje" (vidi STUP2.imovina) jer su ovo rastući mjesečni nizovi dijeljene
  duljine (`KS_MJ`) — preskakanje bi ih ostavilo kraćima od ostalih i
  otvorilo rupu (`undefined`) ako se ikad počnu prikazivati. STUP2.imovina
  nije taj slučaj: ondje se vrijednost PREPISUJE svaki mjesec, ne dodaje.

## Mirovine (1. stup)

- Izvor: HZMO, "Aktualna statistika za <mjesec> — isplata u <mjesec+1>"
- Pregled: https://www.mirovinsko.hr/hr/statistika/860
- Pregled osnovnih podataka: https://www.mirovinsko.hr/hr/statistika/3757
- Zadnje korišteno: studeni 2026. (isplata u prosincu)
  https://www.mirovinsko.hr/hr/aktualna-statistika-za-studeni-2026-isplata-u-prosincu-2026/148
  (prethodno rujan 2026. i kolovoz 2026. — isti oblik adrese, s nazivom mjeseca)
  (napomena 1.9.2026: stara URL adresa za lipanj sad preusmjerava/prikazuje isti,
  najnoviji sadržaj — HZMO očito ne drži zasebne arhivirane stranice po mjesecu,
  nego prepisuje istu adresu. Nema načina provjeriti prošlu objavu preko URL-a.)
- Ritam: mjesečno; URL sadrži naziv mjeseca pa se mijenja svaki mjesec
- Provjereno 18.8.2026: 721,73 € i 46,50 % i 1:1,46 — poklapa se u decimalu.
- **Definicija koju portal prikazuje, ne mijenjati bez odluke:**
  prosječna UKUPNA starosna mirovina, ZOMO, BEZ međunarodnih ugovora
  (studeni 2026: 534.278 korisnika). HZMO objavljuje i druge brojke za
  "prosječnu mirovinu" (sveukupno s DVO/ZOHBDR/HVO, s međunarodnim ugovorima)
  — nisu istog obuhvata. Kartica za 40+ godina staža koristi ISTI obuhvat
  (vidi ODLUKU 3.10.2026. niže).
- Udio u plaći se računa prema neto plaći koju HZMO sam navodi u objavi. Za
  statistiku za studeni 2026. to je listopad 2026. (1.555 €), dakle mirovina i plaća
  NISU iz istog mjeseca. Tako to radi i HZMO.
- **Udjeli mirovine u plaći (46,50 % i 56,65 %) se PREUZIMAJU od HZMO-a, ne
  računaju iz `prosjecnaMirovina`/`prosjecnaPlaca`.** HZMO ih objavljuje
  doslovno, s izričito navedenim razdobljem plaće koje koristi u tom
  izračunu — obično mjesec starije od zadnje DZS objave, jer HZMO svoj
  izvještaj sastavlja prije nego DZS objavi noviji mjesec. Pri svakom
  ažuriranju upisati OBA broja iz izvora: i postotak i razdoblje plaće
  (`STUP1.udioPlace`/`udio40Place`/`placaMjesec`) — ne preračunavati ih sami
  niti pretpostaviti da je to razdoblje isto kao `ZADNJE_PLACE` (DZS).
- Provjereno 21.8.2026: 879,28 € (40+ godina staža), 46,50 % i 56,65 % —
  poklapa se doslovno s izvorom.
- Provjereno 1.9.2026: 722,01 € i 46,43 % i 1:1,46 — poklapa se u decimalu.
  879,69 € (40+ godina staža) i 56,57 % — poklapa se doslovno s izvorom.
- Provjereno 3.10.2026. (statistika za kolovoz 2026., izvorni HTML i PDF):
  755,65 € (531.809 korisnika), 49,07 % i 1 : 1,46; 1.075,72 € (40+ godina
  staža, 103.042 korisnika) i 69,85 %; plaća na koju se HZMO poziva je za
  srpanj 2026. (1.540 €); osiguranici 1.797.071, korisnici mirovina 1.234.959.
- Provjereno 21.10.2026. (statistika za rujan 2026., izvorna HTML stranica
  HZMO-a; PDF `osnovni-podatci-2026-10-HR.pdf` dostupan, ali nije otvoren):
  osiguranici 1.786.655 (948.667 muškaraca, 837.988 žena), korisnici mirovina
  1.236.132, odnos 1 : 1,45; prosječna ukupna starosna netomirovina (ZOMO,
  bez međunarodnih ugovora) 759,89 € za 533.246 korisnika, udio u plaći 49,25 %;
  mirovina za 40+ godina staža 1.082,54 €, udio 70,16 %; HZMO oba udjela
  računa s plaćom za **kolovoz 2026. (1.543 €)**. Udjeli su preuzeti doslovno iz
  objave, ne računati. Poklapa se doslovno sa zadanim brojkama.
  **Omjer se promijenio prvi put otkad se bilježi u ovom fileu (od 18.8.2026.):
  1 : 1,46 → 1 : 1,45** (osiguranici −10.416, umirovljenici +1.173; 1.786.655 /
  1.236.132 = 1,4454). **Prvi put se razdoblje plaće koje HZMO koristi poklapa
  s `ZADNJE_PLACE` (DZS)** — `STUP1.placaMjesec` i `ZADNJE_PLACE` sad su oba
  kolovoz, no ostaju zasebna polja. Prijašnja napomena iz DZS-ovog zapisa od
  21.10.2026. (HZMO još računa sa srpanjskom plaćom) time je zastarjela.
  `STUP1.prosjecnaPlaca` ažurirana na 1.543 €, a `STUP1.prosjecnaBruto` na
  2.180 € (DZS kolovoz) radi dosljednosti; to polje ne čita nijedno mjesto u
  kodu.
  Omjer 1,46 bio je upisan i kao literal na dva mjesta u `POK_KAT.mirovine`
  (rečenica u `bluf` i kartica "Zaposlenih po umirovljeniku") — oba
  prepisana na 1,45.
- Provjereno 22.12.2026. (statistika za studeni 2026., izvorna HTML stranica
  HZMO-a; datoteke te objave na poslužitelju nose datum 21.12.2026.):
  osiguranici 1.754.632 (933.059 muškaraca, 821.573 žene), korisnici mirovina
  1.236.448, odnos 1 : 1,42 (bio 1 : 1,45); prosječna ukupna starosna
  netomirovina (ZOMO, bez međunarodnih ugovora) 760,74 € za 534.278 korisnika,
  udio u plaći 48,92 %; 40+ godina staža 1.082,27 €, udio 69,60 %; HZMO oba
  udjela računa s plaćom za listopad 2026. (1.555 €).
  `TRZISTE.mirovina.prev` = **760,25 €** (listopad 2026.): datoteka
  `osnovni-podatci-2026-11-HR.xlsx` (isplata u studenome), list
  `NOVO GRAF+TABLICA`, redak "Ukupno starosna mirovina" (dio bez međunarodnih
  ugovora), ćelija **C52** (broj korisnika B52 = 534.304). Listopadska objava
  nije bila zasebno unesena na portal. Razlika 0,49 € manja je od praga 0,5 €
  pa ticker i kartica pokazuju "bez promjene".
  Osiguranici i korisnici mirovina uzeti su iz istih polja HTML stranice kao u
  rujanskom unosu (ukupno, uz podjelu na muškarce i žene); rujanska stranica je
  prepisana pa usporedba jedne uz drugu nije moguća, a gornja xlsx datoteka te
  dvije brojke ne sadrži.
- **ODLUKA (3.10.2026): mjera za 40+ godina staža promijenjena.** Prijašnja
  vrijednost (879,69 €) ne postoji ni u jednom HZMO PDF-u koji je otvoren
  (siječanj, lipanj, srpanj i kolovoz 2026.) — nije utvrđeno što je bila.
  Nova mjera: red "Prosječna starosna mirovina prema ZOMO-u s mirovinskim
  stažem od 40 i više godina", iz dijela "bez međunarodnih ugovora" — isti
  obuhvat kao glavna kartica. Kartica sad izričito navodi "bez međunarodnih
  ugovora". Polje `STUP1.mirovina40Bez` (1.030,72 €, svibanj) obrisano kao
  duplikat: bila je ista serija kao nova mjera.
- **Arhiva HZMO statistike:** `https://www.mirovinsko.hr/UserDocsImages/statistika/Osnovni-podatci-2026/osnovni-podatci-2026-N-HR.pdf`,
  gdje je N mjesec ISPLATE (ne mjesec na koji se podatak odnosi). Stranica
  statistike prikazuje samo tekući mjesec, ali PDF-ovi ostaju dostupni. Red za
  40+ staža, potvrđeno: prosinac 2025. 1.005,68 € · svibanj 2026. 1.030,72 € ·
  srpanj 2026. 1.029,44 € · kolovoz 2026. 1.075,72 € · rujan 2026. 1.082,54 €
  · listopad 2026. 1.082,33 € (`…-2026-11-HR.xlsx`, C66) · studeni 2026.
  1.082,27 € (HTML stranica).
- **Usklađivanje mirovina:** AVM od 1.7.2026. iznosi 15,64 €, usklađivanje
  5,40 % (prethodno 14,84 €, 2,68 %). Odluka 26. sjednice Upravnog vijeća HZMO-a,
  26.8.2026. (Vlada RH: https://vlada.gov.hr/aktualna-vrijednost-mirovine-od-1-srpnja-2026-povecana-za-5-40-posto/47190).
  Povećane mirovine isplaćene su u rujnu s mirovinom za kolovoz, uz razliku
  za srpanj — kolovoška statistika je prva s povećanjem.
- Kolovoz naspram srpnja: prosječni iznosi u 136 usporedivih redaka tablica
  (najmanje 200 korisnika po retku) porasli su 4,2–5,8 %, medijan 4,67 %
  (glavna brojka +4,66 %, 40+ staža +4,50 %). Rast je sustavan, ne posljedica
  strukture korisnika. Zašto nije punih 5,40 % nije utvrđeno. Nisu uključeni
  retci s manje od 200 korisnika i 19 redaka tablice po stažu koji su u
  srpanjskom PDF-u HZMO-a pokvareni (npr. "19105,00" i udio "1228,62%").
- **`ZADNJE_HZMO` i `ZADNJE_HANFA` su ODVOJENE konstante i moraju ostati
  odvojene.** HZMO (1. stup, ovaj odjeljak) i HANFA (2./3. stup, odjeljak
  ispod) su različite institucije s vlastitim kalendarima objave. Da danas
  obje nose "lipanj 2026." je slučajnost dvaju trenutno usklađenih ciklusa,
  ne strukturno jamstvo — sutra HZMO može objaviti novi mjesec dok je HANFA
  još na starom, ili obrnuto. Spajanje u jednu konstantu bilo bi tiho
  pogrešno točno onog dana kad se ciklusi razmaknu.
- **ODLUKA (1.9.2026): `STUP1.mirovina40Mjesec` više NIJE zasebna vrijednost
  — izjednačena je s `ZADNJE_HZMO`** (vezana na konstantu, ne kopirana kao
  literal). Raniji zapis ("kasni jedan mjesec za glavnom brojkom ISTE HZMO
  objave") bila je naša interpretacija bez oslonca u izvoru: provjereno
  izravno u sirovom HTML-u objave za srpanj 2026, rečenica uz 879,69 € NE
  navodi zaseban mjesec za tu brojku — jedini mjesec u rečenici
  ("za lipanj 2026.") odnosi se na plaću u omjeru, isto kao i za glavnu
  mirovinu. Dok izvor ne kaže drugačije, tretira se kao dio iste srpanjske
  objave kao i ostatak stranice. **Ako se ikad pokaže da HZMO ovu brojku
  stvarno objavljuje s drugim razdobljem** (npr. eksplicitno "za svibanj
  2026." uz samu mirovinu, ne uz plaću), vratiti zaseban literal ovdje i
  ukloniti vezu na `ZADNJE_HZMO`.

## Mirovinski fondovi (2. i 3. stup)

- Izvor: HANFA, mjesečno izvješće
- Pregled svih mjesečnih izvješća: https://www.hanfa.hr/statistika/mjesecna-izvjesca/
- RSS (globalan, sve HANFA vijesti, ne samo statistika): https://hanfa.hr/rss
- Zadnje korišteno: studeni 2026. — xlsx `mi-12_26.xlsx` (Mjesečno izvješće br. 12/2026,
  objavljeno 18. 12. 2026.; adresa datoteke: dopuniti)
  (prethodno listopad 2026. — xlsx `mi-11_26.xlsx`
  (https://www.hanfa.hr/media/nhfjep4g/mi-11_26.xlsx); priopćenje za listopad nije
  bilo na popisu izvješća, adresa .../mjesecno-izvjesce-za-listopad-2026/ vraćala 404;
  rujan 2026. — https://hanfa.hr/vijesti/mjesecno-izvjesce-za-rujan-2026;
  kolovoz 2026. — https://hanfa.hr/vijesti/mjesecno-izvjesce-za-kolovoz-2026)
- Ritam: mjesečno
- Provjereno 18.8.2026: kategorija B 73,73 % (A 23,16 %, C 3,11 %),
  neto imovina OMF-ova 28,7 mlrd € — poklapa se.
- Provjereno 21.8.2026: kategorija B 73,51 % (A 23,45 %, C 3,04 %),
  neto imovina OMF-ova 28,8 mlrd € — poklapa se.
- Provjereno 23.9.2026 (izvorni tekst objave, ne xlsx — brojevi koje objava
  navodi u prozi provjereni izravno): OMF ukupno 2.423.613 članova (A 23,78 %,
  B 73,23 %, C 2,99 %), neto imovina OMF-ova 29,1 mlrd € — poklapa se doslovno.
  Nominalni prinosi Mireksa na godišnjoj razini (12 mj.) 19,11 % (A) / 10,40 %
  (B) / 1,21 % (C) — poklapa se doslovno. DMF: 463.428 članova ODMF, 51.936
  ZDMF, neto imovina DMF-ova 1,8 mlrd € — poklapa se. Objava ne navodi ytd,
  10-godišnji prosjek ni raščlambu članova/imovine po kategoriji broj-po-broj
  (to je u xlsx prilogu, tablice 1.1/1.2/1.8/1.9) — te brojke potvrđene samo
  interno: zbroj tablice 1.2 (dobne skupine ≤18-50,54) daje točno navedeni
  `STUP2_B_ISPOD55`, a zbroj članova/imovine po kategorijama A+B+C daje točno
  ukupne brojke koje objava navodi. Naziv datoteke potvrđen prema
  AZURIRANJE.md obrascem (mjesec+1): mi-09_26.xlsx za kolovoz.
- Provjereno 21.10.2026 (izvorni tekst objave od 21.10.2026. + xlsx
  `mi-10_26.xlsx`, tablice 1.1, 1.2, 1.8, 1.9, 1.11, 1.15, 1.18, 1.22): OMF
  ukupno 2.429.496 članova (A 585.490 = 24,10 %, B 1.772.952 = 72,98 %,
  C 71.054 = 2,92 %), neto imovina A 1.917,9 / B 25.642,2 / C 1.424,7 mil €
  (zbroj 29,0 mlrd €). MIREX 12 mj. / od početka godine / 10 god.: A 15,23 /
  12,56 / 8,67 %, B 8,00 / 6,41 / 5,26 %, C 0,32 / **−0,02** / 2,20 % —
  poklapa se doslovno. Mjesečni MIREX prinosi (A −1,30 %, B −0,80 %,
  C −0,72 %) portal ne prikazuje. `STUP2_B_ISPOD55` = 1.460.186 (zbroj
  tablice 1.2, B, dobi ≤18 do 50-54). DMF: 465.630 ODMF + 51.931 ZDMF =
  517.561 članova; neto imovina 1.512,59 mil € (ODMF) + 305,69 mil € (ZDMF)
  = 1,82 mlrd €. Prvi put da je neka vrijednost u `STUP2` negativna (C,
  `ytd` −0,02 %): prikazuje se s predznakom, bez boje i strelice.
- Provjereno 22.11.2026 (xlsx `mi-11_26.xlsx`, 2.348.051 B, s hanfa.hr; tablice
  1.1, 1.2, 1.8, 1.9, 1.11, 1.15, 1.18, 1.22): OMF ukupno 2.432.680 članova
  (A 591.868 = 24,33 %, B 1.771.153 = 72,81 %, C 69.659 = 2,86 %), neto imovina
  A 1.962,0 / B 25.816,1 / C 1.402,0 mil € (zbroj 29,2 mlrd €). MIREX 12 mj. /
  od početka godine / 10 god.: A 13,56 / 12,28 / 8,51 %, B 7,45 / 6,77 / 5,19 %,
  C 0,40 / 0,39 / 2,09 % — poklapa se doslovno. `STUP2_B_ISPOD55` = 1.455.064
  (zbroj tablice 1.2, B, dobi ≤18 do 50-54: 348 · 5.648 · 122.629 · 214.001 ·
  260.751 · 296.430 · 297.986 · 257.271). DMF: 467.706 ODMF + 52.170 ZDMF =
  519.876 članova; neto imovina 1.528,20 mil € (ODMF) + 308,55 mil € (ZDMF) =
  1,84 mlrd €. Kategorija C se vratila u plus od početka godine (`ytd` −0,02 →
  +0,39 %); kategorija A: prinos zadnjih 12 mjeseci 15,23 → 13,56 %.
  HZMO (1. stup) nije dirano: stranica statistike i dalje pokazuje rujan 2026.,
  pa banner na `/pokazatelji/mirovine` sad prikazuje "rujan 2026. / listopad 2026."
  (`ZADNJE_HZMO` i `ZADNJE_HANFA` su odvojeni, v. odjeljak "Mirovine (1. stup)").
  **Napomena uz unos:** `STUP3.clanovi` i `STUP3.imovina` u kodu su zasebno
  upisani zbrojevi (`467706 + 52170`, `(1528.20 + 308.55) / 1000`), ne izvode se iz
  `otvoreni`/`zatvoreni`/`imovinaOtvoreni`/`imovinaZatvoreni`. Pri svakom ažuriranju
  treba promijeniti oba mjesta (AZURIRANJE.md tvrdi da se ta dva polja
  izračunavaju, što za kod nije točno).
- Provjereno 21.12.2026 (xlsx `mi-12_26.xlsx`, 2.348.323 B, lokalna kopija iz
  Downloads; naslovnica: br. 12, Zagreb 18.12.2026., „Studeni 2026."; tablice 1.1,
  1.2, 1.8, 1.9, 1.11, 1.15, 1.18, 1.22). Ćelije: članstvo OMF „Stanje na kraju
  tekućeg mjeseca" list 3 (`P24`/`Q24`/`R24`/`S24`), imovina OMF list 6
  (`B25`/`B26`/`B27`, tisuće €), MIREX list 6 (red 42 = A, 47 = B, 52 = C; stupci
  `H` = 12 mj., `G` = od početka godine, `K` = 10 god.), `STUP2_B_ISPOD55` list 3
  (`I38:I45`), ODMF članstvo list 8 (`J12`, „Kraj razdoblja"), ZDMF članstvo list 12
  (`B30`), imovina ODMF list 10 (`B18`) i ZDMF list 14 (`B31`), obje u tisućama €.
  OMF ukupno 2.436.210 članova (A 598.903 = 24,58 %, B 1.769.200 = 72,62 %,
  C 68.107 = 2,80 %), neto imovina A 1.994,8 / B 25.863,8 / C 1.381,3 mil €
  (zbroj 29,2 mlrd €). MIREX 12 mj. / od početka godine / 10 god.: A 12,49 / 11,41 /
  8,33 %, B 7,07 / 6,59 / 5,18 %, C 0,66 / 0,79 / 2,16 % (sirovi decimalni zapisi
  × 100, zaokruženo na 2 decimale; npr. B od početka godine 0,0658829 → 6,5883 →
  6,59). `STUP2_B_ISPOD55` = 1.450.388 (zbroj tablice 1.2, B, dobi ≤18 do 50-54:
  355 · 5.503 · 119.726 · 213.118 · 260.316 · 295.659 · 298.295 · 257.416; kontrola:
  ukupno B u tablici 1.2 = 1.769.200 = B u tablici 1.1). DMF: 469.977 ODMF + 52.504
  ZDMF = 522.481 članova; neto imovina 1.534,95 mil € (ODMF) + 310,01 mil € (ZDMF) =
  1,84 mlrd €. Kontrola kontinuiteta: „Stanje na početku mjeseca" u tablici 1.1
  (2.432.680; A 591.868, B 1.771.153, C 69.659) jednako je vrijednostima unesenima
  22.11.2026.; imovina umanjena za mjesečnu promjenu daje prošlomjesečne iznose
  (1.962,0 / 25.816,1 / 1.402,0; ODMF 1.528,20; ZDMF 308,55).
  **Revizije preliminarnih podataka:** „Početak razdoblja" ODMF u tablici 1.11 je
  467.726 (uneseno 22.11.: 467.706, razlika 20); ZDMF 52.504 − mjesečna promjena 333 =
  52.171 (uneseno: 52.170, razlika 1). Tablice 1.11 i 1.18 označene su kao
  preliminarni podaci. Tablice 1.12 i 1.19 (struktura ODMF/ZDMF po dobi) kvartalni su
  podaci za rujan 2026. i portal ih ne koristi.
  HZMO (1. stup) nije dirano (`ZADNJE_HZMO` ostaje rujan 2026.), pa banner na
  `/pokazatelji/mirovine` prikazuje „rujan 2026. / studeni 2026.".

## Nekretnine — indeks cijena

- Izvor: DZS, priopćenja "Indeksi cijena stambenih objekata"
- Pregled: https://podaci.dzs.hr/hr/podaci/cijene/indeksi-cijena-stambenih-objekata/
- Zadnje objavljeno: II. tromjesečje 2026. (**privremeni podaci**) — CIJ-2026-2-1/2,
  https://podaci.dzs.hr/2026/hr/121053 (prethodno I. tromjesečje 2026. —
  https://podaci.dzs.hr/2026/hr/121605)
- Tablice (Q1): https://podaci.dzs.hr/media/4i3ntich/cij-2026-2-1_1_tablice-hr.xlsx
- Cijeli niz (PC-Axis): https://web.dzs.hr/PX-Web.asp?url=%22Hrv/Archive/stat_databases.htm%22
- Alternativni izvori istog podatka (oba obična preuzimanja, bez PC-Axisa):
  - HNB, **Tablica J3 "Indeksi cijena stambenih objekata"**:
    https://www.hnb.hr/documents/20182/840f0cd0-8480-4b7b-aeaf-40042a456ff9
    (nalazi se na https://hnb.hr/statistika/statisticki-podaci/odabrane-nefinancijske-statistike/indeksi-cijena)
    URL je trajan — HNB mijenja sadržaj datoteke, ne adresu.
    Danas nosi Q1 2026. (zadnja izmjena 21.7.2026., NAKON DZS revizije od
    2.7.2026.) — prijašnja tvrdnja da J3 kasni za DZS-om (zadnja izmjena bila
    21.4.2026., prije revizije) više ne vrijedi, provjereno 19.8.2026.
  - Eurostat, skup podataka `prc_hpi_q`:
    https://ec.europa.eu/eurostat/databrowser/view/prc_hpi_q/default/table?lang=en
    Filtrirati Croatia, preuzeti CSV. **Eurostat je na bazi 2015 = 100**, drži
    svoju referentnu godinu neovisno od DZS-a — neće dati DZS-ovu novu bazu.
- Ritam: tromjesečno. Objave: 2.7.2026 (Q1), 1.10.2026 (Q2),
  8.1.2027 (Q3), 5.4.2027 (Q4)
- Provjereno 18.8.2026: godišnji rast **14,3 %** za Q1 2026. Ispravljeno u
  kodu (`1d74c37`), prikazuje se na sva tri mjesta s istim brojem decimala.
- Novi ukupni indeks za Q1 2026. na bazi 2025 = 100 iznosi **108,36**
  — iskorišten 14.9.2026. kao zadnji (nepuni) redak zamijenjenog `HPI_GOD`
  niza, vidi ODLUKU ispod.
- **ODLUKA (18.8.2026): `HPI_GOD` niz se NE mijenja prije lansiranja — POVUČENA
  14.9.2026.** Pretpostavka na kojoj je odluka počivala ("za graf trenda
  bazna godina je nebitna — oblik krivulje je isti na 2015 = 100 i na
  2025 = 100") vrijedi SAMO za čistu preskalaciju (množenje svake vrijednosti
  konstantom). DZS-ova promjena baze od 2.7.2026. NIJE bila čista
  preskalacija — uz novu bazu revidirane su i same vrijednosti niza.
  DZS to i izričito navodi u fusnoti tablice: "Revidirani su podaci za
  razdoblje od prvog tromjesečja 2002. do četvrtog tromjesečja 2025."
  Odstupanje svake godine od onoga što bi dala čista preskalacija kretalo se
  od −6,0 % do +10,5 %, dakle nije konstantno — dokaz da je riječ o pravoj
  metodološkoj reviziji, ne samo o promjeni baze. Portal je do 8.9.2026.
  prikazivao **115,6 %** ukupnog rasta 2015.–2025.; stvarna vrijednost po
  revidiranom nizu je **127,1 %**. Cijeli `HPI_GOD` niz zamijenjen je
  14.9.2026. revidiranim nizom (2025. = 100), zajedno sa svim hardkodiranim
  tekstovima koji su spominjali staru bazu ("2015. = 100"). Zapisano u
  NOTES.md §6.
- **ODLUKA (18.8.2026): banner za Nekretnine ne kaže više "Zadnje ažuriranje"
  nego "Indeks cijena: prvo tromjesečje 2026."** — kategorija ima tri
  razdoblja (HPI Q1 2026., dozvole lipanj 2026., kupoprodaje 2025.) pa jedan
  datum ne može stajati za sve. Nova formulacija tvrdi samo ono što jest.
  Izmjena u index.html još nije provedena.
- **ODLUKA (19.8.2026): `HPI_GOD` sadrži GODIŠNJE PROSJEKE. Zadnji redak
  (2026.) je tromjesečno očitanje Q1 2026. i NE ulazi u izračune rasta**
  (`hpiGod()`, `nkRast`, `nkProsjekGod`, omjer za kuće-ikone, "kupiš X m²")
  jer bi ti izračuni dijelili dvije različite mjere — tromjesečno očitanje s
  godišnjim prosjekom. To je davalo **10,9 %** umjesto **14,3 %** na tooltipu
  zadnjeg stupca grafa, i kontaminiralo je ZADANI prikaz (`nekOd: 2015,
  nekDo: 2026`), ne rubni slučaj. U kodu: konstanta `HPI_GOD_NEPUNA`
  označava koju godinu (danas 2026) treba isključiti, a `HPI_PUNE` je
  filtrirani niz koji sva aritmetika koristi umjesto `HPI_GOD` izravno. Redak
  se NE briše iz `HPI_GOD` — ostaje kao podatak, samo se ne računa s njim.
  **Prava godišnja vrijednost za 2026. smije se vratiti u niz (postaviti
  `HPI_GOD_NEPUNA = null`) tek kad je DZS objavi** (očekivano početkom
  2027., uz reviziju), ne pri sljedećim tromjesečnim objavama (npr.
  1.10.2026., Q2). **14,3 % ({HPI_RAST}, kartica, ticker, bluf) ostaje
  netaknuto** — postoji samo kao ručno unesena `TRZISTE` vrijednost i
  strukturno je neizvediva iz `HPI_GOD`, jer niz nema tromjesečnu vrijednost
  za Q1 2025 s kojom bi se Q1 2026 mogao usporediti tromjesečje-na-
  tromjesečje.
- Napomena: DZS od Q1 2026. objavljuje i stope promjene broja i vrijednosti
  prodanih objekata. Q1 2026: broj −42,2 %, vrijednost −35,4 % godišnje.
- Provjereno 7.12.2026 (priopćenje CIJ-2026-2-1/2 od 1.10.2026.,
  https://podaci.dzs.hr/2026/hr/121053): II. tromjesečje 2026. godišnji rast
  **12,7 %**, kvartalni **2,7 %**, ukupni indeks (2025. = 100) **111,24**; broj
  prodanih objekata **−33,3 %**, vrijednost **−24,5 %** (godišnje). `TRZISTE.hpi`:
  `val` 12,7, `prev` 14,3. `HPI_GOD` zadnji redak PREPISAN na `[2026, 111.24]`
  (nigdje se ne prikazuje, `HPI_PUNE` ga izuzima). Ručne kartice "Kvartalni rast
  cijena" i "Aktivnost tržišta" ažurirane iz istog priopćenja.
- **DZS je Q2 2026. označio PRIVREMENIM podacima** (promijenjene okolnosti u
  dostavi administrativnog izvora). Na portalu se to prikazuje napomenom uz izvor
  (kartica Nekretnine i kartica Aktivnost tržišta), vezano na konstantu
  `HPI_PRIVREMEN` u index.html. Pri sljedećem priopćenju (8.1.2027., Q3)
  provjeriti jesu li podaci Q2 konačni i je li Q3 označen privremenim; po potrebi
  `HPI_PRIVREMEN` postaviti na `false`. Moguća revizija Q2 brojki.

## Nekretnine — aktivnost tržišta

- **ODLUKA (19.8.2026): tablica `NEK_AKT` (dozvole i kupoprodaje po
  godinama, graf "Aktivnost tržišta") uklonjena je u cijelosti.** Razlog:
  od 8 neovisno provjerenih vrijednosti (7 godina dozvola prema DZS-ovim
  godišnjim priopćenjima GRAD-*-3-2, i 2025. kupoprodaje prema MPGI/EIZ
  "Pregledu tržišta nekretnina RH 2025.") nijedna nije odgovarala izvoru.
  Kupoprodaje su bile **79–87 % previsoke** (36.400 nasuprot stvarnih 20.293
  kupoprodaja stanova; 18.900 nasuprot 10.097 kuća, 2025.), a smjer je bio
  **obrnut** — portal je prikazivao rast dok je tržište kupoprodaja stvarno
  palo 21,7 % u 2025. i 9,7 % u 2024. Dozvole su odstupale do 10,2 % uz tri
  obrnuta smjera promjene (2018., 2023., 2025.) od sedam provjerenih godina.
  Komentar uz konstantu nije nosio nikakvu ogradu (za razliku od `HPI_GOD`/
  `SEKTORI`, koji su imali "FALLBACK") — prikazivao se s punim samopouzdanjem
  kao objavljena brojka.
- **Rekonstrukcija nije moguća.** MPGI-jev prilog po JLS-ovima ima potisnute
  vrijednosti (zbroj po JLS-ovima podcjenjuje ukupni broj kupoprodaja za
  2,7–11,3 %, ovisno o godini) i nije usporediv prije 2018. jer se sustav
  eNekretnine tek punio podacima — broj JLS-ova bez ijednog zabilježenog
  podatka pada s 206 (2012.) na 14 (2018.), pa rast "kupoprodaja kuća" s
  2.112 na 10.217 u tom razdoblju odražava pokrivenost baze, ne stvarno
  tržište.
- Na mjesto uklonjenog grafa dolazi kartica "Aktivnost tržišta" sa stopama
  promjene broja i vrijednosti prodanih stambenih objekata — **iz ISTOG DZS
  priopćenja kao `HPI_RAST`** (CIJ-2026-2-1/1, vidi napomenu iznad: Q1 2026.
  broj −42,2 %, vrijednost −35,4 %). Brojke su hardkodirane i **ažuriraju se
  ZAJEDNO s HPI-jem**, ne zasebno — nema novog ritma objave za pratiti,
  period je vezan na `ZADNJE_HPI`.
- Izvori korišteni za provjeru (nisu stalni izvori portala, samo za ovu
  provjeru): DZS, "Izdane građevinske dozvole u [godini]" (GRAD-*-3-2 serija,
  https://podaci.dzs.hr/hr/podaci/gradevinarstvo/gradevinske-dozvole/); MPGI
  i Ekonomski institut Zagreb, "Pregled tržišta nekretnina Republike
  Hrvatske" (godišnja publikacija, https://www.eizg.hr/publikacije/
  serijske-publikacije/pregled-trzista-nekretnina-republike-hrvatske/4273).

## Nekretnine — cijena po gradu

- **ODLUKA (18.8.2026): portal NE prikazuje cijene po gradu.** Tablica
  `NEK_GRAD` uklonjena je u cijelosti (`4ffd793`). Razlog: brojke nisu imale
  potvrdiv primarni izvor (od 25 gradova samo se Split poklapao s MPGI
  tablicom), a MPGI za Grad Zagreb objavljuje cijene po katastarskim općinama
  pa jedna vrijednost za Zagreb ne postoji. Bez Zagreba tablica nema smisla.
- Na njeno mjesto ide kartica s objašnjenjem i linkom na izvor.
- Izvor na koji portal upućuje: **MPGI** (Ministarstvo prostornoga uređenja),
  podatke izračunava Ekonomski institut Zagreb iz sustava eNekretnine.
  https://mpgi.gov.hr/prosjecne-cijene-stanova-za-primjenu-u-2026/18577
- **URL sadrži godinu i mijenja se svake godine** — provjeriti i ažurirati
  link u `index.html` pri svakoj novoj objavi (početak godine).
- Ako se ikad odluči vratiti prikaz cijena: vrijednosti moraju biti iz MPGI
  tablice, uz obaveznu napomenu da su to administrativne referentne cijene za
  izračun poticaja, ne tržišni prosjek, i da je iz novogradnje izuzet PDV.
  Za Zagreb treba urednička odluka (raspon, jedna općina, ili izostavljanje).

## JLS stope poreza na dohodak (kalkulator plaće)

- Izvor: Ministarstvo financija / Porezna uprava, službena zbirna tablica
  "Porezne stope godišnjeg poreza na dohodak" — svaka JLS donosi vlastitu
  odluku, Porezna uprava ih sažima u jednu tablicu za cijelu državu.
- Pregled: https://porezna-uprava.gov.hr/hr/porezne-stope-godisnjeg-poreza-na-dohodak/4764
- Zadnje korišteno: tablica za 2026. —
  https://porezna-uprava.gov.hr/hr/stope-godisnjeg-poreza-na-dohodak-za-2026-godinu/8166
- Ritam: godišnje. Odluke JLS-ova moraju biti objavljene u Narodnim novinama
  do 15.12. za sljedeću godinu; Porezna uprava objavljuje zbirnu tablicu
  nakon toga, obično u prosincu.
- Konstanta u kodu: `GRADOVI` (index.html, uz `const JLS_GODINA`), 556
  unosa `'Naziv JLS-a': [niža stopa, viša stopa]`. `JLS_GODINA` nosi samo
  godinu za prikaz — GRADOVI se pri godišnjem ažuriranju prepisuje ručno u
  cijelosti, ne izvodi se iz JLS_GODINA.
- `GRAD_ALIAS` (uz GRADOVI) prevodi nazive koje korisnik stvarno upiše u
  službeni ključ tablice (npr. "Pula" → "Pula - Pola"). **Mora se ažurirati
  pri svakom preimenovanju ili spajanju JLS-a** — inače stari alias ostaje
  mrtav, a novi službeni naziv nema alias, pa korisnik koji je prije uspio
  dobiva "grad nije prepoznat" za isto ime.
- Otok, Privlaka, Sveta Nedelja i Novigrad postoje dvaput (dvije JLS s istim
  imenom, različita županija) — tablica nema stupac županije pa su ručno
  razdvojeni prema pojedinačnim odlukama, ključ nosi županiju u zagradi
  (npr. "Otok (Splitsko-dalmatinska)"). Bare ime se NAMJERNO ne pogađa u
  aliasu za te četiri JLS — korisnik mora dobiti signal i sam odabrati
  županiju, jer bi tiho pogađanje jedne od dvije različite stope bilo
  neprovjerljivo. Vidi komentar uz GRAD_ALIAS u kodu.
- Provjereno 19.8.2026: svih 556 unosa uspoređeno red-po-red s xlsx tablicom
  za 2026. (skriptom, ne ručno) — poklapaju se.
- **Oroslavje, riješeno (`1b7d82c`):** službena tablica ima `OROSLAVJE*`,
  jedini naziv sa zvjezdicom bez legende u svih 592 retka; NN 152/2023
  (odluka Grada Oroslavja) navodi nižu stopu 18,0 %, a zbirna tablica i
  dalje 20,0 %, uz spornu proceduru odluke (v. NOTES.md §5). Zadržano 20/30
  i uklonjena zvjezdica iz naziva — portal slijedi zbirnu tablicu Porezne
  uprave kao propisani izvor i ne ispravlja je vlastitim čitanjem NN-a, isti
  princip kao kod HNB revizija. Obrazloženje uz sam unos u `GRADOVI`.

---

## Nagrada Zagrebačke burze (naslovnica)

- Izvor: Zagrebačka burza (zse.hr), objava „DODIJELJENE NAGRADE ZAGREBAČKE BURZE":
  https://zse.hr/hr/dodijeljene-nagrade-zagrebacke-burze-3690/3690
  (popis svih nagrada za 2026.: https://zse.hr/hr/nagrade-zagrebacke-burze-2026/3692)
- Objava na zse.hr: 11. 12. 2026.; svečana dodjela održana 10. 12. 2026. (hotel
  Westin). Objava navodi: Nagradu Akademije Zagrebačke burze za doprinos edukaciji
  o tržištu kapitala dobio je Marko Bogdan za edukativni projekt „O novcu".
- Tekst na naslovnici je službeni naziv nagrade, doslovno: „Nagrada Akademije
  Zagrebačke burze za doprinos edukaciji o tržištu kapitala" (uz nadnaslov
  „Nagrada 2026"). Poveznica vodi na objavu iznad.
- Rezervni izvor, nije korišten: HRT/Hina, 10. 12. 2026.
  https://vijesti.hrt.hr/gospodarstvo/dodijeljene-nagrade-zagrebacke-burze-koncaru-zlatna-dionica-13053724
- Ne mijenja se mjesečno; provjeravati samo ako se adresa objave promijeni.

---

## Postupak ažuriranja

1. Otvori izvor iz ovog filea. Nikad Google, nikad portal.
2. Prepiši brojku i razdoblje.
3. Ažuriraj konstantu u `index.html` I odgovarajući `ZADNJE_*`.
4. Provjeri prikazuje li se ista brojka na više mjesta (ticker, kartica,
   sažetak) — vidi NOTES.md §3 o broju decimala.
5. Zapiši datum provjere u ovaj file.
