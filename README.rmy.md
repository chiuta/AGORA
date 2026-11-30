# AGORA — Atlasi e Eurozonako

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · **Romani čhib** · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Versia:** 2.2.3 · **Applikimo angluno:** 2026-11-22

**Stari:** stabilo · **Offline:** pherdo (naj ni jek rodipe ti rjetea; o avrutne linkurja putrèn korkoro pe klik)

Chhibe e interfaçaqe: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Jek vodítori offline, ando jek HTML file, anda e eurozona: istoria, institucie, e 21 thema-membre, Romnia thaj o euro, thaj jek practico vodítori vash e phirutne. Jek personalo, informativo, na-oficialo proiekto.

**Applikacia djidji:** https://chiuta.github.io/AGORA/

**Neve ando 2.0.0:** *Pordžinipnaskero e themengero* — pordžin e 21 thema e eurozonaqe pe o indicatori e applikaciaqe korkoro (populacia, suprafaca, densitatea kalkulime, o bers kana ando o euro, o berša ande eurozona) vaj pe ćire korkoro indicatori, e sursa thaj e datasa so tu ghintol; grafiko e bareskoro e duje indicatorenqoro, scenarie „so te..." (procentuali ćhimba → rangi thaj kotor) thaj export CSV. Na si čhuto neve makroekonomia datenca: si xasnisarde numa e valorja so si dija ando applikacia vaj ghintole katar o userul, thaj so ghintoves ćhinol pe ćiro device.

![Screenshot](screenshot.en.png)

## Datenca thaj sursi (so si ando atlasi, savi sursa, savi data)

- **Sfera:** e eurozona e **21 themenca**, **kaj si thaj Bulgaria** (membri katar o 1 januarie 2026, kursi fixo 1 EUR = 1,95583 leva). E Bulgaria si dija dejapes ando lista e themengiri, ando harta e plăcilenqiri, ando tabela e istoriaqi, ando quizi thaj ando sectia e Romniaqi; kontrolime nevo pe 27 oktombre 2026.
- **Sursa vash e Bulgaria:** comunicatul e BCE katar o 1 januarie 2026 (ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html), cito pe 27 oktombre 2026: o euro avel ando circulacia ande Bulgaria pe 1 januarie 2026, e 21-to thema, kursi 1,95583 leva vash jek euro (decizia katar o iulie 2025).
- **Aver datenca:** e populacie e bazaqe katar Eurostat (tabela `tps00001`, situacia pe 1 januarie 2025), kotor ćhimbade e nacionale cifrenca pe 2 noiembre 2026 (dikh tele; e diferenca vash e Franca ~69,1 versus ~68,6 milione si diferenca e datakiri referencialo thaj e sferaqi: INSEE ghinol 1 januarie 2026 thaj ćhuvol i Mayotte); e importante fapte katar BCE, e Evropakiri Komisia thaj Eurostat, kontrolime katar o autori pe **8 oktombre 2026** (dikh „Sursi kontrolime"). **Na kontrolime nevo pe 27 oktombre 2026** (ćhuči Bulgaria): te kontrolines angla decizie. E suprafaci thaj e kotoria TVA na si kontrolime kana jek oficialo sursa.
- **Koriktura katar 27 oktombre 2026 (ćhimbi vash e Franca katar o applikimo katar 2 noiembre):** e populacia e Francaqi ćhimbi katar ~68,9 ko ~68,6 milione (Eurostat 68.635.900 thaj INSEE 68.606.000, duj pe 1 januarie 2025). **Portugalia** (~11,4 milione) ačhi bi ćhimbako: Eurostat (iulie 2025) del ~10,75 milione, a INE pestar ćhimbada ko ~11,4 milione; e sursi na lèn jek vorba, vaste ačhel markime „te kontrolinel". E suprafaci thaj TVA ačhen na kontrolime.
- **Kaj si sikavdo ando applikacia:** ando footer, „Datenca thaj sursi" (8 chhiba).

## So si

AGORA lel ando 59 sectii (menu ki goni čhib; ☰ pe mobili) vorbi vash e jekhutni lovenqi: katar e monetaro angluni thaj o Tratato katar Maastricht dži ko BCE, o Eurogrupo, o MES, e kriterie e konvergencaqe, Romnia thaj o euro, e EU xakaja vash e phirutne thaj jek practico vodítori. E importante fapte si kontrolime nevo pe **8 oktombre 2026**, thaj o sondaji e BCE vash e banknotia pe **11 oktombre 2026** (dikh „Sursi kontrolime"); o aver teksti si informativo thaj šaj ćhimbol pes.

## Funcii

Kontrolime ando kodi:
- Jek harta e plăcilenqiri e themengiri (eurozona, EU avri katar e zona, mikrothema, unilateralo xasnaripe) e panelosa e detalenqoro pe klik; jek lista e themengiri te filtrines pe valuri e anipeskoro.
- Rodipe ando menu (bi diakritikenqo; Enter putrel o profili e themeskoro) thaj ando glosari (33 termeni).
- Jek quizi e 28 phučipnenqoro, ando amestecime rindo (Fisher–Yates), e eksplikaciencar; ando agor ikljol jek lista „Te repetines" (e phučipna dine bilačhes, e chačipnaça thaj e eksplikacia) thaj o buton „Repetin numa e bilačhe phučipna".
- Locale kalkulatori: konvertori lei–euro e kursosa ghintol e vastesa, direkto distanca maškar e kapitale (haversine), bugeti e phiribnaskoro, rekomandatori e destinaciaqoro, generatori e listaqoro e ćhingardenqoro.
- Jurnali e phirutnesko: ačhol numa ando memoria e paginaqi; šaj te exportines/importines sar file JSON (ko import si kontrolime e themen, e datenca thaj e lungimata e notenqiri).
- Ćhimbaripe e modoskoro ratjako/divesesko; ko angluno putaripe si respektime e sistemosko preferenca vash e kham-tema.
- Direktone linkurja ko sectii (`#state-membre`) thaj e butonja Back/Forward e browserosqe; e shortcuti „/" putrel o rodipe ando menu; o printo (Ctrl+P) del e akanutni sectia, bi menu.

## Vodítori e userosqo

1. Vazdes jek sectia ando menu ki goni čhib (pe mobili ćhin ☰); šaj rodes pe nav vaj pe thema.
2. Ando „Interaktivo harta", ćhin jek cikni plăci vash o profili e themeskoro; „Phand ✕" garavol les.
3. Ando „Profilja e themengo", filtrin pe valuri e anipeskoro thaj ćhin pe jek thema.
4. Ando „Manualo konvertori", ghin korkoro e kursos e divesesko (sar ando bnr.ro) thaj e suma; o atlasi na lel kursurja katar o internet.
5. Ando „Quizi", dikh pe e phučipna; ando agor dikhes e bilačhe phučipna thaj šaj repetines numa lenđe; „Dumuči" ćhivel o quizi katar o začetko.
6. Ando „Jurnali e phirutnesko", ćhuv phirimata; te ačhaves len, xasnisar „Export (.json)" thaj, maj palal, „Import (.json)".

## Privatnost thaj rjetea

- **Ačhaviba:** na xasnisarel `localStorage`, `sessionStorage`, IndexedDB vaj cookies. O jurnali thaj e kalkulatorenqe rezultati našen kana tovares pale e pagina, te na exportines o jurnali.
- **Rjetea:** na kerel naj ni jek rjetako rodipe (naj `fetch`, skripturja, fontura vaj avrutne fotografie). E politika CSP andi pagina phandel e avrutne konekcie.
- **Avrutne linkurja** (putrèn numa pe klik, ando neve tab, e `rel=noopener`; o bičhaviba e referreroskoro si phandlo): siturja e operatorenqe e rjelvengere (oebb.at, belgiantrain.be, bdz.bg, hzpp.hr, elron.ee, vr.fi, sncf-connect.com, bahn.de, hellenictrain.gr, irishrail.ie, trenitalia.com, vivi.lv, ltglink.lt, cfl.lu, ns.nl, cp.pt, zssk.sk, potniski.sz.si, renfe.com), interrail.com, thetrainline.com, omio.com, flixbus.com, mae.ro, econsulat.ro, cardeuropean.ro, chiuta.github.io thaj trom.tf. E ginavipa e komercialo servisonqe (rjelvi, fintech) si informative, na rekomandacie.
- **Permisie:** na mangel naj ni jek permisia e browserosqi.
- Naj konti, telemetria vaj analiza e trafikoski.

## Sursi kontrolime (8 oktombre 2026)

- Bulgaria — membri e eurozonaqi katar o 1 januarie 2026, e 21-to thema, kursi fixo 1 EUR = 1,95583 BGN: Konsilio ECOFIN (iulie 2025), BCE, Banque de France, Evropakiro Parlamenti (EPRS).
- Raporturja e konvergencaqe katar 24 iunie 2026 (Evropakiri Komisia thaj BCE): referencialo valorja 2,7% (inflacia) thaj 5,1% (e lungone rata e interesoskiri); Cehia thaj Svedia kerèn trin katar e štar kriterie; Romnia: inflacia 8,4%, e rata e interesoskiri 6,7%, deficiti 7,9% katar o PIB ando 2025, borgji 59,3% (projekcia 63,4% ando 2027), avri katar ERM II.
- Populacie: Eurostat, `tps00001`, 1 januarie 2025 (eurozona, 21 thema: 358,7 milione), ćhuči DE, EE, ES, FI, FR, LV, MT, NL, LU, ćhimbade pe 2 noiembre 2026 (BE si te konfirmime katar Statbel: 11.867.634) e oficialo nacionale/Eurostat cifrenca vash 1 januarie 2026 (Malta: agor 2025); dikh „Datenca thaj sursi" ando applikacia.
- Flash Eurobarometer 583 (17 aprilie – 4 mai 2026): ulavipe vash o euro ande Romnia 65%, ando Ungaria 80%.
- BCE, komunikato katar 23 iulie 2026: deš proponimata dizajnoske vash e neve banknotia; komunikato katar 23 septembre 2026: o publiko sondaji (23 iulie – 21 septembre) sas 9,96 milione participantura, agorutni decizia pašo agor e 2026 (kontrolime 11.10.2026).
- Digitalo euro: votiripe e komitetosko ECON e Evropakire Parlamentoskoro pe 23 iunie 2026 (na ujaj ando plenari).
- TAROM: o angluno Boeing 737 MAX lino pe 12 septembre 2026 (aviaciaqi presa).
- Prezidencia e Eurogruposkiri: Kyriakos Pierrakakis (alosardo ando decembre 2025).

## Limitnci thaj phenipa

- Jek informativo, **na-oficialo** vodítori, bi juridikano valoari; na si finančiako, juridikano vaj sasto sfato thaj naj leske ni jek kontakti e BCE, e Evropakiri Komisia vaj aver institucie.
- E datenca ćhimbòn pes (kursurja, tarifi, phiribnaskere reguli, orari). Vash decizie, kontrolin e oficialo sursi.
- E suprafaci e themengiri, e kotoria TVA, e orari thaj e lungimata e transportoskere, o numeri e themengo e sistemenca vash e retur e ambalajoskoro thaj e informacie ando practico sectii na si kontrolime kana jek oficialo sursa; lel len sar indikativo.
- E distance si ando direkto linia, na pe drom.
- O kalkulatori e bugetoskoro xasnisarel generali mediji, na realo preturja.

## Rularipe locali / offline

Tover `index.html` thaj putar les ando browseri; kerel buti bi internet.

## Neve funcii (v1.1.0)

- **Rodipe ando sasto atlasi** (o buton „Rod ando pherdo teksti", FFF.search): potrivirpe bi diakritika thaj tolerantno vash e cikne pogrešia („Maastrich" arakhel Maastricht), e direkto naštipe ki sectia; lel o teksti katar o rodipe ando menu. Bi rjetea.
- **Citipe e sectiaqo zuralo** (FFF.tts), e vilaqo e glasosko.
- Jekhutno kit (core, label, bundle, tts, search): etiketa e versiaqi, backup .fff.json.
- E neve teksturja si ande sa e chhiba e applikaciaqe (kaj si thaj hu/de kaj si sistema i18n); e mašinake prevodurja na si kontrolime katar manuša so vorbèn len sar dajaki čhib.
- Testurja: `tests/fff-r8.test.mjs` (rjetea phandli, axe 0 violacie pe 1280 thaj 360 px, kaj si thaj e putardo dialogo e rodipeskoro).

## Istoria / Changelog

Pherdo changelog: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (angluni: v2.0.1)
- Datenca: e populacia e Francaqi korigime ko ~68,6 milione (Eurostat + INSEE); o konfliktosi vash e Portugalia dokumentime, bi ćhimbako; e nota „Datenca thaj sursi" applikime ande 8 chhiba (na RO/EN markime sar mašinako prevodi); neve testi `tests/date-surse.test.mjs`.

### 2.0.1 — 2026-10-27 (angluni: v2.0.0)
- Tekstura: bareder dikhipe (meta, socialo karta, `app.json`), bloki „Datenca thaj sursi" ando footer ande 8 chhiba, Bulgaria kontrolime nevo e comunicatosa e BCE katar 1 januarie 2026.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: touch targeturja thaj minimo mariba e tekstosko; touch targeturja/teksti korigime

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 iteracie, ulavipe kontra clickjacking

### 1.2.3 — 2026-10-22
- Accessibilitatea: e poljurja e themeskoro, e datakoro thaj e importoskoro ando jurnali e phiribnaskoro si akana e anavenca so phenèn e ekranake citiktora (sa 8 chhiba).
- Mobili: o teksti, e plăci thaj e kapurja e tabelenqe si bar 12 px pe cikne ekranurja; o buton e versiaqo si e bareder touch target.

### 1.2.2 — 2026-10-22
- Korigime e ačhade romanikane tekstura ande aver chhiba: e duj kapurja e sectiaqe (nevi seria e banknotenqiri, europeano sistemi e depozitenqoro asigurimo) thaj e duj rindura e footeroske si akana prevodime.

### 14 oktombre 2026 (v1.1.0)
- Neve: locali rodipe ando sasto atlasi, citipe e sectiaqo zuralo, jekhutno kit, testurja.

### 1.0.0 — 12 oktombre 2026
- E versia thaj e data e applikimaqi angluni si sikavde ando applikacia (footer).

### 11.10.2026 (trito applikimo) — 11 oktombre 2026
- Quizi: o rezultati ginavel e bilačhe phučipna („Te repetines") e chačipnaça thaj e eksplikacia thaj muklol te repetines numa lenđe (sa ačhol ando memoria e paginaqi).

### 11.10.2026 (dujto applikimo) — 11 oktombre 2026
- Direktone linkurja ko sectii pe `#id`, e Back/Forward so keren buti thaj e applikime nav e paginaqo (bi locali ačhaviba).
- E sistemosko kham-tema si respektime ko angluno putaripe; stilo e printoskoro vash e akanutni sectia; e shortcuti „/" vash o rodipe ando menu.

### 11.10.2026 — 11 oktombre 2026
- Accessibilitatea: kapurja h1 (AGORA), semantiko header vash e mobili bara; kontrola axe bi violacie.
- Applikimo: o sondaji e BCE vash e neve banknotia agorisardas pes (21 septembre 2026, 9,96 milione participantura; agorutni decizia pašo agor e 2026; circulacia katar e berša 2030).

## Licenca

E licenca si na ujaj ginavdi.

## Autori

Alexio — Alexandru-Ionuț Chiuță, kontakti: alexio@trom.tf

## Sumari

AGORA si jek atlasi offline, ando jek file, ando romanikani čhib, vash e eurozona (21 membrenca katar so Bulgaria alo ando 1 januarie 2026): istoria, institucie, profilja e themengo, Romnia thaj o euro, thaj jek vodítori vash e phirutne, e plăcilenqiri hartasa, quiz, glosari thaj cikne locali kalkulatori. Bi ačhaviba, bi rjetako rodipe, bi permisie; o jurnali e phiribnaskoro trajil ando memoria thaj šaj te exportines/importines sar JSON. E importante fapte si kontrolime nevo pe 8 oktombre 2026 e sursenca BCE, Evropakiri Komisia thaj Eurostat; o aver kotor si informativo. E licenca si na ujaj ginavdi.
