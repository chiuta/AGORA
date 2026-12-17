# AGORA — Atlas Zonae Euronis

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · **Latina**

**Versio:** 2.2.3 · **Novissime renovatum:** 2026-11-22

**Status:** stabilis · **Sine nexu:** plene (nullae petitiones retiales; nexus externi solum clicco aperiuntur)

Linguae interfaciei: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Ductor sine nexu, in uno HTML tabulario, de zona euronis: historia, institutiones, XXI civitates sociae, Romania et euro, praeterea ductor practicus viatoribus. Opus privatum, informativum, non officiale.

**Applicatio viva:** https://chiuta.github.io/AGORA/

**Novum in 2.0.0:** *Comparator civitatum* — compara XXI civitates zonae euronis secundum indices proprios applicationis (incolae, area, densitas computata, annus euronis receptae, anni in zona euronis) vel secundum indices tuos cum fonte et die a te inscriptis; diagramma columnarum duorum indicum superimpositum, condiciones "quid si" (mutatio percentualis → ordo et pars) et exportatio CSV. Nulla nova data macroeconomica adduntur: solum valores iam in applicatione praesentes vel ab usore inscripti adhibentur, et quod inscribis in machina tua manet.

![Screenshot](screenshot.en.png)

## Data et fontes (quid atlas contineat, quis fons, quis dies)

- **Ambitus:** zona euronis cum **XXI civitatibus**, **Bulgaria inclusa** (socia ex die 1 Ianuarii 2026, pretium fixum 1 EUR = 1,95583 leva). Bulgaria iam in indice civitatum, in tabula tessellarum, in tabula historiae, in quaestionario et in sectione de Romania adest; hoc die 27 Octobris 2026 iterum probatum est.
- **Fons pro Bulgaria:** nuntius ECB diei 1 Ianuarii 2026 (ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html), die 27 Octobris 2026 lectus: euro in Bulgariam die 1 Ianuarii 2026 circulari incipit, civitas XXI, pretium 1,95583 leva pro euro (decretum mensis Iulii 2025).
- **Alia data:** incolae fundamentales ex Eurostat (tabula `tps00001`, status ad diem 1 Ianuarii 2025), die 2 Novembris 2026 partim numeris nationalibus substituti (vide infra; discrepantia Franciae ~69,1 contra ~68,6 miliones differentia est diei referentiae et ambitus: INSEE diem 1 Ianuarii 2026 numerat et Mayottam includit); res principales ex ECB, Commissione Europaea et Eurostat, ab auctore die **8 Octobris 2026** probatae (vide "Fontes probati"). **Non iterum probata die 27 Octobris 2026** (praeter Bulgariam): ante decisiones probanda. Areae et rationes TVA numquam cum uno fonte officiali comparatae sunt.
- **Correctio diei 27 Octobris 2026 (pro Francia renovatione diei 2 Novembris superata):** incolae Franciae a ~68,9 ad ~68,6 miliones mutati sunt (Eurostat 68 635 900 et INSEE 68 606 000, ambo ad diem 1 Ianuarii 2025). **Portugallia** (~11,4 miliones) immutata manet: Eurostat (Iulio 2025) ~10,75 miliones praebet, INE autem postea ad ~11,4 miliones revisit; fontes inter se discrepant, itaque "probandum" notata manet. Areae et TVA improbatae manent.
- **Ubi in applicatione ostenditur:** pes paginae, "Data et fontes" (8 linguis).

## Quid sit

AGORA in 59 sectionibus (index sinister; ☰ in telephono mobili) explicationes de moneta unica colligit: a praecursoribus monetariis et Foedere Maastrichtensi usque ad ECB, Eurogroup, ESM, criteria convergentiae, Romaniam et euro, iura viatorum in UE et ductorem practicum. Res principales die **8 Octobris 2026** iterum probatae sunt, et inquisitio ECB de nummis chartaceis die **11 Octobris 2026** (vide "Fontes probati"); reliquus textus informativus est et mutari potest.

## Facultates

In codice probatae:
- Tabula tessellarum civitatum (zona euronis, UE extra zonam, microcivitates, usus unilateralis) cum tabula detaliorum clicco; index civitatum per undam accessionis filtrabilis.
- Quaestio in indice (diacriticorum neglegens; Enter profilum terrae aperit) et in glossario (33 termini).
- Quaestionarium XXVIII quaestionum, ordine permixto (Fisher–Yates), cum explicationibus; in fine index "Recensenda" apparet (quaestiones false responsae, cum responsione recta et explicatione) et bottonus "Iterum tentare solas quaestiones falsas".
- Calculatores locales: conversor leu–euro cum pretio manu inscripto, distantia recta inter urbes capitales (haversine), sumptus itineris, suasor destinationum, generator indicis sarcinarum.
- Diarium viatoris: in memoria paginae solum servatum; exportari/importari potest ut tabularium JSON (in importatione terrae, dies et longitudo notarum validantur).
- Commutator modi diurni/nocturni; prima apertione praeferentia systematis pro themate claro observatur.
- Nexus directi ad sectiones (`#state-membre`) et bottones Retro/Porro navigatri; compendium "/" quaestionem indicis aperit; impressio (Ctrl+P) sectionem praesentem sine indice producit.

## Ductor usoris

1. Sectionem ex indice sinistro elige (in telephono mobili ☰ preme); per titulum vel per terram quaerere potes.
2. In "Tabula interactiva" tessellam parvam preme ut profilum terrae videas; "Claudere ✕" id celat.
3. In "Profilis terrarum" per undam accessionis filtra et terram preme.
4. In "Conversore manuali" pretium diei ipse inscribe (exempli gratia ex bnr.ro) et summam; atlas pretia ex interrete non accipit.
5. In "Quaestionario" quaestionibus responde; in fine quaestiones falsas recenses et solas eas iterum tentare potes; "Denuo incipere" totum quaestionarium reinitiat.
6. In "Diario viatoris" visitationes adde; ut eas serves, "Exportare (.json)" et postea "Importare (.json)" adhibe.

## Secretum et rete

- **Repositio:** `localStorage`, `sessionStorage`, IndexedDB neque crustula adhibet. Diarium et eventus calculatorum evanescunt cum pagina renovatur, nisi diarium exportas.
- **Rete:** nullas petitiones retiales facit (nullum `fetch`, nulla scripta, litterae vel imagines externae). Norma CSP in pagina nexus externos obstruit.
- **Nexus externi** (solum clicco aperti, in nova tabula, cum `rel=noopener`; missio referentis deactivata est): paginae interretiales operatorum viarum ferratarum (oebb.at, belgiantrain.be, bdz.bg, hzpp.hr, elron.ee, vr.fi, sncf-connect.com, bahn.de, hellenictrain.gr, irishrail.ie, trenitalia.com, vivi.lv, ltglink.lt, cfl.lu, ns.nl, cp.pt, zssk.sk, potniski.sz.si, renfe.com), interrail.com, thetrainline.com, omio.com, flixbus.com, mae.ro, econsulat.ro, cardeuropean.ro, chiuta.github.io et trom.tf. Mentiones servitiorum commercialium (viae ferratae, fintech) informativae sunt, non commendationes.
- **Permissiones:** nullam permissionem navigatri petit.
- Ratio usoris, telemetria vel analysis commeatus non adest.

## Fontes probati (8 Octobris 2026)

- Bulgaria — socia zonae euronis ex die 1 Ianuarii 2026, civitas XXI, pretium fixum 1 EUR = 1,95583 BGN: Consilium ECOFIN (Iulio 2025), ECB, Banque de France, Parlamentum Europaeum (EPRS).
- Relationes convergentiae diei 24 Iunii 2026 (Commissio Europaea et ECB): valores referentiae 2,7% (inflatio) et 5,1% (usurae longi temporis); Cechia et Suecia tria ex quattuor criteriis implent; Romania: inflatio 8,4%, usurae 6,7%, deficit 7,9% PIB anno 2025, debitum 59,3% (praevisio 63,4% anno 2027), extra ERM II.
- Incolae: Eurostat, `tps00001`, 1 Ianuarii 2025 (zona euronis, XXI civitates: 358,7 miliones), praeter DE, EE, ES, FI, FR, LV, MT, NL, LU, die 2 Novembris 2026 substitutos (BE etiam a Statbel confirmata: 11 867 634) numeris officialibus nationalibus/Eurostat pro die 1 Ianuarii 2026 (Melita: exitus anni 2025); vide "Data et fontes" in applicatione.
- Flash Eurobarometer 583 (17 Aprilis – 4 Maii 2026): favor pro euro in Romania 65%, in Hungaria 80%.
- ECB, nuntius diei 23 Iulii 2026: decem proposita designationis pro novis nummis chartaceis; nuntius diei 23 Septembris 2026: inquisitio publica (23 Iulii – 21 Septembris) 9,96 miliones participum habuit, decisio finalis circa finem anni 2026 (probatum die 11.10.2026).
- Euro digitalis: suffragium commissionis ECON Parlamenti Europaei die 23 Iunii 2026 (nondum in plenaria).
- TAROM: primum Boeing 737 MAX die 12 Septembris 2026 acceptum (diurna aviationis).
- Praesidentia Eurogroup: Kyriakos Pierrakakis (mense Decembri 2025 electus).

## Limites et monita

- Ductor informativus, **non officialis**, sine valore iuridico; consilium financiale, iuridicum vel medicum non constituit et cum ECB, Commissione Europaea aliisve institutionibus nullum nexum habet.
- Data mutantur (pretia mutationis, pretia vectigalium, regulae itineris, horaria). Pro decisionibus fontes officiales proba.
- Areae civitatum, rationes TVA, horaria et durationes vectionis, numerus civitatum cum systematibus depositi restituendi et notitiae in sectionibus practicis cum uno fonte officiali iterum comparatae non sunt; eas ut indicativas tracta.
- Distantiae in linea recta sunt, non per viam.
- Calculator sumptuum mediocritatibus generalibus utitur, non pretiis veris.

## Usus locali / sine nexu

`index.html` deprome et in navigatro aperi; sine interrete operatur.

## Novae facultates (v1.1.0)

- **Quaestio per totum atlantem** (bottonus "Quaerere in textu pleno", FFF.search): congruentia sine diacriticis et parvorum errorum tolerans ("Maastrich" Maastricht invenit), cum saltu directo ad sectionem; textum ex quaestione indicis assumit. Nullum rete.
- **Lectio sectionis voce alta** (FFF.tts), cum electione vocis.
- Instrumentum commune (core, label, bundle, tts, search): titulus versionis, exemplar subsidiarium .fff.json.
- Novi textus in omnibus linguis applicationis sunt (hu/de inclusis ubi systema i18n exstat); versiones machinales a loquentibus nativis non probatae sunt.
- Probationes: `tests/fff-r8.test.mjs` (rete obstructum, axe 0 violationes ad 1280 et 360 px, etiam cum dialogo quaestionis aperto).

## Historia / Index mutationum

Index mutationum plenus: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (prior: v2.0.1)
- Data: incolae Franciae ad ~68,6 miliones correcti (Eurostat + INSEE); discrepantia Portugalliae documentata, non mutata; nota "Data et fontes" in 8 linguis renovata (non-RO/EN ut versio machinalis notatae); nova probatio `tests/date-surse.test.mjs`.

### 2.0.1 — 2026-10-27 (prior: v2.0.0)
- Textus: descriptio amplificata (meta, tessera socialis, `app.json`), sectio "Data et fontes" in pede paginae in 8 linguis, Bulgaria cum nuntio ECB diei 1 Ianuarii 2026 iterum comparata.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: areae tactus et magnitudo textus minima; areae tactus/textus correctae

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iterationes, protectio contra clickjacking

### 1.2.3 — 2026-10-22
- Accessibilitas: campi terrae, diei et importationis diarii itineris nunc nomina habent a lectoribus tabulae enuntiata (omnes 8 linguae).
- Telephonum mobile: textus, tessellae et capita tabularum in tabulis angustis minimum 12 px sunt; bottonus versionis aream tactus maiorem habet.

### 1.2.2 — 2026-10-22
- Textus Romanicus reliquus in aliis linguis correctus: duo tituli sectionum (nova series nummorum chartaceorum, ratio europaea assecurationis depositorum) et duae lineae pedis paginae nunc translati sunt.

### 14 Octobris 2026 (v1.1.0)
- Novum: quaestio localis per totum atlantem, lectio sectionis voce alta, instrumentum commune, probationes.

### 1.0.0 — 12 Octobris 2026
- Versio et dies novissimae renovationis in applicatione ostenduntur (pes paginae).

### 11.10.2026 (tertia renovatio) — 11 Octobris 2026
- Quaestionarium: eventus quaestiones false responsas ("Recensenda") cum responsione recta et explicatione enumerat et solas eas iterum tentari sinit (omnia in memoria paginae manent).

### 11.10.2026 (secunda renovatio) — 11 Octobris 2026
- Nexus directi ad sectiones per `#id`, cum Retro/Porro operantibus et titulo paginae renovato (sine repositione locali).
- Thema clarum systematis prima apertione observatur; stilus impressionis pro sectione praesenti; compendium "/" pro quaestione indicis.

### 11.10.2026 — 11 Octobris 2026
- Accessibilitas: titulus h1 (AGORA), caput semanticum pro vecte mobili; probatio axe sine violationibus.
- Renovatio: inquisitio ECB de novis nummis chartaceis finita est (21 Septembris 2026, 9,96 miliones participum; decisio finalis circa finem anni 2026; circulatio ab annis 2030).

## Licentia

Licentia nondum declarata est.

## Auctor

Alexio — Alexandru-Ionuț Chiuță, contactus: alexio@trom.tf

## Summarium

AGORA est atlas zonae euronis in uno tabulario, sine nexu, lingua Romanica (XXI socii ex quo Bulgaria die 1 Ianuarii 2026 accessit): historia, institutiones, profila terrarum, Romania et euro, et ductor viatorum, cum tabula tessellarum, quaestionario, glossario et parvis calculatoribus localibus. Nulla repositio, nullae petitiones retiales, nullae permissiones; diarium itineris in memoria vivit et ut JSON exportari/importari potest. Res principales die 8 Octobris 2026 cum fontibus ECB, Commissionis Europaeae et Eurostat iterum probatae sunt; reliquum contentum informativum est. Licentia nondum declarata.
