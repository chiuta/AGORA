# AGORA — Atlasi i zonës euro

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · **Shqip** · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versioni:** 2.2.3 · **Përditësuar së fundi:** 22.11.2026

**Statusi:** i qëndrueshëm · **Offline:** i plotë (pa kërkesa rrjeti; lidhjet e jashtme hapen vetëm me klikim)

Gjuhët e ndërfaqes: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Një udhëzues offline, në një skedar të vetëm HTML, për zonën euro: histori, institucione, 21 shtetet anëtare, Rumania dhe euroja, plus një udhëzues praktik për udhëtarët. Një projekt personal, informues, jozyrtar.

**Aplikacioni në internet:** https://chiuta.github.io/AGORA/

**E reja në 2.0.0:** *Krahasuesi i shteteve* — krahasoni 21 shtetet e zonës euro me treguesit e vetë aplikacionit (popullsia, sipërfaqja, dendësia e llogaritur, viti i miratimit të euros, vitet në zonën euro) ose me treguesit tuaj, me burimin dhe datën që futni; grafik me shtylla me dy tregues të mbivendosur, skenarë „po sikur” (ndryshim në përqindje → renditja dhe pjesa) dhe eksportim në CSV. Nuk shtohen të dhëna të reja makroekonomike: përdoren vetëm vlerat që janë tashmë në aplikacion ose që i fut përdoruesi, dhe ajo që futni mbetet në pajisjen tuaj.

![Screenshot](screenshot.en.png)

## Të dhënat dhe burimet (çfarë përmban atlasi, nga cili burim, me cilën datë)

- **Fusha:** zona euro me **21 shtete**, **përfshirë Bullgarinë** (anëtare nga 1 janari 2026, kursi i fiksuar 1 EUR = 1,95583 leva). Bullgaria është tashmë në listën e shteteve, në hartën me pllaka, në tabelën e historisë, në kuiz dhe në seksionin për Rumaninë; u rikontrollua më 27 tetor 2026.
- **Burimi për Bullgarinë:** komunikata për shtyp e BQE-së e 1 janarit 2026 (ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html), e lexuar më 27 tetor 2026: euroja hyn në qarkullim në Bullgari më 1 janar 2026, shteti i 21-të, kursi 1,95583 leva për euro (vendimi i korrikut 2025).
- **Të dhëna të tjera:** popullsitë bazë nga Eurostat (tabela `tps00001`, gjendja më 1 janar 2025), pjesërisht të zëvendësuara me shifra kombëtare më 2 nëntor 2026 (shih më poshtë; diferenca për Francën ~69,1 kundrejt ~68,6 milionë është një diferencë e datës së referencës dhe e fushës: INSEE numëron më 1 janar 2026 dhe përfshin Mayotte-n); faktet kryesore nga BQE, Komisioni Evropian dhe Eurostat, të kontrolluara nga autori më **8 tetor 2026** (shih „Burimet e verifikuara”). **Nuk u rikontrolluan më 27 tetor 2026** (përveç Bullgarisë): duhen verifikuar para vendimeve. Sipërfaqet dhe normat e TVSH-së nuk janë kontrolluar kurrë kundrejt një burimi të vetëm zyrtar.
- **Korrigjim më 27 tetor 2026 (i zëvendësuar për Francën nga përditësimi i 2 nëntorit):** popullsia e Francës u ndryshua nga ~68,9 në ~68,6 milionë (Eurostat 68 635 900 dhe INSEE 68 606 000, të dyja më 1 janar 2025). **Portugalia** (~11,4 milionë) lihet e pandryshuar: Eurostat (korrik 2025) jep ~10,75 milionë, ndërsa INE më vonë e rishikoi në ~11,4 milionë; burimet bien ndesh, prandaj mbetet e shënuar „për t’u verifikuar”. Sipërfaqet dhe TVSH-ja mbeten të paverifikuara.
- **Ku shfaqet në aplikacion:** fundfaqja, „Të dhënat dhe burimet” (8 gjuhë).

## Çfarë është

AGORA mbledh, në 59 seksione (menuja majtas; ☰ në celular), shpjegime për monedhën e vetme: nga paraardhësit monetarë dhe Traktati i Mastrihtit te BQE, Eurogrupi, MSE, kriteret e konvergjencës, Rumania dhe euroja, të drejtat e udhëtarëve në BE dhe një udhëzues praktik. Faktet kryesore u rikontrolluan më **8 tetor 2026**, dhe sondazhi i BQE-së për kartëmonedhat më **11 tetor 2026** (shih „Burimet e verifikuara”); pjesa tjetër e tekstit është informuese dhe mund të ndryshojë.

## Funksionet

Të verifikuara në kod:
- Një hartë me pllaka e shteteve (zona euro, BE jashtë zonës, mikroshtete, përdorim njëanësh) me panel detajesh me klikim; një listë e filtrueshme e shteteve sipas valës së anëtarësimit.
- Kërkim në menu (pa ndjeshmëri ndaj diakritikëve; Enter hap profilin e një vendi) dhe në fjalor (33 terma).
- Një kuiz me 28 pyetje, në rend të përzier (Fisher–Yates), me shpjegime; në fund shfaqet një listë „Për rishikim” (pyetjet e përgjigjura gabim, me përgjigjen e saktë dhe shpjegimin) dhe butoni „Provo përsëri vetëm pyetjet e gabuara”.
- Llogaritës lokalë: konvertues lej–euro me kurs të futur me dorë, largësi në vijë të drejtë midis kryeqyteteve (haversine), buxheti i udhëtimit, rekomandues destinacionesh, gjenerator liste për valixhen.
- Ditari i udhëtarit: ruhet vetëm në kujtesën e faqes; mund të eksportohet/importohet si skedar JSON (gjatë importit vërtetohen vendet, datat dhe gjatësia e shënimit).
- Ndërruesi i mënyrës ditë/natë; në hapjen e parë respektohet preferenca e sistemit për temën e çelët.
- Lidhje të drejtpërdrejta me seksionet (`#state-membre`) dhe butonat Prapa/Përpara të shfletuesit; shkurtorja „/” hap kërkimin në menu; shtypja (Ctrl+P) jep seksionin aktual, pa menunë.

## Udhëzuesi i përdoruesit

1. Zgjidhni një seksion nga menuja majtas (në celular shtypni ☰); mund të kërkoni sipas titullit ose sipas vendit.
2. Te „Harta ndërvepruese”, shtypni një pllakë të vogël për profilin e vendit; „Mbyll ✕” e fsheh.
3. Te „Profilet e vendeve”, filtroni sipas valës së anëtarësimit dhe shtypni një vend.
4. Te „Konvertuesi manual”, futni vetë kursin e ditës (për shembull nga bnr.ro) dhe shumën; atlasi nuk merr kurse nga interneti.
5. Te „Kuizi”, përgjigjuni pyetjeve; në fund rishikoni pyetjet e gabuara dhe mund t’i provoni përsëri vetëm ato; „Fillo nga e para” e rifillon gjithë kuizin.
6. Te „Ditari i udhëtarit”, shtoni vizita; për t’i ruajtur, përdorni „Eksporto (.json)” dhe më vonë „Importo (.json)”.

## Privatësia dhe rrjeti

- **Ruajtja:** nuk përdor `localStorage`, `sessionStorage`, IndexedDB apo cookies. Ditari dhe rezultatet e llogaritësve zhduken kur faqja ringarkohet, përveç nëse e eksportoni ditarin.
- **Rrjeti:** nuk bën asnjë kërkesë rrjeti (pa `fetch`, skripte, shkronja apo imazhe të jashtme). Politika CSP në faqe bllokon lidhjet e jashtme.
- **Lidhjet e jashtme** (hapen vetëm me klikim, në skedë të re, me `rel=noopener`; dërgimi i referuesit është çaktivizuar): faqet e operatorëve hekurudhorë (oebb.at, belgiantrain.be, bdz.bg, hzpp.hr, elron.ee, vr.fi, sncf-connect.com, bahn.de, hellenictrain.gr, irishrail.ie, trenitalia.com, vivi.lv, ltglink.lt, cfl.lu, ns.nl, cp.pt, zssk.sk, potniski.sz.si, renfe.com), interrail.com, thetrainline.com, omio.com, flixbus.com, mae.ro, econsulat.ro, cardeuropean.ro, chiuta.github.io dhe trom.tf. Përmendjet e shërbimeve komerciale (hekurudha, fintech) janë informuese, jo rekomandime.
- **Lejet:** nuk kërkon asnjë leje të shfletuesit.
- Nuk ka llogari, telemetri apo analizë trafiku.

## Burimet e verifikuara (8 tetor 2026)

- Bullgaria — anëtare e zonës euro që nga 1 janari 2026, shteti i 21-të, kursi i fiksuar 1 EUR = 1,95583 BGN: Këshilli ECOFIN (korrik 2025), BQE, Banque de France, Parlamenti Evropian (EPRS).
- Raportet e konvergjencës të 24 qershorit 2026 (Komisioni Evropian dhe BQE): vlerat e referencës 2,7% (inflacioni) dhe 5,1% (normat afatgjata të interesit); Çekia dhe Suedia plotësojnë tri nga katër kriteret; Rumania: inflacioni 8,4%, normat e interesit 6,7%, deficiti 7,9% e PBB-së në 2025, borxhi 59,3% (parashikim 63,4% në 2027), jashtë ERM II.
- Popullsitë: Eurostat, `tps00001`, 1 janar 2025 (zona euro, 21 shtete: 358,7 milionë), me përjashtim të DE, EE, ES, FI, FR, LV, MT, NL, LU, të zëvendësuara më 2 nëntor 2026 (BE e konfirmuar edhe nga Statbel: 11 867 634) me shifra zyrtare kombëtare/të Eurostat për 1 janar 2026 (Malta: fundi i 2025); shih „Të dhënat dhe burimet” në aplikacion.
- Flash Eurobarometer 583 (17 prill – 4 maj 2026): mbështetja për euron në Rumani 65%, në Hungari 80%.
- BQE, komunikata për shtyp e 23 korrikut 2026: dhjetë propozime dizajni për kartëmonedhat e reja; komunikata për shtyp e 23 shtatorit 2026: sondazhi publik (23 korrik – 21 shtator) pati 9,96 milionë pjesëmarrës, vendimi përfundimtar nga fundi i 2026 (verifikuar më 11.10.2026).
- Euroja dixhitale: votimi i komisionit ECON të Parlamentit Evropian më 23 qershor 2026 (ende jo në seancën plenare).
- TAROM: Boeing 737 MAX i parë u pranua më 12 shtator 2026 (shtypi i aviacionit).
- Presidenca e Eurogrupit: Kyriakos Pierrakakis (zgjedhur në dhjetor 2025).

## Kufizimet dhe paralajmërimet

- Një udhëzues informues, **jozyrtar**, pa vlerë ligjore; nuk përbën këshillë financiare, juridike apo mjekësore dhe nuk ka lidhje me BQE-në, Komisionin Evropian apo institucione të tjera.
- Të dhënat ndryshojnë (kurset e këmbimit, tarifat, rregullat e udhëtimit, orarët). Për vendime, kontrolloni burimet zyrtare.
- Sipërfaqet e shteteve, normat e TVSH-së, orarët dhe kohëzgjatjet e transportit, numri i shteteve me sisteme depozitimi-kthimi dhe informacioni në seksionet praktike nuk janë rikontrolluar kundrejt një burimi të vetëm zyrtar; trajtojini si orientues.
- Largësitë janë në vijë të drejtë, jo me rrugë.
- Llogaritësi i buxhetit përdor mesatare të përgjithshme, jo çmime reale.

## Ekzekutimi lokal / offline

Shkarkoni `index.html` dhe hapeni në një shfletues; punon pa internet.

## Funksione të reja (v1.1.0)

- **Kërkim në gjithë atlasin** (butoni „Kërko në tekstin e plotë”, FFF.search): përputhje pa diakritikë dhe tolerante ndaj gabimeve të vogla („Maastrich” gjen Maastricht), me kalim të drejtpërdrejtë te seksioni; merr tekstin nga kërkimi i menusë. Pa rrjet.
- **Leximi me zë i seksionit** (FFF.tts), me zgjedhje zëri.
- Paketë e përbashkët (core, label, bundle, tts, search): etiketa e versionit, kopje rezervë .fff.json.
- Tekstet e reja janë në të gjitha gjuhët e aplikacionit (përfshirë hu/de ku ekziston sistemi i18n); përkthimet automatike nuk janë verifikuar nga folës amtarë.
- Teste: `tests/fff-r8.test.mjs` (rrjeti i bllokuar, axe 0 shkelje në 1280 dhe 360 px, edhe me dialogun e kërkimit të hapur).

## Historiku / Regjistri i ndryshimeve

Regjistri i plotë i ndryshimeve: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (e mëparshmja: v2.0.1)
- Të dhëna: popullsia e Francës u korrigjua në ~68,6 milionë (Eurostat + INSEE); konflikti për Portugalinë u dokumentua, nuk u ndryshua; shënimi „Të dhënat dhe burimet” u përditësua në 8 gjuhë (jo-RO/EN të shënuara si përkthim automatik); test i ri `tests/date-surse.test.mjs`.

### 2.0.1 — 2026-10-27 (e mëparshmja: v2.0.0)
- Tekste: përshkrim i zgjeruar (meta, karta sociale, `app.json`), blloku „Të dhënat dhe burimet” në fundfaqe në 8 gjuhë, Bullgaria u rikontrollua me komunikatën për shtyp të BQE-së të 1 janarit 2026.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: zona prekjeje dhe madhësia minimale e tekstit; u rregulluan zonat e prekjes/teksti

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 përsëritje, mbrojtje kundër clickjacking

### 1.2.3 — 2026-10-22
- Qasshmëria: fushat e vendit, datës dhe importit në ditarin e udhëtarit tani kanë emra që lexohen nga lexuesit e ekranit (të 8 gjuhët).
- Celulari: teksti, pllakat dhe kokat e tabelave janë të paktën 12 px në ekrane të ngushta; butoni i versionit ka zonë prekjeje më të madhe.

### 1.2.2 — 2026-10-22
- U rregullua teksti rumun i mbetur në gjuhët e tjera: dy titujt e seksioneve (seria e re e kartëmonedhave, skema evropiane e sigurimit të depozitave) dhe dy rreshtat e fundfaqes tani janë përkthyer.

### 14 tetor 2026 (v1.1.0)
- E re: kërkim lokal në gjithë atlasin, leximi me zë i seksionit, paketa e përbashkët, teste.

### 1.0.0 — 12 tetor 2026
- Versioni dhe data e përditësimit të fundit shfaqen në aplikacion (fundfaqja).

### 11.10.2026 (përditësimi i tretë) — 11 tetor 2026
- Kuizi: rezultati liston pyetjet e përgjigjura gabim („Për rishikim”) me përgjigjen e saktë dhe shpjegimin dhe lejon t’i provoni përsëri vetëm ato (gjithçka mbetet në kujtesën e faqes).

### 11.10.2026 (përditësimi i dytë) — 11 tetor 2026
- Lidhje të drejtpërdrejta me seksionet përmes `#id`, me Prapa/Përpara që funksionojnë dhe titull faqeje të përditësuar (pa ruajtje lokale).
- Në hapjen e parë respektohet tema e çelët e sistemit; stil shtypjeje për seksionin aktual; shkurtorja „/” për kërkimin në menu.

### 11.10.2026 — 11 tetor 2026
- Qasshmëria: titulli h1 (AGORA), header semantik për shiritin e celularit; kontrolli axe pa shkelje.
- Përditësim: sondazhi i BQE-së për kartëmonedhat e reja ka përfunduar (21 shtator 2026, 9,96 milionë pjesëmarrës; vendimi përfundimtar nga fundi i 2026; qarkullim nga vitet 2030).

## Licenca

Licenca nuk është deklaruar ende.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Përmbledhje

AGORA është një atlas offline në një skedar të vetëm, në gjuhën rumune, i zonës euro (21 anëtarë që nga anëtarësimi i Bullgarisë më 1 janar 2026): histori, institucione, profile vendesh, Rumania dhe euroja, dhe një udhëzues për udhëtarët, me hartë me pllaka, kuiz, fjalor dhe llogaritës të vegjël lokalë. Pa ruajtje, pa kërkesa rrjeti, pa leje; ditari i udhëtimit jeton në kujtesë dhe mund të eksportohet/importohet si JSON. Faktet kryesore u rikontrolluan më 8 tetor 2026 kundrejt burimeve të BQE-së, Komisionit Evropian dhe Eurostat; përmbajtja tjetër është informuese. Licenca nuk është deklaruar ende.
