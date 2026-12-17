# AGORA — Atlas europodručja

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · **Hrvatski** · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzija:** 2.2.3 · **Zadnje ažuriranje:** 22. studenoga 2026.

**Status:** stabilna · **Izvan mreže:** potpuno (bez mrežnih zahtjeva; vanjske veze otvaraju se samo klikom)

Jezici sučelja: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Vodič za rad izvan mreže, u jednoj HTML datoteci, o europodručju: povijest, institucije, 21 država članica, Rumunjska i euro, te praktični vodič za putnike. Osobni, informativni, neslužbeni projekt.

**Aplikacija na mreži:** https://chiuta.github.io/AGORA/

**Novo u verziji 2.0.0:** *Usporedba država* — usporedite 21 državu europodručja prema pokazateljima same aplikacije (stanovništvo, površina, izračunana gustoća naseljenosti, godina uvođenja eura, godine u europodručju) ili prema vlastitim pokazateljima uz izvor i datum koje unesete; dvostruki stupčasti grafikon s preklapanjem dvaju pokazatelja, scenariji „što ako” (postotna promjena → rang i udio) i izvoz u CSV. Ne dodaju se novi makroekonomski podaci: koriste se samo vrijednosti koje su već u aplikaciji ili ih je unio korisnik, a ono što unesete ostaje na vašem uređaju.

![Snimka zaslona](screenshot.en.png)

## Podaci i izvori (što atlas sadrži, koji izvor, koji datum)

- **Opseg:** europodručje s **21 državom**, **uključujući Bugarsku** (članica od 1. siječnja 2026., fiksni tečaj 1 EUR = 1,95583 leva). Bugarska je već prisutna u popisu država, na pločastoj karti, u tablici povijesti, u kvizu i u odjeljku o Rumunjskoj; ponovno provjereno 27. listopada 2026.
- **Izvor za Bugarsku:** priopćenje za medije ESB-a od 1. siječnja 2026. (ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html), pročitano 27. listopada 2026.: euro ulazi u optjecaj u Bugarskoj 1. siječnja 2026., 21. država, tečaj 1,95583 leva za euro (odluka iz srpnja 2025.).
- **Ostali podaci:** osnovni podaci o stanovništvu iz Eurostata (tablica `tps00001`, stanje na dan 1. siječnja 2025.), djelomično zamijenjeni nacionalnim podacima 2. studenoga 2026. (vidi dolje; razlika za Francusku ~69,1 naspram ~68,6 milijuna posljedica je razlike u referentnom datumu i obuhvatu: INSEE broji stanje na dan 1. siječnja 2026. i uključuje Mayotte); ključne činjenice iz ESB-a, Europske komisije i Eurostata, koje je autor provjerio **8. listopada 2026.** (vidi „Provjereni izvori”). **Nisu ponovno provjereni 27. listopada 2026.** (osim Bugarske): provjerite prije donošenja odluka. Površine i stope PDV-a nikada nisu provjereni prema jedinstvenom službenom izvoru.
- **Ispravak od 27. listopada 2026. (za Francusku zamijenjen ažuriranjem od 2. studenoga):** broj stanovnika Francuske promijenjen je s ~68,9 na ~68,6 milijuna (Eurostat 68.635.900 i INSEE 68.606.000, oboje na dan 1. siječnja 2025.). **Portugal** (~11,4 milijuna) ostaje nepromijenjen: Eurostat (srpanj 2025.) navodi ~10,75 milijuna, dok je INE kasnije revidirao podatak na ~11,4 milijuna; izvori se razilaze, pa ostaje označeno „za provjeru”. Površine i PDV ostaju neprovjereni.
- **Gdje se prikazuje u aplikaciji:** podnožje, „Podaci i izvori” (8 jezika).

## Što je to

AGORA u 59 odjeljaka (izbornik s lijeve strane; ☰ na mobitelu) okuplja objašnjenja o jedinstvenoj valuti: od monetarnih preteča i Ugovora iz Maastrichta do ESB-a, Euroskupine, ESM-a, kriterija konvergencije, Rumunjske i eura, prava putnika u EU-u i praktičnog vodiča. Ključne činjenice ponovno su provjerene **8. listopada 2026.**, a anketa ESB-a o novčanicama **11. listopada 2026.** (vidi „Provjereni izvori”); ostatak teksta je informativan i može se promijeniti.

## Značajke

Provjereno u kodu:
- Pločasta karta država (europodručje, EU izvan područja, mikrodržave, jednostrana uporaba) s pločom s pojedinostima na klik; popis država s filtrom prema valu pristupanja.
- Pretraživanje u izborniku (bez razlikovanja dijakritika; Enter otvara profil zemlje) i u pojmovniku (33 pojma).
- Kviz od 28 pitanja, nasumičnim redoslijedom (Fisher–Yates), s objašnjenjima; na kraju se pojavljuje popis „Za ponavljanje” (pogrešno odgovorena pitanja, s točnim odgovorom i objašnjenjem) i gumb „Ponovi samo pogrešna pitanja”.
- Lokalni kalkulatori: pretvarač leja–euro s ručno unesenim tečajem, zračna udaljenost između glavnih gradova (haversine), proračun putovanja, preporučitelj odredišta, generator popisa za pakiranje.
- Dnevnik putovanja: čuva se samo u memoriji stranice; može se izvesti/uvesti kao JSON datoteka (pri uvozu se provjeravaju zemlje, datumi i duljina bilješke).
- Prekidač dnevnog/noćnog načina; pri prvom otvaranju poštuje se sustavna postavka svijetle teme.
- Izravne veze na odjeljke (`#state-membre`) i gumbi Natrag/Naprijed preglednika; prečac „/” otvara pretraživanje izbornika; ispis (Ctrl+P) ispisuje trenutni odjeljak, bez izbornika.

## Korisnički vodič

1. Odaberite odjeljak iz izbornika s lijeve strane (na mobitelu pritisnite ☰); možete pretraživati po naslovu ili po zemlji.
2. U „Interaktivnoj karti” pritisnite malu pločicu za profil zemlje; „Zatvori ✕” ga skriva.
3. U „Profilima zemalja” filtrirajte prema valu pristupanja i pritisnite zemlju.
4. U „Ručnom pretvaraču” sami unesite dnevni tečaj (na primjer s bnr.ro) i iznos; atlas ne preuzima tečajeve s interneta.
5. U „Kvizu” odgovarajte na pitanja; na kraju pregledavate pogrešna pitanja i možete ponoviti samo njih; „Počni ispočetka” ponovno pokreće cijeli kviz.
6. U „Dnevniku putovanja” dodajte posjete; da biste ih sačuvali, koristite „Izvoz (.json)” i, kasnije, „Uvoz (.json)”.

## Privatnost i mreža

- **Pohrana:** ne koristi `localStorage`, `sessionStorage`, IndexedDB ni kolačiće. Dnevnik i rezultati kalkulatora nestaju pri ponovnom učitavanju stranice, osim ako izvezete dnevnik.
- **Mreža:** ne šalje nikakve mrežne zahtjeve (bez `fetch`, skripti, fontova ili vanjskih slika). Politika CSP na stranici blokira vanjske veze.
- **Vanjske veze** (otvaraju se samo na klik, u novoj kartici, s `rel=noopener`; slanje referera je onemogućeno): web-mjesta željezničkih operatera (oebb.at, belgiantrain.be, bdz.bg, hzpp.hr, elron.ee, vr.fi, sncf-connect.com, bahn.de, hellenictrain.gr, irishrail.ie, trenitalia.com, vivi.lv, ltglink.lt, cfl.lu, ns.nl, cp.pt, zssk.sk, potniski.sz.si, renfe.com), interrail.com, thetrainline.com, omio.com, flixbus.com, mae.ro, econsulat.ro, cardeuropean.ro, chiuta.github.io i trom.tf. Spominjanje komercijalnih usluga (željeznica, fintech) je informativno, a ne preporuka.
- **Dopuštenja:** ne traži nikakvo dopuštenje preglednika.
- Nema računa, telemetrije ni analize prometa.

## Provjereni izvori (8. listopada 2026.)

- Bugarska — članica europodručja od 1. siječnja 2026., 21. država, fiksni tečaj 1 EUR = 1,95583 BGN: Vijeće ECOFIN (srpanj 2025.), ESB, Banque de France, Europski parlament (EPRS).
- Izvješća o konvergenciji od 24. lipnja 2026. (Europska komisija i ESB): referentne vrijednosti 2,7 % (inflacija) i 5,1 % (dugoročne kamatne stope); Češka i Švedska ispunjavaju tri od četiri kriterija; Rumunjska: inflacija 8,4 %, kamatne stope 6,7 %, deficit 7,9 % BDP-a u 2025., dug 59,3 % (projekcija 63,4 % u 2027.), izvan ERM-a II.
- Stanovništvo: Eurostat, `tps00001`, 1. siječnja 2025. (europodručje, 21 država: 358,7 milijuna), osim DE, EE, ES, FI, FR, LV, MT, NL, LU, zamijenjenih 2. studenoga 2026. (BE je potvrdio i Statbel: 11.867.634) službenim nacionalnim podacima/podacima Eurostata za 1. siječnja 2026. (Malta: kraj 2025.); vidi „Podaci i izvori” u aplikaciji.
- Flash Eurobarometer 583 (17. travnja – 4. svibnja 2026.): potpora euru u Rumunjskoj 65 %, u Mađarskoj 80 %.
- ESB, priopćenje od 23. srpnja 2026.: deset prijedloga dizajna novih novčanica; priopćenje od 23. rujna 2026.: javna anketa (23. srpnja – 21. rujna) imala je 9,96 milijuna sudionika, konačna odluka oko kraja 2026. (provjereno 11. 10. 2026.).
- Digitalni euro: glasanje Odbora ECON Europskog parlamenta 23. lipnja 2026. (još nije u plenumu).
- TAROM: prvi Boeing 737 MAX preuzet 12. rujna 2026. (zrakoplovni tisak).
- Predsjedanje Euroskupinom: Kyriakos Pierrakakis (izabran u prosincu 2025.).

## Ograničenja i upozorenja

- Informativan, **neslužbeni** vodič, bez pravne vrijednosti; ne predstavlja financijski, pravni niti medicinski savjet i nema nikakve veze s ESB-om, Europskom komisijom ili drugim institucijama.
- Podaci se mijenjaju (tečajevi, cijene karata, pravila putovanja, vozni redovi). Za odluke provjerite službene izvore.
- Površine država, stope PDV-a, vozni redovi i trajanja prijevoza, broj država sa sustavima povratne ambalaže i informacije u praktičnim odjeljcima nisu ponovno provjereni prema jedinstvenom službenom izvoru; smatrajte ih okvirnima.
- Udaljenosti su zračnom linijom, a ne cestom.
- Kalkulator proračuna koristi opće prosjeke, a ne stvarne cijene.

## Lokalno pokretanje / izvan mreže

Preuzmite `index.html` i otvorite ga u pregledniku; radi bez interneta.

## Nove značajke (v1.1.0)

- **Pretraživanje cijelog atlasa** (gumb „Pretraži cijeli tekst”, FFF.search): podudaranje bez dijakritika i tolerantno na male pogreške u pisanju („Maastrich” pronalazi Maastricht), s izravnim skokom na odjeljak; preuzima tekst iz pretraživanja izbornika. Bez mreže.
- **Čitanje odjeljka naglas** (FFF.tts), s izborom glasa.
- Zajednički komplet (core, label, bundle, tts, search): oznaka verzije, sigurnosna kopija .fff.json.
- Novi tekstovi su na svim jezicima aplikacije (uključujući hu/de gdje postoji i18n sustav); strojni prijevodi nisu provjereni od izvornih govornika.
- Testovi: `tests/fff-r8.test.mjs` (mreža blokirana, axe 0 prekršaja pri 1280 i 360 px, uključujući i s otvorenim dijalogom pretraživanja).

## Povijest / Dnevnik promjena

Potpuni dnevnik promjena: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 27. 10. 2026. (prethodna: v2.0.1)
- Podaci: broj stanovnika Francuske ispravljen na ~68,6 milijuna (Eurostat + INSEE); proturječje za Portugal dokumentirano, nije promijenjeno; bilješka „Podaci i izvori” ažurirana na 8 jezika (osim RO/EN označeno kao strojni prijevod); novi test `tests/date-surse.test.mjs`.

### 2.0.1 — 27. 10. 2026. (prethodna: v2.0.0)
- Tekstovi: prošireni opis (meta, društvena kartica, `app.json`), blok „Podaci i izvori” u podnožju na 8 jezika, Bugarska ponovno provjerena prema priopćenju ESB-a od 1. siječnja 2026.

### 1.2.5 — 22. 10. 2026.
- fff-kit 1.1.4: dodirne površine i najmanja veličina teksta; ispravljene dodirne površine/tekst

### 1.2.4 — 22. 10. 2026.
- fff-kit 1.1.2: PBKDF2 600.000 iteracija, zaštita od clickjackinga

### 1.2.3 — 22. 10. 2026.
- Pristupačnost: polja zemlje, datuma i uvoza u dnevniku putovanja sada imaju nazive koje čitači zaslona najavljuju (svih 8 jezika).
- Mobilni: tekst, pločice i zaglavlja tablica imaju najmanje 12 px na uskim zaslonima; gumb verzije ima veću dodirnu površinu.

### 1.2.2 — 22. 10. 2026.
- Ispravljen zaostali rumunjski tekst u ostalim jezicima: dva naslova odjeljaka (nova serija novčanica, europski sustav osiguranja depozita) i dva retka podnožja sada su prevedena.

### 14. listopada 2026. (v1.1.0)
- Novo: lokalno pretraživanje cijelog atlasa, čitanje odjeljka naglas, zajednički komplet, testovi.

### 1.0.0 — 12. listopada 2026.
- Verzija i datum zadnjeg ažuriranja prikazuju se u aplikaciji (podnožje).

### 11. 10. 2026. (treće ažuriranje) — 11. listopada 2026.
- Kviz: rezultat navodi pogrešno odgovorena pitanja („Za ponavljanje”) s točnim odgovorom i objašnjenjem te omogućuje ponavljanje samo njih (sve ostaje u memoriji stranice).

### 11. 10. 2026. (drugo ažuriranje) — 11. listopada 2026.
- Izravne veze na odjeljke putem `#id`, uz ispravno Natrag/Naprijed i ažuriran naslov stranice (bez lokalne pohrane).
- Pri prvom otvaranju poštuje se svijetla tema sustava; stil ispisa za trenutni odjeljak; prečac „/” za pretraživanje izbornika.

### 11. 10. 2026. — 11. listopada 2026.
- Pristupačnost: naslov h1 (AGORA), semantičko zaglavlje za mobilnu traku; axe provjera bez prekršaja.
- Ažuriranje: anketa ESB-a o novim novčanicama je završena (21. rujna 2026., 9,96 milijuna sudionika; konačna odluka oko kraja 2026.; u optjecaju od 2030-ih).

## Licencija

Licencija još nije određena.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Sažetak

AGORA je atlas europodručja na rumunjskom jeziku, u jednoj datoteci i izvan mreže (21 članica otkako se Bugarska pridružila 1. siječnja 2026.): povijest, institucije, profili zemalja, Rumunjska i euro te vodič za putnike, s pločastom kartom, kvizom, pojmovnikom i malim lokalnim kalkulatorima. Bez pohrane, bez mrežnih zahtjeva, bez dopuštenja; dnevnik putovanja živi u memoriji i može se izvesti/uvesti kao JSON. Ključne činjenice ponovno su provjerene 8. listopada 2026. prema izvorima ESB-a, Europske komisije i Eurostata; ostali sadržaj je informativan. Licencija još nije određena.
