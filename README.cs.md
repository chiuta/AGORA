# AGORA — Atlas eurozóny

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · **Čeština** · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Verze:** 2.2.3 · **Naposledy aktualizováno:** 22. 11. 2026

**Stav:** stabilní · **Offline:** úplně (žádné síťové požadavky; externí odkazy se otevřou až po kliknutí)

Jazyky rozhraní: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Offline průvodce eurozónou v jediném souboru HTML: dějiny, instituce, 21 členských států, Rumunsko a euro, a navíc praktický průvodce pro cestovatele. Osobní, informativní, neoficiální projekt.

**Živá aplikace:** https://chiuta.github.io/AGORA/

**Novinka ve verzi 2.0.0:** *Srovnávač států* — porovnejte 21 států eurozóny podle vlastních ukazatelů aplikace (počet obyvatel, rozloha, vypočtená hustota zalidnění, rok přijetí eura, počet let v eurozóně) nebo podle vlastních ukazatelů se zdrojem a datem, které zadáte; překrývaný sloupcový graf dvou ukazatelů, scénáře „co kdyby“ (procentní změna → pořadí a podíl) a export do CSV. Nepřidávají se žádná nová makroekonomická data: používají se pouze hodnoty, které už v aplikaci jsou nebo které zadá uživatel, a to, co zadáte, zůstává ve vašem zařízení.

![Screenshot](screenshot.en.png)

## Data a zdroje (co atlas obsahuje, z jakého zdroje, k jakému datu)

- **Rozsah:** eurozóna s **21 státy**, **včetně Bulharska** (členem od 1. ledna 2026, pevný kurz 1 EUR = 1,95583 leva). Bulharsko už je v seznamu států, v dlaždicové mapě, v tabulce dějin, v kvízu i v sekci o Rumunsku; znovu ověřeno 27. října 2026.
- **Zdroj k Bulharsku:** tisková zpráva ECB z 1. ledna 2026 (ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html), přečtená 27. října 2026: euro vstupuje do oběhu v Bulharsku dne 1. ledna 2026, 21. stát, kurz 1,95583 leva za euro (rozhodnutí z července 2025).
- **Další data:** základní počty obyvatel z Eurostatu (tabulka `tps00001`, stav k 1. lednu 2025), částečně nahrazené národními údaji dne 2. listopadu 2026 (viz níže; rozdíl u Francie ~69,1 vs ~68,6 milionu je rozdíl v referenčním datu a rozsahu: INSEE počítá k 1. lednu 2026 a zahrnuje Mayotte); klíčové údaje z ECB, Evropské komise a Eurostatu, ověřené autorem **8. října 2026** (viz „Ověřené zdroje“). **Znovu neověřeno 27. října 2026** (kromě Bulharska): před rozhodnutím je třeba ověřit. Rozlohy a sazby DPH nebyly nikdy ověřeny podle jediného oficiálního zdroje.
- **Oprava z 27. října 2026 (pro Francii nahrazena aktualizací z 2. listopadu):** počet obyvatel Francie byl změněn z ~68,9 na ~68,6 milionu (Eurostat 68 635 900 a INSEE 68 606 000, obojí k 1. lednu 2025). **Portugalsko** (~11,4 milionu) zůstává beze změny: Eurostat (červenec 2025) uvádí ~10,75 milionu, zatímco INE později údaj upravil na ~11,4 milionu; zdroje si odporují, proto zůstává označeno „k ověření“. Rozlohy a DPH zůstávají neověřené.
- **Kde se zobrazuje v aplikaci:** zápatí, „Data a zdroje“ (8 jazyků).

## Co to je

AGORA shromažďuje v 59 sekcích (levé menu; ☰ v mobilu) vysvětlení k jednotné měně: od měnových předchůdců a Maastrichtské smlouvy přes ECB, Euroskupinu, ESM, konvergenční kritéria, Rumunsko a euro až po práva cestujících v EU a praktického průvodce. Klíčové údaje byly znovu ověřeny **8. října 2026** a průzkum ECB o bankovkách **11. října 2026** (viz „Ověřené zdroje“); zbytek textu je informativní a může se měnit.

## Funkce

Ověřeno v kódu:
- Dlaždicová mapa států (eurozóna, EU mimo eurozónu, mikrostáty, jednostranné používání) s detailním panelem po kliknutí; filtrovatelný seznam států podle vlny přistoupení.
- Vyhledávání v menu (nezávislé na diakritice; Enter otevře profil země) a ve slovníčku (33 pojmů).
- Kvíz s 28 otázkami v náhodném pořadí (Fisher–Yates), s vysvětlením; na konci se zobrazí seznam „K zopakování“ (špatně zodpovězené otázky se správnou odpovědí a vysvětlením) a tlačítko „Zopakovat pouze špatně zodpovězené otázky“.
- Místní kalkulačky: převodník lei–euro s ručně zadaným kurzem, vzdušná vzdálenost mezi hlavními městy (haversine), cestovní rozpočet, doporučovač destinací, generátor seznamu věcí na cestu.
- Cestovní deník: uchovává se pouze v paměti stránky; lze jej exportovat/importovat jako soubor JSON (při importu se ověřují země, data a délka poznámky).
- Přepínač denního/nočního režimu; při prvním otevření se respektuje systémové nastavení světlého motivu.
- Přímé odkazy na sekce (`#state-membre`) a tlačítka Zpět/Vpřed v prohlížeči; zkratka „/“ otevře vyhledávání v menu; tisk (Ctrl+P) vytiskne aktuální sekci bez menu.

## Uživatelská příručka

1. Vyberte sekci v levém menu (v mobilu stiskněte ☰); hledat lze podle názvu nebo podle země.
2. V „Interaktivní mapě“ stiskněte malou dlaždici pro profil země; „Zavřít ✕“ jej skryje.
3. V „Profilech zemí“ filtrujte podle vlny přistoupení a stiskněte zemi.
4. V „Ručním převodníku“ zadejte sami kurz dne (například z bnr.ro) a částku; atlas si kurzy z internetu nestahuje.
5. V „Kvízu“ odpovídejte na otázky; na konci si projdete špatné otázky a můžete zopakovat jen je; „Začít znovu“ spustí celý kvíz od začátku.
6. V „Cestovním deníku“ přidávejte návštěvy; chcete-li je uchovat, použijte „Export (.json)“ a později „Import (.json)“.

## Soukromí a síť

- **Úložiště:** nepoužívá `localStorage`, `sessionStorage`, IndexedDB ani cookies. Deník a výsledky kalkulaček po opětovném načtení stránky zmizí, pokud deník neexportujete.
- **Síť:** neprovádí žádné síťové požadavky (žádné `fetch`, skripty, písma ani externí obrázky). Politika CSP na stránce blokuje externí připojení.
- **Externí odkazy** (otevírají se jen po kliknutí, v nové záložce, s `rel=noopener`; odesílání refereru je vypnuto): weby železničních dopravců (oebb.at, belgiantrain.be, bdz.bg, hzpp.hr, elron.ee, vr.fi, sncf-connect.com, bahn.de, hellenictrain.gr, irishrail.ie, trenitalia.com, vivi.lv, ltglink.lt, cfl.lu, ns.nl, cp.pt, zssk.sk, potniski.sz.si, renfe.com), interrail.com, thetrainline.com, omio.com, flixbus.com, mae.ro, econsulat.ro, cardeuropean.ro, chiuta.github.io a trom.tf. Zmínky o komerčních službách (železnice, fintech) jsou informativní, nikoli doporučení.
- **Oprávnění:** nevyžaduje žádné oprávnění prohlížeče.
- Neexistuje účet, telemetrie ani analýza provozu.

## Ověřené zdroje (8. října 2026)

- Bulharsko — členem eurozóny od 1. ledna 2026, 21. stát, pevný kurz 1 EUR = 1,95583 BGN: Rada ECOFIN (červenec 2025), ECB, Banque de France, Evropský parlament (EPRS).
- Konvergenční zprávy z 24. června 2026 (Evropská komise a ECB): referenční hodnoty 2,7 % (inflace) a 5,1 % (dlouhodobé úrokové sazby); Česko a Švédsko splňují tři ze čtyř kritérií; Rumunsko: inflace 8,4 %, úrokové sazby 6,7 %, deficit 7,9 % HDP v roce 2025, dluh 59,3 % (projekce 63,4 % v roce 2027), mimo ERM II.
- Počty obyvatel: Eurostat, `tps00001`, 1. ledna 2025 (eurozóna, 21 států: 358,7 milionu), kromě DE, EE, ES, FI, FR, LV, MT, NL, LU, nahrazených dne 2. listopadu 2026 (BE rovněž potvrzeno Statbelem: 11 867 634) oficiálními národními údaji/údaji Eurostatu k 1. lednu 2026 (Malta: konec roku 2025); viz „Data a zdroje“ v aplikaci.
- Flash Eurobarometr 583 (17. dubna – 4. května 2026): podpora eura v Rumunsku 65 %, v Maďarsku 80 %.
- ECB, tisková zpráva z 23. července 2026: deset návrhů designu nových bankovek; tisková zpráva z 23. září 2026: veřejného průzkumu (23. července – 21. září) se zúčastnilo 9,96 milionu účastníků, konečné rozhodnutí kolem konce roku 2026 (ověřeno 11. 10. 2026).
- Digitální euro: hlasování hospodářského a měnového výboru (ECON) Evropského parlamentu dne 23. června 2026 (zatím ne v plénu).
- TAROM: první Boeing 737 MAX převzat 12. září 2026 (letecký tisk).
- Předsednictví Euroskupiny: Kyriakos Pierrakakis (zvolen v prosinci 2025).

## Omezení a upozornění

- Informativní, **neoficiální** průvodce bez právní závaznosti; nepředstavuje finanční, právní ani lékařské poradenství a nemá žádnou souvislost s ECB, Evropskou komisí ani jinými institucemi.
- Údaje se mění (směnné kurzy, jízdné, cestovní pravidla, jízdní řády). Pro rozhodování ověřte oficiální zdroje.
- Rozlohy států, sazby DPH, jízdní řády a doby přepravy, počet států se zálohovými systémy na obaly a informace v praktických sekcích nebyly znovu ověřeny podle jediného oficiálního zdroje; berte je jako orientační.
- Vzdálenosti jsou vzdušnou čarou, nikoli po silnici.
- Kalkulačka rozpočtu používá obecné průměry, nikoli skutečné ceny.

## Spuštění lokálně / offline

Stáhněte `index.html` a otevřete jej v prohlížeči; funguje bez internetu.

## Nové funkce (v1.1.0)

- **Vyhledávání v celém atlasu** (tlačítko „Hledat v plném textu“, FFF.search): shoda bez diakritiky a tolerantní k drobným překlepům („Maastrich“ najde Maastricht), s přímým skokem do sekce; přebírá text z vyhledávání v menu. Bez sítě.
- **Čtení sekce nahlas** (FFF.tts) s výběrem hlasu.
- Společná sada (core, label, bundle, tts, search): štítek verze, záloha .fff.json.
- Nové texty jsou ve všech jazycích aplikace (včetně hu/de tam, kde existuje systém i18n); strojové překlady nejsou ověřeny rodilými mluvčími.
- Testy: `tests/fff-r8.test.mjs` (síť zablokována, axe 0 porušení při 1280 a 360 px, i s otevřeným dialogem vyhledávání).

## Historie / Seznam změn

Úplný seznam změn: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (předchozí: v2.0.1)
- Data: počet obyvatel Francie opraven na ~68,6 milionu (Eurostat + INSEE); rozpor u Portugalska zdokumentován, nezměněn; poznámka „Data a zdroje“ aktualizována v 8 jazycích (jiné než RO/EN označeny jako strojový překlad); nový test `tests/date-surse.test.mjs`.

### 2.0.1 — 2026-10-27 (předchozí: v2.0.0)
- Texty: rozšířený popis (meta, sociální karta, `app.json`), blok „Data a zdroje“ v zápatí v 8 jazycích, Bulharsko znovu ověřeno podle tiskové zprávy ECB z 1. ledna 2026.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: dotykové plochy a minimální velikost textu; opraveny dotykové plochy/text

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterací, ochrana proti clickjackingu

### 1.2.3 — 2026-10-22
- Přístupnost: pole země, data a importu v cestovním deníku mají nyní názvy oznamované čtečkami obrazovky (všech 8 jazyků).
- Mobil: text, dlaždice a záhlaví tabulek mají na úzkých obrazovkách alespoň 12 px; tlačítko verze má větší dotykovou plochu.

### 1.2.2 — 2026-10-22
- Opraven zbytkový rumunský text v ostatních jazycích: dva nadpisy sekcí (nová série bankovek, evropský systém pojištění vkladů) a dva řádky zápatí jsou nyní přeloženy.

### 14. října 2026 (v1.1.0)
- Nově: místní vyhledávání v celém atlasu, čtení sekce nahlas, společná sada, testy.

### 1.0.0 — 12. října 2026
- Verze a datum poslední aktualizace se zobrazují v aplikaci (zápatí).

### 11. 10. 2026 (třetí aktualizace) — 11. října 2026
- Kvíz: výsledek uvádí špatně zodpovězené otázky („K zopakování“) se správnou odpovědí a vysvětlením a umožňuje zopakovat jen je (vše zůstává v paměti stránky).

### 11. 10. 2026 (druhá aktualizace) — 11. října 2026
- Přímé odkazy na sekce přes `#id`, s funkčním Zpět/Vpřed a aktualizovaným názvem stránky (bez místního úložiště).
- Respektuje se světlé téma systému při prvním otevření; tiskový styl pro aktuální sekci; zkratka „/“ pro vyhledávání v menu.

### 11. 10. 2026 — 11. října 2026
- Přístupnost: nadpis h1 (AGORA), sémantická hlavička pro mobilní lištu; kontrola axe bez porušení.
- Aktualizace: průzkum ECB o nových bankovkách skončil (21. září 2026, 9,96 milionu účastníků; konečné rozhodnutí kolem konce roku 2026; oběh od 30. let).

## Licence

Licence zatím nebyla stanovena.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Souhrn

AGORA je rumunsky psaný offline atlas eurozóny v jediném souboru (21 členů od vstupu Bulharska 1. ledna 2026): dějiny, instituce, profily zemí, Rumunsko a euro a průvodce pro cestovatele, s dlaždicovou mapou, kvízem, slovníčkem a malými místními kalkulačkami. Žádné úložiště, žádné síťové požadavky, žádná oprávnění; cestovní deník žije v paměti a lze jej exportovat/importovat jako JSON. Klíčové údaje byly znovu ověřeny 8. října 2026 podle zdrojů ECB, Evropské komise a Eurostatu; ostatní obsah je informativní. Licence zatím nestanovena.
