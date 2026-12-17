# AGORA — Atlas strefy euro

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · [Türkçe](README.tr.md) · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · **Polski** · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Wersja:** 2.2.3 · **Ostatnia aktualizacja:** 22.11.2026

**Status:** stabilna · **Offline:** pełny (brak żądań sieciowych; linki zewnętrzne otwierają się dopiero po kliknięciu)

Języki interfejsu: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Przewodnik offline w jednym pliku HTML po strefie euro: historia, instytucje, 21 państw członkowskich, Rumunia i euro, a także praktyczny poradnik dla podróżnych. Osobisty, informacyjny, nieoficjalny projekt.

**Aplikacja online:** https://chiuta.github.io/AGORA/

**Nowość w wersji 2.0.0:** *Porównywarka państw* — porównaj 21 państw strefy euro według wskaźników własnych aplikacji (liczba ludności, powierzchnia, obliczona gęstość zaludnienia, rok przyjęcia euro, liczba lat w strefie euro) lub według własnych wskaźników ze źródłem i datą, które wpiszesz; nakładany słupkowy wykres dwóch wskaźników, scenariusze „co by było, gdyby” (zmiana procentowa → pozycja i udział) oraz eksport do CSV. Nie są dodawane żadne nowe dane makroekonomiczne: używane są wyłącznie wartości już zawarte w aplikacji lub wpisane przez użytkownika, a to, co wpiszesz, pozostaje na Twoim urządzeniu.

![Screenshot](screenshot.en.png)

## Dane i źródła (co zawiera atlas, z jakiego źródła, z jakiej daty)

- **Zakres:** strefa euro z **21 państwami**, **w tym Bułgarią** (członkiem od 1 stycznia 2026 r., kurs stały 1 EUR = 1,95583 lewa). Bułgaria jest już na liście państw, na mapie kafelkowej, w tabeli historii, w quizie i w sekcji o Rumunii; ponownie sprawdzono 27 października 2026 r.
- **Źródło dla Bułgarii:** komunikat prasowy EBC z 1 stycznia 2026 r. (ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html), odczytany 27 października 2026 r.: euro wchodzi do obiegu w Bułgarii 1 stycznia 2026 r., 21. państwo, kurs 1,95583 lewa za euro (decyzja z lipca 2025 r.).
- **Pozostałe dane:** bazowa liczba ludności z Eurostatu (tabela `tps00001`, stan na 1 stycznia 2025 r.), częściowo zastąpiona danymi krajowymi 2 listopada 2026 r. (patrz niżej; różnica dla Francji ~69,1 wobec ~68,6 mln wynika z innej daty odniesienia i zakresu: INSEE liczy na 1 stycznia 2026 r. i uwzględnia Majottę); kluczowe fakty z EBC, Komisji Europejskiej i Eurostatu, sprawdzone przez autora **8 października 2026 r.** (patrz „Zweryfikowane źródła”). **Nie sprawdzono ponownie 27 października 2026 r.** (poza Bułgarią): przed podjęciem decyzji należy zweryfikować. Powierzchni i stawek VAT nigdy nie sprawdzono w jednym oficjalnym źródle.
- **Korekta z 27 października 2026 r. (dla Francji zastąpiona aktualizacją z 2 listopada):** liczbę ludności Francji zmieniono z ~68,9 na ~68,6 mln (Eurostat 68 635 900 i INSEE 68 606 000, oba na 1 stycznia 2025 r.). **Portugalia** (~11,4 mln) pozostaje bez zmian: Eurostat (lipiec 2025 r.) podaje ~10,75 mln, natomiast INE później zrewidował dane do ~11,4 mln; źródła są sprzeczne, więc pozostaje oznaczona „do weryfikacji”. Powierzchnie i VAT pozostają niezweryfikowane.
- **Gdzie widoczne w aplikacji:** stopka, „Dane i źródła” (8 języków).

## Czym jest

AGORA gromadzi w 59 sekcjach (menu po lewej; ☰ na telefonie) objaśnienia dotyczące wspólnej waluty: od prekursorów monetarnych i traktatu z Maastricht, przez EBC, Eurogrupę, EMS, kryteria konwergencji, Rumunię i euro, aż po prawa podróżnych w UE i praktyczny przewodnik. Kluczowe fakty sprawdzono ponownie **8 października 2026 r.**, a ankietę EBC dotyczącą banknotów **11 października 2026 r.** (patrz „Zweryfikowane źródła”); pozostały tekst ma charakter informacyjny i może ulec zmianie.

## Funkcje

Zweryfikowano w kodzie:
- Mapa kafelkowa państw (strefa euro, UE poza strefą, mikropaństwa, jednostronne używanie) z panelem szczegółów po kliknięciu; filtrowana lista państw według fali przystąpienia.
- Wyszukiwanie w menu (bez względu na znaki diakrytyczne; Enter otwiera profil kraju) i w słowniczku (33 hasła).
- Quiz z 28 pytaniami, w losowej kolejności (Fisher–Yates), z objaśnieniami; na końcu pojawia się lista „Do powtórki” (pytania z błędną odpowiedzią, z poprawną odpowiedzią i objaśnieniem) oraz przycisk „Powtórz tylko błędne pytania”.
- Lokalne kalkulatory: przelicznik lej–euro z ręcznie wpisanym kursem, odległość w linii prostej między stolicami (haversine), budżet podróży, rekomendacje celów podróży, generator listy rzeczy do spakowania.
- Dziennik podróżnika: przechowywany tylko w pamięci strony; można go wyeksportować/zaimportować jako plik JSON (przy imporcie weryfikowane są kraje, daty i długość notatki).
- Przełącznik trybu dziennego/nocnego; przy pierwszym otwarciu uwzględniana jest systemowa preferencja jasnego motywu.
- Bezpośrednie linki do sekcji (`#state-membre`) oraz przyciski Wstecz/Dalej przeglądarki; skrót „/” otwiera wyszukiwanie w menu; wydruk (Ctrl+P) obejmuje bieżącą sekcję, bez menu.

## Instrukcja użytkownika

1. Wybierz sekcję z menu po lewej (na telefonie naciśnij ☰); można szukać po tytule lub po kraju.
2. W „Mapie interaktywnej” naciśnij mały kafelek, aby zobaczyć profil kraju; „Zamknij ✕” go ukrywa.
3. W „Profilach krajów” filtruj według fali przystąpienia i naciśnij kraj.
4. W „Przeliczniku ręcznym” wpisz samodzielnie kurs dnia (na przykład z bnr.ro) i kwotę; atlas nie pobiera kursów z internetu.
5. W „Quizie” odpowiadaj na pytania; na końcu przeglądasz błędne pytania i możesz powtórzyć tylko je; „Zacznij od nowa” uruchamia cały quiz od początku.
6. W „Dzienniku podróżnika” dodawaj odwiedziny; aby je zachować, użyj „Eksport (.json)”, a później „Import (.json)”.

## Prywatność i sieć

- **Przechowywanie:** nie używa `localStorage`, `sessionStorage`, IndexedDB ani plików cookie. Dziennik i wyniki kalkulatorów znikają po ponownym załadowaniu strony, chyba że wyeksportujesz dziennik.
- **Sieć:** nie wykonuje żadnych żądań sieciowych (brak `fetch`, skryptów, czcionek ani zewnętrznych obrazów). Polityka CSP na stronie blokuje połączenia zewnętrzne.
- **Linki zewnętrzne** (otwierane tylko po kliknięciu, w nowej karcie, z `rel=noopener`; wysyłanie referera jest wyłączone): strony przewoźników kolejowych (oebb.at, belgiantrain.be, bdz.bg, hzpp.hr, elron.ee, vr.fi, sncf-connect.com, bahn.de, hellenictrain.gr, irishrail.ie, trenitalia.com, vivi.lv, ltglink.lt, cfl.lu, ns.nl, cp.pt, zssk.sk, potniski.sz.si, renfe.com), interrail.com, thetrainline.com, omio.com, flixbus.com, mae.ro, econsulat.ro, cardeuropean.ro, chiuta.github.io oraz trom.tf. Wzmianki o usługach komercyjnych (kolej, fintech) mają charakter informacyjny, nie są rekomendacjami.
- **Uprawnienia:** nie żąda żadnego uprawnienia przeglądarki.
- Nie ma konta, telemetrii ani analizy ruchu.

## Zweryfikowane źródła (8 października 2026 r.)

- Bułgaria — członek strefy euro od 1 stycznia 2026 r., 21. państwo, kurs stały 1 EUR = 1,95583 BGN: Rada ECOFIN (lipiec 2025 r.), EBC, Banque de France, Parlament Europejski (EPRS).
- Sprawozdania o konwergencji z 24 czerwca 2026 r. (Komisja Europejska i EBC): wartości referencyjne 2,7% (inflacja) i 5,1% (długoterminowe stopy procentowe); Czechy i Szwecja spełniają trzy z czterech kryteriów; Rumunia: inflacja 8,4%, stopy procentowe 6,7%, deficyt 7,9% PKB w 2025 r., dług 59,3% (prognoza 63,4% w 2027 r.), poza ERM II.
- Liczba ludności: Eurostat, `tps00001`, 1 stycznia 2025 r. (strefa euro, 21 państw: 358,7 mln), z wyjątkiem DE, EE, ES, FI, FR, LV, MT, NL, LU, zastąpionych 2 listopada 2026 r. (BE potwierdzone również przez Statbel: 11 867 634) oficjalnymi danymi krajowymi/Eurostatu na 1 stycznia 2026 r. (Malta: koniec 2025 r.); patrz „Dane i źródła” w aplikacji.
- Flash Eurobarometr 583 (17 kwietnia – 4 maja 2026 r.): poparcie dla euro w Rumunii 65%, na Węgrzech 80%.
- EBC, komunikat prasowy z 23 lipca 2026 r.: dziesięć propozycji projektów nowych banknotów; komunikat prasowy z 23 września 2026 r.: w ankiecie publicznej (23 lipca – 21 września) wzięło udział 9,96 mln uczestników, ostateczna decyzja około końca 2026 r. (zweryfikowano 11.10.2026).
- Cyfrowe euro: głosowanie komisji ECON Parlamentu Europejskiego 23 czerwca 2026 r. (jeszcze nie na posiedzeniu plenarnym).
- TAROM: pierwszy Boeing 737 MAX przejęty 12 września 2026 r. (prasa lotnicza).
- Przewodniczący Eurogrupy: Kyriakos Pierrakakis (wybrany w grudniu 2025 r.).

## Ograniczenia i ostrzeżenia

- Przewodnik informacyjny, **nieoficjalny**, bez mocy prawnej; nie stanowi porady finansowej, prawnej ani medycznej i nie ma żadnego związku z EBC, Komisją Europejską ani innymi instytucjami.
- Dane się zmieniają (kursy walut, ceny biletów, przepisy podróżne, rozkłady jazdy). Przy podejmowaniu decyzji sprawdzaj oficjalne źródła.
- Powierzchni państw, stawek VAT, rozkładów jazdy i czasów przejazdu, liczby państw z systemami kaucyjnymi oraz informacji w sekcjach praktycznych nie sprawdzono ponownie w jednym oficjalnym źródle; traktuj je orientacyjnie.
- Odległości są podane w linii prostej, nie drogą.
- Kalkulator budżetu używa ogólnych średnich, nie rzeczywistych cen.

## Uruchamianie lokalne / offline

Pobierz `index.html` i otwórz go w przeglądarce; działa bez internetu.

## Nowe funkcje (v1.1.0)

- **Wyszukiwanie w całym atlasie** (przycisk „Szukaj w pełnym tekście”, FFF.search): dopasowanie bez znaków diakrytycznych i tolerujące drobne literówki („Maastrich” znajduje Maastricht), z bezpośrednim przejściem do sekcji; przejmuje tekst z wyszukiwania w menu. Bez sieci.
- **Czytanie sekcji na głos** (FFF.tts), z wyborem głosu.
- Wspólny zestaw (core, label, bundle, tts, search): etykieta wersji, kopia zapasowa .fff.json.
- Nowe teksty są we wszystkich językach aplikacji (w tym hu/de tam, gdzie istnieje system i18n); tłumaczenia maszynowe nie są weryfikowane przez rodzimych użytkowników języka.
- Testy: `tests/fff-r8.test.mjs` (sieć zablokowana, axe 0 naruszeń przy 1280 i 360 px, także z otwartym oknem wyszukiwania).

## Historia / Dziennik zmian

Pełny dziennik zmian: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (poprzednia: v2.0.1)
- Dane: liczba ludności Francji poprawiona na ~68,6 mln (Eurostat + INSEE); sprzeczność dla Portugalii udokumentowana, bez zmian; notatka „Dane i źródła” zaktualizowana w 8 językach (inne niż RO/EN oznaczone jako tłumaczenie maszynowe); nowy test `tests/date-surse.test.mjs`.

### 2.0.1 — 2026-10-27 (poprzednia: v2.0.0)
- Teksty: rozszerzony opis (meta, karta społecznościowa, `app.json`), blok „Dane i źródła” w stopce w 8 językach, Bułgaria sprawdzona ponownie z komunikatem prasowym EBC z 1 stycznia 2026 r.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: obszary dotykowe i minimalny rozmiar tekstu; poprawiono obszary dotykowe/tekst

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600 000 iteracji, ochrona przed clickjackingiem

### 1.2.3 — 2026-10-22
- Dostępność: pola kraju, daty i importu w dzienniku podróżnika mają teraz nazwy odczytywane przez czytniki ekranu (wszystkie 8 języków).
- Mobilnie: tekst, kafelki i nagłówki tabel mają na wąskich ekranach co najmniej 12 px; przycisk wersji ma większy obszar dotykowy.

### 1.2.2 — 2026-10-22
- Poprawiono pozostały rumuński tekst w innych językach: dwa nagłówki sekcji (nowa seria banknotów, europejski system gwarantowania depozytów) i dwa wiersze stopki są teraz przetłumaczone.

### 14 października 2026 (v1.1.0)
- Nowość: lokalne wyszukiwanie w całym atlasie, czytanie sekcji na głos, wspólny zestaw, testy.

### 1.0.0 — 12 października 2026
- Wersja i data ostatniej aktualizacji są wyświetlane w aplikacji (stopka).

### 11.10.2026 (trzecia aktualizacja) — 11 października 2026
- Quiz: wynik wymienia błędnie odpowiedziane pytania („Do powtórki”) z poprawną odpowiedzią i objaśnieniem oraz pozwala powtórzyć tylko je (wszystko pozostaje w pamięci strony).

### 11.10.2026 (druga aktualizacja) — 11 października 2026
- Bezpośrednie linki do sekcji przez `#id`, z działającymi przyciskami Wstecz/Dalej i zaktualizowanym tytułem strony (bez lokalnego przechowywania).
- Przy pierwszym otwarciu uwzględniany jest jasny motyw systemu; styl wydruku bieżącej sekcji; skrót „/” do wyszukiwania w menu.

### 11.10.2026 — 11 października 2026
- Dostępność: nagłówek h1 (AGORA), semantyczny nagłówek dla paska mobilnego; kontrola axe bez naruszeń.
- Aktualizacja: ankieta EBC dotycząca nowych banknotów zakończona (21 września 2026 r., 9,96 mln uczestników; ostateczna decyzja około końca 2026 r.; obieg od lat 30.).

## Licencja

Licencja nie została jeszcze określona.

## Autor

Alexio — Alexandru-Ionuț Chiuță, kontakt: alexio@trom.tf

## Podsumowanie

AGORA to jednoplikowy, offline'owy atlas strefy euro w języku rumuńskim (21 członków od przystąpienia Bułgarii 1 stycznia 2026 r.): historia, instytucje, profile krajów, Rumunia i euro oraz przewodnik dla podróżnych, z mapą kafelkową, quizem, słowniczkiem i małymi lokalnymi kalkulatorami. Bez przechowywania danych, bez żądań sieciowych, bez uprawnień; dziennik podróży istnieje w pamięci i można go eksportować/importować jako JSON. Kluczowe fakty sprawdzono ponownie 8 października 2026 r. w źródłach EBC, Komisji Europejskiej i Eurostatu; pozostała treść ma charakter informacyjny. Licencja nie została jeszcze określona.
