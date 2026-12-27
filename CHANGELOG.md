# Jurnal de modificări — AGORA

## 2.3.2 — 2026-12-27

- Repară: limita de alcool la volan este 0,5‰, nu 0,05‰ (toate cele 8 limbi)
- fff-kit 1.8.5: bara de zoom nu mai acoperă controale; anularea importului și sincronizarea nu mai pierd date.

## 2.3.1 — 2026-12-27

- «Șterge datele aplicației» golește acum și istoricul (instantaneele locale): la ștergerea cu reîncărcare, datele șterse rămâneau în „mașina timpului” (fff-kit 1.8.4). Dacă ai șters datele înainte de această versiune, apasă butonul încă o dată.

## 2.3.0 — 2026-12-26

- Actualizare automată v2: bara „Este disponibilă o versiune nouă” apare în cele 8 limbi ale interfeței, versiunea nouă se caută la deschidere și la revenirea în filă, iar orice republicare a paginii (nu doar schimbarea numărului de versiune) e detectată; pagina se reîncarcă doar după „Actualizează”.

## 2.2.5 — 2026-12-13

Audit adversarial din 13 decembrie 2026.

- SEO: `<link rel="canonical">`, Open Graph și Twitter Card completate (adresă, imagine, limbă), JSON-LD cu autor, licență și limbile interfeței, `<meta name="referrer">` unde lipsea, `robots.txt` și `sitemap.xml`. Blocul stă imediat după `<meta charset>`.

## 2.2.4 — 2026-11-30

fff-kit 1.8.2 + fff-texturi 1.2.0: bara de distribuire strânsă implicit pe orice ecran; «Buy Me a Coffee» apare după câteva minute de utilizare activă, fără să acopere alte elemente; contrast garantat (WCAG) pentru textul de pe texturile fractale.

## 2.2.3 — 2026-11-20

- fff-kit 1.8.1: când `localStorage`/`sessionStorage` aruncă sau lipsesc (cookie-uri și date de site blocate, WebView fără stocare, `<iframe sandbox>`), kitul pune în loc o stocare în memorie, iar pagina pornește în loc să se oprească; datele nu se păstrează după închiderea paginii
- fff-kit 1.8.1: ghidajul care mărește controalele mici la 44 px măsoară acum și lățimea corpului paginii și a părintelui, deci un rând de butoane nu mai poate ieși din ecran (grupul rămâne neatins când mărirea l-ar depăși)

## 2.2.2 — 2026-11-17

- Compatibilitate cu browsere mai vechi (Chrome/Edge 55+, Firefox 52+, Safari 10.1+/iOS 10.3+): kitul 1.8.0 aduce stratul de compatibilitate (rezerve pentru API-urile care lipsesc în motoarele vechi), iar sintaxa JavaScript mai nouă decât ES2017 a fost înlocuită cu forme echivalente acolo unde exista; expresiile regulate noi și `import()` trec prin rezerve. Fără modificări de funcționalitate intenționate. Verificat cu parser ES2017 și într-un motor vechi simulat, nu pe dispozitive reale.

## 2.2.1 — 2026-11-15

- Nou: butoane de distribuire pe rețele sociale (vertical, pe marginea din stânga; fără scripturi externe, doar linkuri deschise la clic); bara de zoom cu lupă și „potrivire ecran” revine pe marginea din dreapta, centrată pe verticală; corectat afișarea suprapusă la zoom mare (panourile cu înălțimi în vh/vw nu mai ies din ecran).

## 2.2.0 — 2026-11-15

- Nou: accesibilitate pe toate ecranele — butonul „Aa” (mărimea textului, contrast ridicat, fără animații, text lizibil, linkuri subliniate, citire cu voce), săgeata „Înapoi sus” și „Sari la conținut”; fereastra se potrivește mereu ecranului; zoom-ul cu lupă și „potrivire ecran” stau acum pe marginea din stânga (fff-kit 1.6.0).

## 2.1.12 — 2026-11-15

- Nou: texturi fractale hiper-detaliate (fff-texturi 1.1.2) — fundalul și suprafețele mari (carduri, panouri, antete, butoane; filele și dialogurile ascunse la încărcare, când se deschid) primesc un material generat local (WebGL2, fără rețea și fără imagini), care se repetă fără cusătură; culorile aplicației rămân ale ei. Se oprește din dialogul „Transparență” sau cu `?notex=1`.

## 2.1.5 — 2026-11-03

Etapa 7: textul „Date și surse” (z7, 8 limbi) și README spun acum clar că populațiile de bază sunt Eurostat tps00001 (1 ian. 2025), în parte înlocuite cu cifre naționale; diferența Franței (~69,1 vs ~68,6 mil.) vine din data și aria de referință (INSEE, 1 ian. 2026, cu Mayotte), nu dintr-o eroare.

## 2.1.4 — 2026-11-03

Etapa 4: cifrele din comparator marcate verificat / nepotrivit / neverificat după reproducerile primite (plic claim/repro)

## 2.1.1 — 2026-11-02 (reîmprospătare kit)

- Nou (kit): **Sincronizare între dispozitive** (`FFF.sync`) — în dialogul «Transparență» (clic pe versiune → Copie de siguranță): conectezi două dispozitive direct (WebRTC, cod/QR, fără server și fără cont) și își schimbă datele aplicației; cea mai recentă valoare câștigă, secretele (chei API, parole) nu se trimit, ștergerile nu se propagă. Aplicarea trece prin importul kitului (confirmare, chei permise, rollback).
- Nou (kit): **Istoric local — «mașina timpului»** (`FFF.history`) — instantanee automate ale datelor (IndexedDB, fără secrete), diferență față de starea curentă și restaurare reversibilă; «Șterge datele aplicației» șterge și istoricul.
- Module adăugate: `qr`, `p2p`, `sync`, `history` (+~140 KB). Versiunea aplicației nu se schimbă.

## 2.1.1 — 2026-11-02

Actualizare surse (2026-11-02).

- Euro digital: nota din secțiunea „Euro digital” (8 limbi) spunea că votul ECON din 23 iunie 2026 „nu e încă un vot în plen". Actualizat: pe 9 iulie 2026 plenul Parlamentului European a confirmat mandatul de negociere (416 pentru, 169 împotrivă, 22 abțineri), iar negocierile cu statele membre au început (Brussels Signal, Sofia Globe; obiectiv declarat: acord până la finele lui 2026, pilot BCE în 2027, disponibilitate în 2029).
- Populații (2 noiembrie 2026): DE ~83,5 (Destatis), EE ~1,36 (Statistics Estonia), ES ~49,6 (INE), FI ~5,7 (Statistics Finland), FR ~69,1 (INSEE), LV ~1,85 (CSB), MT ~588 mii (NSO, sfârșit 2025) actualizate la cifre oficiale pentru 1 ianuarie 2026; PT ~11,4 mil. confirmat de INE (11.424.031 la 31.12.2025); AT, BG, IT neschimbate la rotunjire; BE, CY, HR, GR, IE, LT, LU, NL, SK, SI rămân la 1 ianuarie 2025 (cifre 2026 neconfirmate din sursă oficială). Nota „Date și surse” actualizată în 8 limbi.
- Populații, a doua rundă (2 noiembrie 2026): NL ~18,1 mil. (CBS, StatLine 85384NED: 18.130.208 la 1.1.2026; înainte ~18,0) și LU ~691 mii (STATEC: 690.959 la 1.1.2026; înainte ~682 mii) actualizate; BE confirmat de Statbel (11.867.634 la 1.1.2026), neschimbat la rotunjire (~11,9 mil.). CY, HR, GR, IE, LT, SK, SI rămân la 1 ianuarie 2025 (cifre 2026 neconfirmate direct de la institutul național; Eurostat indică pentru CY ~997 mii și LU ~691 mii la 1.1.2026, conform presei). Nota „Date și surse” actualizată în 8 limbi.
- Verificate fără modificări: calendarul noii serii de bancnote (sondaj 23 iulie – 21 septembrie 2026, decizia Consiliului guvernatorilor în jurul finelui lui 2026; ecb.europa.eu).
- Neverificate (rămân „de verificat"): populațiile (situația la 1 ianuarie 2025; Eurostat a publicat date la 1 ianuarie 2026 pe 10 iulie 2026, dar tabelul complet pe țări nu a putut fi consultat), suprafețe, TVA, linkurile către operatorii feroviari.

## 2.1.0 — 2026-10-27

Anterior: v2.0.1. Recenzie 2 (2026-10-27).

- Date: populația Franței corectată de la ~68,9 la ~68,6 mil. (Eurostat 68.635.900 și INSEE 68.606.000, 1 ianuarie 2025).
- Portugalia (~11,4 mil.) NU a fost modificată: Eurostat (iulie 2025) ~10,75 mil. vs. INE revizuit ~11,4 mil. Conflict de surse, rămâne „de verificat”.
- Nota „Date și surse” (`z7`) actualizată în 8 limbi; limbile în afară de RO/EN sunt marcate „traducere automată”.
- Test nou `tests/date-surse.test.mjs`.
- Neverificabile (rămân „de verificat”): suprafețe, rate TVA.

## 2.0.1 — 2026-10-27

Anterior: v2.0.0. Recenzie 2026-10-27 (doar texte; logica aplicației nu s-a schimbat).

- Descriere extinsă (meta description, og:description, `fff-info`, `app.json`): ce conține atlasul (21 de state, cu Bulgaria), sursele (BCE, Comisia Europeană, Eurostat) și datele de verificare (8 octombrie 2026; Bulgaria reverificată la 27 octombrie 2026).
- Bloc nou „Date și surse” în subsolul aplicației, în cele 8 limbi (chei `z5`–`z8`): Bulgaria cu sursa (comunicatul BCE din 1 ianuarie 2026), sursa populațiilor (Eurostat `tps00001`, 1 ianuarie 2025), ce nu a fost reverificat și limitele comparatorului.
- Verificare: Bulgaria (zona euro din 1 ianuarie 2026, al 21-lea stat, 1 EUR = 1,95583 leva) confirmată în comunicatul BCE din 1 ianuarie 2026. Bulgaria era deja inclusă în aplicație.
- README (EN/RO): „Stare: stabil”, „Offline: complet”, secțiunea „Date și surse”.
- Hash-ul CSP al scriptului principal recalculat (dicționarul i18n s-a extins); versiunea aliniată în `app.json`, `fff-info`, `sw.js`, subsol.

Nu s-a modificat nicio dată de țară fără sursă. Neverificat acum (marcat „de verificat” în aplicație și README): populațiile (Eurostat `tps00001`), suprafețele, ratele TVA — verificate de autor la 8 octombrie 2026, nereverificate la 27 octombrie 2026 (API-ul Eurostat nu a fost accesibil din mediul de lucru).
