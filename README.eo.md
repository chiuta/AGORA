# AGORA — Atlaso de la Eŭrozono

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · **Esperanto** · [Latina](README.la.md)

**Versio:** 2.2.3 · **Laste ĝisdatigita:** 2026-11-22

**Stato:** stabila · **Nekonektite:** plene (neniuj retaj petoj; eksteraj ligiloj malfermiĝas nur per alklako)

Interfacaj lingvoj: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Nekonektita gvidilo, en unu HTML-dosiero, pri la eŭrozono: historio, institucioj, la 21 membroŝtatoj, Rumanio kaj la eŭro, plus praktika gvidilo por vojaĝantoj. Persona, informa, neoficiala projekto.

**Viva apo:** https://chiuta.github.io/AGORA/

**Novaĵo en 2.0.0:** *Komparilo de ŝtatoj* — komparu la 21 eŭrozonajn ŝtatojn laŭ la propraj indikiloj de la apo (loĝantaro, areo, kalkulita denseco, jaro de enkonduko de la eŭro, jaroj en la eŭrozono) aŭ laŭ viaj propraj indikiloj kun la fonto kaj dato, kiujn vi enigas; supermetita stangodiagramo de du indikiloj, scenaroj "kio se" (procenta ŝanĝo → rango kaj parto) kaj CSV-eksporto. Neniuj novaj makroekonomiaj datenoj estas aldonitaj: estas uzataj nur valoroj jam ĉeestantaj en la apo aŭ enigitaj de la uzanto, kaj tio, kion vi enigas, restas en via aparato.

![Screenshot](screenshot.en.png)

## Datenoj kaj fontoj (kion enhavas la atlaso, kiu fonto, kiu dato)

- **Amplekso:** la eŭrozono kun **21 ŝtatoj**, **inkluzive de Bulgario** (membro ekde la 1-a de januaro 2026, fiksa kurzo 1 EUR = 1,95583 levoj). Bulgario jam troviĝas en la listo de ŝtatoj, la kahela mapo, la historia tabelo, la kvizo kaj la sekcio pri Rumanio; tio estis rekontrolita la 27-an de oktobro 2026.
- **Fonto por Bulgario:** gazetara komuniko de la ECB de la 1-a de januaro 2026 (ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html), legita la 27-an de oktobro 2026: la eŭro eniras cirkuladon en Bulgario la 1-an de januaro 2026, 21-a ŝtato, kurzo 1,95583 levoj por eŭro (decido de julio 2025).
- **Aliaj datenoj:** bazaj loĝantaroj el Eurostat (tabelo `tps00001`, stato je la 1-a de januaro 2025), parte anstataŭigitaj per naciaj ciferoj la 2-an de novembro 2026 (vidu sube; la diferenco de Francio ~69,1 kontraŭ ~68,6 milionoj estas diferenco de referenca dato kaj amplekso: INSEE kalkulas la 1-an de januaro 2026 kaj inkluzivas Majoton); ŝlosilaj faktoj el la ECB, la Eŭropa Komisiono kaj Eurostat, kontrolitaj de la aŭtoro la **8-an de oktobro 2026** (vidu "Kontrolitaj fontoj"). **Ne rekontrolitaj la 27-an de oktobro 2026** (krom Bulgario): kontrolu antaŭ decidoj. Areoj kaj TVA-tarifoj neniam estis kontrolitaj kontraŭ unu sola oficiala fonto.
- **Korekto de la 27-a de oktobro 2026 (superregita por Francio per la ĝisdatigo de la 2-a de novembro):** la loĝantaro de Francio estis ŝanĝita de ~68,9 al ~68,6 milionoj (Eurostat 68 635 900 kaj INSEE 68 606 000, ambaŭ je la 1-a de januaro 2025). **Portugalio** (~11,4 milionoj) restas neŝanĝita: Eurostat (julio 2025) donas ~10,75 milionojn, dum INE poste reviziis ĝin al ~11,4 milionoj; la fontoj konfliktas, tial ĝi restas markita "kontrolenda". Areoj kaj TVA restas nekontrolitaj.
- **Kie ĝi estas montrata en la apo:** piedlinio, "Datenoj kaj fontoj" (8 lingvoj).

## Kio ĝi estas

AGORA kolektas, en 59 sekcioj (maldekstra menuo; ☰ en poŝtelefono), klarigojn pri la unika valuto: de la monaj antaŭuloj kaj la Traktato de Maastricht ĝis la ECB, la Eŭrogrupo, la ESM, la konverĝaj kriterioj, Rumanio kaj la eŭro, la rajtoj de vojaĝantoj en EU kaj praktika gvidilo. La ŝlosilaj faktoj estis rekontrolitaj la **8-an de oktobro 2026**, kaj la enketo de la ECB pri eŭrobiletoj la **11-an de oktobro 2026** (vidu "Kontrolitaj fontoj"); la cetera teksto estas informa kaj povas ŝanĝiĝi.

## Funkcioj

Kontrolitaj en la kodo:
- Kahela mapo de la ŝtatoj (eŭrozono, EU ekster la zono, mikroŝtatoj, unuflanka uzo) kun detala panelo per alklako; filtrebla listo de ŝtatoj laŭ aliĝa ondo.
- Serĉo en la menuo (indiferenta al supersignoj; Enter malfermas la profilon de lando) kaj en la glosaro (33 terminoj).
- Kvizo de 28 demandoj, en miksita ordo (Fisher–Yates), kun klarigoj; fine aperas listo "Reviziendaj" (la malĝuste respondititaj demandoj, kun la ĝusta respondo kaj la klarigo) kaj la butono "Reprovi nur la malĝustajn demandojn".
- Lokaj kalkuliloj: konvertilo leo–eŭro kun permane enigita kurzo, rekta distanco inter ĉefurboj (haversine), vojaĝbuĝeto, rekomendilo de cellokoj, generilo de pakumlistoj.
- Vojaĝanta taglibro: konservata nur en la memoro de la paĝo; ĝi povas esti eksportata/importata kiel JSON-dosiero (ĉe importo, landoj, datoj kaj longo de notoj estas validigataj).
- Ŝaltilo de taga/nokta reĝimo; ĉe la unua malfermo, la sistema prefero por la hela temo estas respektata.
- Rektaj ligiloj al sekcioj (`#state-membre`) kaj la butonoj Antaŭen/Reen de la retumilo; la fuŝklavo "/" malfermas la menuan serĉon; presado (Ctrl+P) produktas la nunan sekcion, sen la menuo.

## Uzogvidilo

1. Elektu sekcion el la maldekstra menuo (en poŝtelefono premu ☰); vi povas serĉi laŭ titolo aŭ laŭ lando.
2. En la "Interaga mapo", premu malgrandan kahelon por la profilo de la lando; "Fermi ✕" kaŝas ĝin.
3. En "Profiloj de landoj", filtru laŭ aliĝa ondo kaj premu landon.
4. En "Permana konvertilo", enigu mem la tagan kurzon (ekzemple el bnr.ro) kaj la sumon; la atlaso ne prenas kurzojn de la interreto.
5. En "Kvizo", respondu la demandojn; fine vi revizias la malĝustajn demandojn kaj povas reprovi nur ilin; "Rekomenci" restartigas la tutan kvizon.
6. En la "Vojaĝanta taglibro", aldonu vizitojn; por konservi ilin, uzu "Eksporti (.json)" kaj poste "Importi (.json)".

## Privateco kaj reto

- **Konservado:** ĝi ne uzas `localStorage`, `sessionStorage`, IndexedDB nek kuketojn. La taglibro kaj la rezultoj de la kalkuliloj malaperas kiam la paĝo estas reŝargata, krom se vi eksportas la taglibron.
- **Reto:** ĝi faras neniujn retajn petojn (neniu `fetch`, skriptoj, tiparoj aŭ eksteraj bildoj). La CSP-politiko en la paĝo blokas eksterajn konektojn.
- **Eksteraj ligiloj** (malfermataj nur per alklako, en nova langeto, kun `rel=noopener`; sendo de la referencanto estas malŝaltita): retejoj de fervojaj operaciistoj (oebb.at, belgiantrain.be, bdz.bg, hzpp.hr, elron.ee, vr.fi, sncf-connect.com, bahn.de, hellenictrain.gr, irishrail.ie, trenitalia.com, vivi.lv, ltglink.lt, cfl.lu, ns.nl, cp.pt, zssk.sk, potniski.sz.si, renfe.com), interrail.com, thetrainline.com, omio.com, flixbus.com, mae.ro, econsulat.ro, cardeuropean.ro, chiuta.github.io kaj trom.tf. Mencioj de komercaj servoj (fervojo, fintech) estas informaj, ne rekomendoj.
- **Permesoj:** ĝi petas neniun permeson de la retumilo.
- Ne ekzistas konto, telemetrio nek trafika analizo.

## Kontrolitaj fontoj (8-a de oktobro 2026)

- Bulgario — membro de la eŭrozono ekde la 1-a de januaro 2026, la 21-a ŝtato, fiksa kurzo 1 EUR = 1,95583 BGN: Konsilio ECOFIN (julio 2025), ECB, Banque de France, Eŭropa Parlamento (EPRS).
- Konverĝaj raportoj de la 24-a de junio 2026 (Eŭropa Komisiono kaj ECB): referencaj valoroj 2,7% (inflacio) kaj 5,1% (longdaŭraj interezoprocentoj); Ĉeĥio kaj Svedio plenumas tri el la kvar kriterioj; Rumanio: inflacio 8,4%, interezoprocentoj 6,7%, deficito 7,9% de la MEP en 2025, ŝuldo 59,3% (prognozo 63,4% en 2027), ekster ERM II.
- Loĝantaroj: Eurostat, `tps00001`, 1-a de januaro 2025 (eŭrozono, 21 ŝtatoj: 358,7 milionoj), krom DE, EE, ES, FI, FR, LV, MT, NL, LU, anstataŭigitaj la 2-an de novembro 2026 (BE ankaŭ konfirmita de Statbel: 11 867 634) per oficialaj naciaj/Eurostat-ciferoj por la 1-a de januaro 2026 (Malto: fino de 2025); vidu "Datenoj kaj fontoj" en la apo.
- Fulmenketo Eurobarometro 583 (17-a de aprilo – 4-a de majo 2026): subteno por la eŭro en Rumanio 65%, en Hungario 80%.
- ECB, gazetara komuniko de la 23-a de julio 2026: dek projektoj por la novaj biletoj; gazetara komuniko de la 23-a de septembro 2026: la publika enketo (23-a de julio – 21-a de septembro) havis 9,96 milionojn da partoprenantoj, fina decido ĉirkaŭ la fino de 2026 (kontrolita la 11.10.2026).
- Cifereŭro: voĉdono de la komisiono ECON de la Eŭropa Parlamento la 23-an de junio 2026 (ankoraŭ ne en plenkunsido).
- TAROM: unua Boeing 737 MAX transprenita la 12-an de septembro 2026 (aviada gazetaro).
- Prezidanto de la Eŭrogrupo: Kyriakos Pierrakakis (elektita en decembro 2025).

## Limoj kaj avertoj

- Informa, **neoficiala** gvidilo, sen jura valoro; ĝi ne konsistigas financan, juran aŭ medicinan konsilon kaj havas neniun ligon kun la ECB, la Eŭropa Komisiono aŭ aliaj institucioj.
- Datenoj ŝanĝiĝas (kurzoj, bilet-prezoj, vojaĝaj reguloj, horaroj). Por decidoj, kontrolu la oficialajn fontojn.
- La areoj de la ŝtatoj, TVA-tarifoj, horaroj kaj daŭroj de transporto, la nombro de ŝtatoj kun deponaj repagosistemoj kaj la informoj en la praktikaj sekcioj ne estis rekontrolitaj kontraŭ unu sola oficiala fonto; traktu ilin kiel indikajn.
- Distancoj estas en rekta linio, ne laŭ vojo.
- La buĝeta kalkulilo uzas ĝeneralajn mezumojn, ne realajn prezojn.

## Funkciigo loke / nekonektite

Elŝutu `index.html` kaj malfermu ĝin en retumilo; ĝi funkcias sen interreto.

## Novaj funkcioj (v1.1.0)

- **Serĉo tra la tuta atlaso** (la butono "Serĉi en la plena teksto", FFF.search): kongruo sen supersignoj kaj toleranta al malgrandaj tajperaroj ("Maastrich" trovas Maastricht), kun rekta salto al la sekcio; ĝi transprenas la tekston de la menua serĉo. Neniu reto.
- **Laŭtlegado de la sekcio** (FFF.tts), kun elekto de voĉo.
- Komuna ilaro (core, label, bundle, tts, search): versia etikedo, sekurkopio .fff.json.
- La novaj tekstoj estas en ĉiuj lingvoj de la aplikaĵo (inkluzive de hu/de kie ekzistas i18n-sistemo); maŝinaj tradukoj ne estas denaske kontrolitaj.
- Testoj: `tests/fff-r8.test.mjs` (reto blokita, axe 0 malobservoj ĉe 1280 kaj 360 px, ankaŭ kun malfermita serĉa dialogo).

## Historio / Ŝanĝolisto

Plena ŝanĝolisto: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (antaŭa: v2.0.1)
- Datenoj: loĝantaro de Francio korektita al ~68,6 milionoj (Eurostat + INSEE); konflikto de Portugalio dokumentita, ne ŝanĝita; noto "Datenoj kaj fontoj" ĝisdatigita en 8 lingvoj (ne-RO/EN markitaj kiel maŝina traduko); nova testo `tests/date-surse.test.mjs`.

### 2.0.1 — 2026-10-27 (antaŭa: v2.0.0)
- Tekstoj: vastigita priskribo (meta, socia karto, `app.json`), bloko "Datenoj kaj fontoj" en la piedlinio en 8 lingvoj, Bulgario rekontrolita kontraŭ la gazetara komuniko de la ECB de la 1-a de januaro 2026.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: tuŝcelaj areoj kaj minimuma teksta grandeco; tuŝcelaj areoj/teksto korektitaj

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracioj, protekto kontraŭ clickjacking

### 1.2.3 — 2026-10-22
- Alirebleco: la kampoj de lando, dato kaj importo de la vojaĝa taglibro nun havas nomojn anoncatajn de ekranlegiloj (ĉiuj 8 lingvoj).
- Poŝtelefono: teksto, kaheloj kaj tabelkapoj estas almenaŭ 12 px sur mallarĝaj ekranoj; la versia butono havas pli grandan tuŝcelan areon.

### 1.2.2 — 2026-10-22
- Korektita restinta rumana teksto en la aliaj lingvoj: la du sekciaj titoloj (nova biletserio, eŭropa deponaĵ-asekuro) kaj la du piedliniaj linioj nun estas tradukitaj.

### 14-a de oktobro 2026 (v1.1.0)
- Nova: loka serĉo tra la tuta atlaso, laŭtlegado de la sekcio, komuna ilaro, testoj.

### 1.0.0 — 12-a de oktobro 2026
- La versio kaj la dato de la lasta ĝisdatigo estas montrataj en la aplikaĵo (piedlinio).

### 11.10.2026 (tria ĝisdatigo) — 11-a de oktobro 2026
- Kvizo: la rezulto listigas la malĝuste respondititajn demandojn ("Reviziendaj") kun la ĝusta respondo kaj la klarigo kaj permesas reprovi nur ilin (ĉio restas en la memoro de la paĝo).

### 11.10.2026 (dua ĝisdatigo) — 11-a de oktobro 2026
- Rektaj ligiloj al sekcioj per `#id`, kun funkciantaj Antaŭen/Reen kaj ĝisdatigita paĝa titolo (sen loka konservado).
- La hela sistema temo estas respektata ĉe la unua malfermo; presa stilo por la nuna sekcio; la fuŝklavo "/" por la menua serĉo.

### 11.10.2026 — 11-a de oktobro 2026
- Alirebleco: titolo h1 (AGORA), semantika kapo por la poŝtelefona breto; kontrolo axe sen malobservoj.
- Ĝisdatigo: la enketo de la ECB pri la novaj biletoj finiĝis (21-a de septembro 2026, 9,96 milionoj da partoprenantoj; fina decido ĉirkaŭ la fino de 2026; cirkulado ekde la 2030-aj jaroj).

## Licenco

La licenco ankoraŭ ne estis deklarita.

## Aŭtoro

Alexio — Alexandru-Ionuț Chiuță, kontakto: alexio@trom.tf

## Resumo

AGORA estas unudosiera, nekonektita, rumanlingva atlaso de la eŭrozono (21 membroj ekde la aliĝo de Bulgario la 1-an de januaro 2026): historio, institucioj, profiloj de landoj, Rumanio kaj la eŭro, kaj gvidilo por vojaĝantoj, kun kahela mapo, kvizo, glosaro kaj malgrandaj lokaj kalkuliloj. Neniu konservado, neniuj retaj petoj, neniuj permesoj; la vojaĝa taglibro vivas en la memoro kaj povas esti eksportata/importata kiel JSON. Ŝlosilaj faktoj estis rekontrolitaj la 8-an de oktobro 2026 kontraŭ fontoj de la ECB, la Eŭropa Komisiono kaj Eurostat; alia enhavo estas informa. Licenco ankoraŭ ne deklarita.
