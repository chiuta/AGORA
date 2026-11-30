# AGORA — Atlas eurozóny

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · **Slovenčina** · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verzia:** 2.2.3 · **Naposledy aktualizované:** 22. novembra 2026

**Stav:** stabilná · **Offline:** úplne (žiadne sieťové požiadavky; externé odkazy sa otvoria len po kliknutí)

Jazyky rozhrania: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline sprievodca eurozónou v jedinom súbore HTML: dejiny, inštitúcie, 21 členských štátov, Rumunsko a euro, ako aj praktický sprievodca pre cestovateľov. Osobný, informatívny, neoficiálny projekt.

**Aplikácia online:** https://chiuta.github.io/AGORA/

**Novinka vo verzii 2.0.0:** *Porovnávač štátov* — porovnajte 21 štátov eurozóny podľa ukazovateľov samotnej aplikácie (počet obyvateľov, rozloha, vypočítaná hustota zaľudnenia, rok zavedenia eura, roky v eurozóne) alebo podľa vlastných ukazovateľov s vami zadaným zdrojom a dátumom; stĺpcový graf s prekrytím dvoch ukazovateľov, scenáre „čo ak“ (percentuálna zmena → poradie a podiel) a export do CSV. Nepridávajú sa žiadne nové makroekonomické údaje: používajú sa len hodnoty, ktoré už v aplikácii sú alebo ktoré zadal používateľ, a to, čo zadáte, zostáva vo vašom zariadení.

![Snímka obrazovky](screenshot.en.png)

## Údaje a zdroje (čo atlas obsahuje, aký zdroj, aký dátum)

- **Rozsah:** eurozóna s **21 štátmi**, **vrátane Bulharska** (členom od 1. januára 2026, pevný kurz 1 EUR = 1,95583 leva). Bulharsko je už v zozname štátov, na dlaždicovej mape, v tabuľke dejín, v kvíze aj v sekcii o Rumunsku; opätovne overené 27. októbra 2026.
- **Zdroj pre Bulharsko:** tlačová správa ECB z 1. januára 2026 (ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html), prečítaná 27. októbra 2026: euro sa v Bulharsku dostáva do obehu 1. januára 2026, 21. štát, kurz 1,95583 leva za euro (rozhodnutie z júla 2025).
- **Ostatné údaje:** základné počty obyvateľov z Eurostatu (tabuľka `tps00001`, stav k 1. januáru 2025), čiastočne nahradené národnými údajmi 2. novembra 2026 (pozri nižšie; rozdiel pri Francúzsku ~69,1 oproti ~68,6 milióna je rozdiel v referenčnom dátume a rozsahu: INSEE počíta k 1. januáru 2026 a zahŕňa Mayotte); kľúčové fakty z ECB, Európskej komisie a Eurostatu, overené autorom **8. októbra 2026** (pozri „Overené zdroje“). **Opätovne neoverené 27. októbra 2026** (okrem Bulharska): pred rozhodnutiami si ich overte. Rozlohy a sadzby DPH neboli nikdy overené podľa jediného oficiálneho zdroja.
- **Oprava z 27. októbra 2026 (pre Francúzsko nahradená aktualizáciou z 2. novembra):** počet obyvateľov Francúzska bol zmenený z ~68,9 na ~68,6 milióna (Eurostat 68 635 900 a INSEE 68 606 000, oba k 1. januáru 2025). **Portugalsko** (~11,4 milióna) zostáva nezmenené: Eurostat (júl 2025) uvádza ~10,75 milióna, zatiaľ čo INE neskôr údaj revidoval na ~11,4 milióna; zdroje si odporujú, preto zostáva označené „na overenie“. Rozlohy a DPH zostávajú neoverené.
- **Kde sa zobrazuje v aplikácii:** pätička, „Údaje a zdroje“ (8 jazykov).

## Čo to je

AGORA v 59 sekciách (ľavé menu; ☰ na mobile) zhromažďuje vysvetlenia o jednotnej mene: od menových predchodcov a Maastrichtskej zmluvy po ECB, Euroskupinu, ESM, konvergenčné kritériá, Rumunsko a euro, práva cestujúcich v EÚ a praktického sprievodcu. Kľúčové fakty boli opätovne overené **8. októbra 2026** a prieskum ECB o bankovkách **11. októbra 2026** (pozri „Overené zdroje“); zvyšok textu je informatívny a môže sa zmeniť.

## Funkcie

Overené v kóde:
- Dlaždicová mapa štátov (eurozóna, EÚ mimo eurozóny, mikroštáty, jednostranné používanie) s panelom podrobností po kliknutí; filtrovateľný zoznam štátov podľa vlny pristúpenia.
- Vyhľadávanie v menu (bez ohľadu na diakritiku; Enter otvorí profil krajiny) a v slovníku (33 pojmov).
- Kvíz s 28 otázkami v náhodnom poradí (Fisher–Yates), s vysvetleniami; na konci sa zobrazí zoznam „Na zopakovanie“ (nesprávne zodpovedané otázky so správnou odpoveďou a vysvetlením) a tlačidlo „Zopakovať len nesprávne otázky“.
- Lokálne kalkulačky: prevodník lei–euro s ručne zadaným kurzom, vzdušná vzdialenosť medzi hlavnými mestami (haversine), rozpočet cesty, odporúčač destinácií, generátor zoznamu vecí na balenie.
- Cestovateľský denník: uchováva sa len v pamäti stránky; dá sa exportovať/importovať ako súbor JSON (pri importe sa overujú krajiny, dátumy a dĺžka poznámky).
- Prepínač denného/nočného režimu; pri prvom otvorení sa rešpektuje systémová predvoľba svetlej témy.
- Priame odkazy na sekcie (`#state-membre`) a tlačidlá Späť/Dopredu prehliadača; skratka „/“ otvorí vyhľadávanie v menu; tlač (Ctrl+P) vytlačí aktuálnu sekciu bez menu.

## Používateľská príručka

1. Vyberte sekciu z ľavého menu (na mobile stlačte ☰); môžete hľadať podľa názvu alebo krajiny.
2. V „Interaktívnej mape“ stlačte malú dlaždicu pre profil krajiny; „Zavrieť ✕“ ho skryje.
3. V „Profiloch krajín“ filtrujte podľa vlny pristúpenia a stlačte krajinu.
4. V „Ručnom prevodníku“ zadajte kurz dňa sami (napríklad z bnr.ro) a sumu; atlas si kurzy z internetu nesťahuje.
5. V „Kvíze“ odpovedajte na otázky; na konci si prezriete nesprávne otázky a môžete zopakovať len tie; „Začať odznova“ reštartuje celý kvíz.
6. V „Cestovateľskom denníku“ pridávajte návštevy; ak ich chcete zachovať, použite „Export (.json)“ a neskôr „Import (.json)“.

## Súkromie a sieť

- **Úložisko:** nepoužíva `localStorage`, `sessionStorage`, IndexedDB ani cookies. Denník a výsledky kalkulačiek zmiznú po opätovnom načítaní stránky, pokiaľ denník neexportujete.
- **Sieť:** nevykonáva žiadne sieťové požiadavky (žiadne `fetch`, skripty, písma ani externé obrázky). Politika CSP na stránke blokuje externé pripojenia.
- **Externé odkazy** (otvárajú sa len po kliknutí, v novej karte, s `rel=noopener`; odosielanie referrera je vypnuté): webové stránky železničných dopravcov (oebb.at, belgiantrain.be, bdz.bg, hzpp.hr, elron.ee, vr.fi, sncf-connect.com, bahn.de, hellenictrain.gr, irishrail.ie, trenitalia.com, vivi.lv, ltglink.lt, cfl.lu, ns.nl, cp.pt, zssk.sk, potniski.sz.si, renfe.com), interrail.com, thetrainline.com, omio.com, flixbus.com, mae.ro, econsulat.ro, cardeuropean.ro, chiuta.github.io a trom.tf. Zmienky o komerčných službách (železnica, fintech) sú informatívne, nie odporúčania.
- **Oprávnenia:** nežiada žiadne oprávnenie prehliadača.
- Neexistuje účet, telemetria ani analýza návštevnosti.

## Overené zdroje (8. október 2026)

- Bulharsko — člen eurozóny od 1. januára 2026, 21. štát, pevný kurz 1 EUR = 1,95583 BGN: Rada ECOFIN (júl 2025), ECB, Banque de France, Európsky parlament (EPRS).
- Konvergenčné správy z 24. júna 2026 (Európska komisia a ECB): referenčné hodnoty 2,7 % (inflácia) a 5,1 % (dlhodobé úrokové sadzby); Česko a Švédsko spĺňajú tri zo štyroch kritérií; Rumunsko: inflácia 8,4 %, úrokové sadzby 6,7 %, deficit 7,9 % HDP v roku 2025, dlh 59,3 % (projekcia 63,4 % v roku 2027), mimo ERM II.
- Počty obyvateľov: Eurostat, `tps00001`, 1. január 2025 (eurozóna, 21 štátov: 358,7 milióna), okrem DE, EE, ES, FI, FR, LV, MT, NL, LU, nahradených 2. novembra 2026 (BE potvrdil aj Statbel: 11 867 634) oficiálnymi národnými údajmi/údajmi Eurostatu k 1. januáru 2026 (Malta: koniec 2025); pozri „Údaje a zdroje“ v aplikácii.
- Flash Eurobarometer 583 (17. apríl – 4. máj 2026): podpora eura v Rumunsku 65 %, v Maďarsku 80 %.
- ECB, tlačová správa z 23. júla 2026: desať návrhov dizajnu nových bankoviek; tlačová správa z 23. septembra 2026: verejného prieskumu (23. júl – 21. september) sa zúčastnilo 9,96 milióna ľudí, konečné rozhodnutie okolo konca roka 2026 (overené 11. 10. 2026).
- Digitálne euro: hlasovanie výboru ECON Európskeho parlamentu 23. júna 2026 (zatiaľ nie v pléne).
- TAROM: prvý Boeing 737 MAX prevzatý 12. septembra 2026 (letecká tlač).
- Predsedníctvo Euroskupiny: Kyriakos Pierrakakis (zvolený v decembri 2025).

## Obmedzenia a upozornenia

- Informatívny, **neoficiálny** sprievodca bez právnej hodnoty; nepredstavuje finančné, právne ani lekárske poradenstvo a nemá žiadny vzťah k ECB, Európskej komisii ani iným inštitúciám.
- Údaje sa menia (výmenné kurzy, cestovné, cestovné pravidlá, cestovné poriadky). Pri rozhodovaní si overte oficiálne zdroje.
- Rozlohy štátov, sadzby DPH, cestovné poriadky a trvanie dopravy, počet štátov so systémami zálohovania obalov a informácie v praktických sekciách neboli opätovne overené podľa jediného oficiálneho zdroja; považujte ich za orientačné.
- Vzdialenosti sú vzdušnou čiarou, nie cestou.
- Kalkulačka rozpočtu používa všeobecné priemery, nie skutočné ceny.

## Lokálne spustenie / offline

Stiahnite si `index.html` a otvorte ho v prehliadači; funguje bez internetu.

## Nové funkcie (v1.1.0)

- **Vyhľadávanie v celom atlase** (tlačidlo „Hľadať v celom texte“, FFF.search): zhoda bez diakritiky a tolerantná voči malým preklepom („Maastrich“ nájde Maastricht), s priamym skokom na sekciu; preberá text z vyhľadávania v menu. Bez siete.
- **Čítanie sekcie nahlas** (FFF.tts) s výberom hlasu.
- Spoločná súprava (core, label, bundle, tts, search): označenie verzie, záloha .fff.json.
- Nové texty sú vo všetkých jazykoch aplikácie (vrátane hu/de tam, kde existuje systém i18n); strojové preklady nie sú overené rodenými hovoriacimi.
- Testy: `tests/fff-r8.test.mjs` (sieť zablokovaná, axe 0 porušení pri 1280 a 360 px, aj s otvoreným dialógom vyhľadávania).

## História / Zoznam zmien

Úplný zoznam zmien: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 27. 10. 2026 (predchádzajúca: v2.0.1)
- Údaje: počet obyvateľov Francúzska opravený na ~68,6 milióna (Eurostat + INSEE); rozpor pri Portugalsku zdokumentovaný, nezmenený; poznámka „Údaje a zdroje“ aktualizovaná v 8 jazykoch (mimo RO/EN označené ako strojový preklad); nový test `tests/date-surse.test.mjs`.

### 2.0.1 — 27. 10. 2026 (predchádzajúca: v2.0.0)
- Texty: rozšírený popis (meta, sociálna karta, `app.json`), blok „Údaje a zdroje“ v pätičke v 8 jazykoch, Bulharsko opätovne overené podľa tlačovej správy ECB z 1. januára 2026.

### 1.2.5 — 22. 10. 2026
- fff-kit 1.1.4: dotykové plochy a minimálna veľkosť textu; opravené dotykové plochy/text

### 1.2.4 — 22. 10. 2026
- fff-kit 1.1.2: PBKDF2 600 000 iterácií, ochrana proti clickjackingu

### 1.2.3 — 22. 10. 2026
- Prístupnosť: polia krajiny, dátumu a importu v cestovnom denníku majú teraz názvy, ktoré čítačky obrazovky oznamujú (všetkých 8 jazykov).
- Mobil: text, dlaždice a hlavičky tabuliek majú na úzkych obrazovkách aspoň 12 px; tlačidlo verzie má väčšiu dotykovú plochu.

### 1.2.2 — 22. 10. 2026
- Opravený zostatkový rumunský text v ostatných jazykoch: dva nadpisy sekcií (nová séria bankoviek, európsky systém poistenia vkladov) a dva riadky pätičky sú teraz preložené.

### 14. október 2026 (v1.1.0)
- Nové: lokálne vyhľadávanie v celom atlase, čítanie sekcie nahlas, spoločná súprava, testy.

### 1.0.0 — 12. október 2026
- Verzia a dátum poslednej aktualizácie sa zobrazujú v aplikácii (pätička).

### 11. 10. 2026 (tretia aktualizácia) — 11. október 2026
- Kvíz: výsledok uvádza nesprávne zodpovedané otázky („Na zopakovanie“) so správnou odpoveďou a vysvetlením a umožňuje zopakovať len tie (všetko zostáva v pamäti stránky).

### 11. 10. 2026 (druhá aktualizácia) — 11. október 2026
- Priame odkazy na sekcie cez `#id`, so správnym fungovaním Späť/Dopredu a aktualizovaným názvom stránky (bez lokálneho úložiska).
- Pri prvom otvorení sa rešpektuje svetlá téma systému; štýl tlače pre aktuálnu sekciu; skratka „/“ pre vyhľadávanie v menu.

### 11. 10. 2026 — 11. október 2026
- Prístupnosť: nadpis h1 (AGORA), sémantická hlavička pre mobilný panel; kontrola axe bez porušení.
- Aktualizácia: prieskum ECB o nových bankovkách sa skončil (21. september 2026, 9,96 milióna účastníkov; konečné rozhodnutie okolo konca roka 2026; v obehu od 2030-tych rokov).

## Licencia

Licencia zatiaľ nebola určená.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Zhrnutie

AGORA je atlas eurozóny v rumunčine, v jedinom súbore a offline (21 členov od vstupu Bulharska 1. januára 2026): dejiny, inštitúcie, profily krajín, Rumunsko a euro a sprievodca pre cestovateľov, s dlaždicovou mapou, kvízom, slovníkom a malými lokálnymi kalkulačkami. Bez úložiska, bez sieťových požiadaviek, bez oprávnení; cestovateľský denník žije v pamäti a dá sa exportovať/importovať ako JSON. Kľúčové fakty boli 8. októbra 2026 opätovne overené podľa zdrojov ECB, Európskej komisie a Eurostatu; ostatný obsah je informatívny. Licencia zatiaľ nebola určená.
