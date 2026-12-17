# AGORA — Avro Bölgesi Atlası

[English](README.md) · [Română](README.ro.md) · [Français](README.fr.md) · [Italiano](README.it.md) · [Español](README.es.md) · [Português](README.pt.md) · [Deutsch](README.de.md) · [Magyar](README.hu.md) · [Українська](README.uk.md) · [Romani čhib](README.rmy.md) · **Türkçe** · [Qırımtatarca](README.crh.md) · [Русский](README.ru.md) · [Српски](README.sr.md) · [Slovenčina](README.sk.md) · [Български](README.bg.md) · [Hrvatski](README.hr.md) · [Ελληνικά](README.el.md) · [ייִדיש](README.yi.md) · [Čeština](README.cs.md) · [Polski](README.pl.md) · [Հայերեն](README.hy.md) · [Русиньскый язык](README.rue.md) · [Shqip](README.sq.md) · [Македонски](README.mk.md) · [Esperanto](README.eo.md) · [Latina](README.la.md)

**Sürüm:** 2.2.3 · **Son güncelleme:** 2026-11-22

**Durum:** kararlı · **Çevrimdışı:** tam (ağ isteği yok; harici bağlantılar yalnızca tıklandığında açılır)

Arayüz dilleri: **Română, English, Français, Italiano, Español, Português (PT), Deutsch, Magyar**

Avro bölgesine dair tek bir HTML dosyasında çevrimdışı bir rehber: tarih, kurumlar, 21 üye devlet, Romanya ve avro, ayrıca gezginler için pratik bir kılavuz. Kişisel, bilgilendirici, resmî olmayan bir proje.

**Canlı uygulama:** https://chiuta.github.io/AGORA/

**2.0.0 sürümünde yeni:** *Devlet karşılaştırıcı* — 21 avro bölgesi devletini uygulamanın kendi göstergelerine (nüfus, yüzölçümü, hesaplanan yoğunluk, avroya geçiş yılı, avro bölgesinde geçen yıl sayısı) veya kaynağını ve tarihini sizin girdiğiniz kendi göstergelerinize göre karşılaştırın; iki göstergeli üst üste bindirilmiş çubuk grafik, "ya şöyle olsaydı" senaryoları (yüzde değişim → sıralama ve pay) ve CSV dışa aktarma. Yeni makroekonomik veri eklenmemiştir: yalnızca uygulamada zaten bulunan veya kullanıcı tarafından girilen değerler kullanılır ve girdiğiniz veriler cihazınızda kalır.

![Ekran görüntüsü](screenshot.en.png)

## Veriler ve kaynaklar (atlas neleri içerir, hangi kaynaktan, hangi tarihte)

- **Kapsam:** **21 devletli** avro bölgesi, **Bulgaristan dahil** (1 Ocak 2026'dan itibaren üye, sabit kur 1 EUR = 1,95583 leva). Bulgaristan devlet listesinde, kutucuk haritasında, tarih tablosunda, sınavda ve Romanya bölümünde zaten yer almaktadır; 27 Ekim 2026'da yeniden kontrol edilmiştir.
- **Bulgaristan için kaynak:** AMB'nin 1 Ocak 2026 tarihli basın bildirisi (ecb.europa.eu/press/pr/date/2026/html/ecb.pr260101~c830245e42.en.html), 27 Ekim 2026'da okunmuştur: avro, 1 Ocak 2026'da Bulgaristan'da dolaşıma girmektedir, 21. devlet, kur avro başına 1,95583 leva (Temmuz 2025 kararı).
- **Diğer veriler:** Eurostat'tan temel nüfuslar (`tps00001` tablosu, 1 Ocak 2025 durumu), 2 Kasım 2026'da kısmen ulusal rakamlarla değiştirilmiştir (aşağıya bakın; Fransa için ~69,1 ile ~68,6 milyon arasındaki fark, referans tarihi ve kapsam farkıdır: INSEE 1 Ocak 2026'yı sayar ve Mayotte'u içerir); AMB, Avrupa Komisyonu ve Eurostat'tan temel bilgiler, yazar tarafından **8 Ekim 2026'da** kontrol edilmiştir ("Doğrulanan kaynaklar" bölümüne bakın). **27 Ekim 2026'da yeniden kontrol edilmemiştir** (Bulgaristan hariç): kararlardan önce doğrulanmalıdır. Yüzölçümleri ve KDV oranları hiçbir zaman tek bir resmî kaynakla karşılaştırılmamıştır.
- **27 Ekim 2026 tarihli düzeltme (Fransa için 2 Kasım güncellemesiyle geçersiz kılınmıştır):** Fransa'nın nüfusu ~68,9 milyondan ~68,6 milyona değiştirilmiştir (Eurostat 68.635.900 ve INSEE 68.606.000, her ikisi de 1 Ocak 2025 itibarıyla). **Portekiz** (~11,4 milyon) değiştirilmemiştir: Eurostat (Temmuz 2025) ~10,75 milyon verirken INE daha sonra bunu ~11,4 milyona revize etmiştir; kaynaklar çelişmektedir, bu nedenle "doğrulanacak" olarak işaretli kalmaktadır. Yüzölçümleri ve KDV doğrulanmamış durumdadır.
- **Uygulamada nerede gösterilir:** alt bilgi, "Veriler ve kaynaklar" (8 dil).

## Nedir

AGORA, 59 bölümde (soldaki menü; mobilde ☰) tek para birimine dair açıklamaları bir araya getirir: parasal öncüllerden ve Maastricht Antlaşması'ndan AMB'ye, Euro Grubu'na, AİK'ye (ESM), yakınsama kriterlerine, Romanya ve avroya, gezginler için AB haklarına ve pratik bir kılavuza kadar. Temel bilgiler **8 Ekim 2026'da**, AMB banknot anketi ise **11 Ekim 2026'da** yeniden kontrol edilmiştir ("Doğrulanan kaynaklar" bölümüne bakın); metnin geri kalanı bilgilendirme amaçlıdır ve değişebilir.

## Özellikler

Kodda doğrulanmıştır:
- Devletlerin kutucuk haritası (avro bölgesi, bölge dışındaki AB, mikro devletler, tek taraflı kullanım), tıklamayla ayrıntı paneli; katılım dalgasına göre filtrelenebilir devlet listesi.
- Menüde (aksan işaretlerine duyarsız; Enter bir ülkenin profilini açar) ve sözlükte (33 terim) arama.
- Karışık sırayla (Fisher–Yates) 28 soruluk, açıklamalı sınav; sonunda bir "Gözden geçirilecekler" listesi (yanlış yanıtlanan sorular, doğru yanıt ve açıklamayla birlikte) ve "Yalnızca yanlış soruları yeniden dene" düğmesi görünür.
- Yerel hesaplayıcılar: elle girilen kurla ley–avro çevirici, başkentler arası düz çizgi mesafe (haversine), gezi bütçesi, varış noktası önerici, bavul listesi oluşturucu.
- Gezgin günlüğü: yalnızca sayfanın belleğinde tutulur; JSON dosyası olarak dışa/içe aktarılabilir (içe aktarırken ülkeler, tarihler ve not uzunluğu doğrulanır).
- Gündüz/gece modu anahtarı; ilk açılışta açık tema için sistem tercihine uyulur.
- Bölümlere doğrudan bağlantılar (`#state-membre`) ve tarayıcının Geri/İleri düğmeleri; "/" kısayolu menü aramasını açar; yazdırma (Ctrl+P) menü olmadan geçerli bölümü çıkarır.

## Kullanım kılavuzu

1. Soldaki menüden bir bölüm seçin (mobilde ☰ düğmesine basın); başlığa veya ülkeye göre arama yapabilirsiniz.
2. "Etkileşimli harita"da, ülkenin profili için küçük bir kutucuğa basın; "Kapat ✕" onu gizler.
3. "Ülke profilleri"nde katılım dalgasına göre filtreleyin ve bir ülkeye basın.
4. "Elle çevirici"de günün kurunu (örneğin bnr.ro'dan) ve tutarı kendiniz girin; atlas kurları internetten çekmez.
5. "Sınav"da soruları yanıtlayın; sonunda yanlış soruları gözden geçirir ve yalnızca onları yeniden deneyebilirsiniz; "Baştan başla" tüm sınavı yeniden başlatır.
6. "Gezgin günlüğü"nde ziyaretler ekleyin; saklamak için "Dışa aktar (.json)" ve daha sonra "İçe aktar (.json)" kullanın.

## Gizlilik ve ağ

- **Depolama:** `localStorage`, `sessionStorage`, IndexedDB veya çerez kullanmaz. Günlük ve hesaplayıcıların sonuçları, günlüğü dışa aktarmazsanız sayfa yeniden yüklendiğinde kaybolur.
- **Ağ:** hiçbir ağ isteği yapmaz (`fetch`, betik, yazı tipi veya harici görüntü yok). Sayfadaki CSP ilkesi harici bağlantıları engeller.
- **Harici bağlantılar** (yalnızca tıklandığında, yeni sekmede, `rel=noopener` ile açılır; yönlendiren (referrer) bilgisinin gönderilmesi devre dışıdır): demiryolu işletmecilerinin web siteleri (oebb.at, belgiantrain.be, bdz.bg, hzpp.hr, elron.ee, vr.fi, sncf-connect.com, bahn.de, hellenictrain.gr, irishrail.ie, trenitalia.com, vivi.lv, ltglink.lt, cfl.lu, ns.nl, cp.pt, zssk.sk, potniski.sz.si, renfe.com), interrail.com, thetrainline.com, omio.com, flixbus.com, mae.ro, econsulat.ro, cardeuropean.ro, chiuta.github.io ve trom.tf. Ticari hizmetlere (demiryolu, fintech) yapılan atıflar bilgilendirme amaçlıdır, tavsiye değildir.
- **İzinler:** hiçbir tarayıcı izni istemez.
- Hesap, telemetri veya trafik analizi yoktur.

## Doğrulanan kaynaklar (8 Ekim 2026)

- Bulgaristan — 1 Ocak 2026'dan beri avro bölgesi üyesi, 21. devlet, sabit kur 1 EUR = 1,95583 BGN: ECOFIN Konseyi (Temmuz 2025), AMB, Fransa Merkez Bankası, Avrupa Parlamentosu (EPRS).
- 24 Haziran 2026 tarihli yakınsama raporları (Avrupa Komisyonu ve AMB): referans değerler %2,7 (enflasyon) ve %5,1 (uzun vadeli faiz oranları); Çekya ve İsveç dört kriterden üçünü karşılıyor; Romanya: enflasyon %8,4, faiz oranları %6,7, 2025'te GSYH'nin %7,9'u kadar açık, borç %59,3 (2027 için tahmin %63,4), ERM II dışında.
- Nüfuslar: Eurostat, `tps00001`, 1 Ocak 2025 (avro bölgesi, 21 devlet: 358,7 milyon); DE, EE, ES, FI, FR, LV, MT, NL, LU hariç, bunlar 2 Kasım 2026'da 1 Ocak 2026 (Malta: 2025 sonu) için resmî ulusal/Eurostat rakamlarıyla değiştirilmiştir (BE ayrıca Statbel tarafından da doğrulanmıştır: 11.867.634); uygulamadaki "Veriler ve kaynaklar" bölümüne bakın.
- Flash Eurobarometre 583 (17 Nisan – 4 Mayıs 2026): avroya destek Romanya'da %65, Macaristan'da %80.
- AMB, 23 Temmuz 2026 tarihli basın bildirisi: yeni banknotlar için on tasarım önerisi; 23 Eylül 2026 tarihli basın bildirisi: kamuoyu anketine (23 Temmuz – 21 Eylül) 9,96 milyon kişi katıldı, nihai karar 2026'nın sonlarında (11.10.2026'da doğrulandı).
- Dijital avro: Avrupa Parlamentosu ECON komitesinin 23 Haziran 2026 tarihli oylaması (henüz genel kurulda değil).
- TAROM: ilk Boeing 737 MAX 12 Eylül 2026'da teslim alındı (havacılık basını).
- Euro Grubu başkanlığı: Kyriakos Pierrakakis (Aralık 2025'te seçildi).

## Sınırlar ve uyarılar

- Bilgilendirme amaçlı, **resmî olmayan**, hukuki değeri bulunmayan bir rehber; mali, hukuki veya tıbbi tavsiye teşkil etmez ve AMB, Avrupa Komisyonu veya diğer kurumlarla hiçbir bağlantısı yoktur.
- Veriler değişir (döviz kurları, tarifeler, seyahat kuralları, saatler). Kararlar için resmî kaynakları kontrol edin.
- Devletlerin yüzölçümleri, KDV oranları, tarifeler ve ulaşım süreleri, depozitolu iade sistemi bulunan devletlerin sayısı ve pratik bölümlerdeki bilgiler tek bir resmî kaynakla yeniden karşılaştırılmamıştır; bunları yaklaşık değerler olarak değerlendirin.
- Mesafeler düz çizgi olarak verilmiştir, karayoluyla değil.
- Bütçe hesaplayıcı gerçek fiyatları değil, genel ortalamaları kullanır.

## Yerel olarak / çevrimdışı çalıştırma

`index.html` dosyasını indirin ve bir tarayıcıda açın; internet olmadan çalışır.

## Yeni özellikler (v1.1.0)

- **Tüm atlasta arama** ("Tam metinde ara" düğmesi, FFF.search): aksan işaretleri olmadan ve küçük yazım hatalarına toleranslı eşleştirme ("Maastrich" Maastricht'i bulur), bölüme doğrudan atlama; menü aramasındaki metni devralır. Ağ yok.
- **Bölümü sesli okuma** (FFF.tts), ses seçimiyle.
- Ortak takım (core, label, bundle, tts, search): sürüm etiketi, .fff.json yedeği.
- Yeni metinler uygulamanın tüm dillerinde mevcuttur (i18n sisteminin bulunduğu yerlerde hu/de dahil); makine çevirileri anadili konuşanlarca doğrulanmamıştır.
- Testler: `tests/fff-r8.test.mjs` (ağ engelli, 1280 ve 360 px'te axe 0 ihlal, arama iletişim kutusu açıkken de).

## Geçmiş / Değişiklik günlüğü

Tam değişiklik günlüğü: [`CHANGELOG.md`](CHANGELOG.md).

### 2.1.0 — 2026-10-27 (önceki: v2.0.1)
- Veri: Fransa nüfusu ~68,6 milyona düzeltildi (Eurostat + INSEE); Portekiz çelişkisi belgelendi, değiştirilmedi; "Veriler ve kaynaklar" notu 8 dilde güncellendi (RO/EN dışındakiler makine çevirisi olarak işaretlendi); yeni test `tests/date-surse.test.mjs`.

### 2.0.1 — 2026-10-27 (önceki: v2.0.0)
- Metinler: genişletilmiş açıklama (meta, sosyal kart, `app.json`), alt bilgide 8 dilde "Veriler ve kaynaklar" bloğu, Bulgaristan AMB'nin 1 Ocak 2026 tarihli basın bildirisiyle yeniden kontrol edildi.

### 1.2.5 — 2026-10-22
- fff-kit 1.1.4: dokunma hedefleri ve en küçük metin boyutu; dokunma hedefleri/metin düzeltildi

### 1.2.4 — 2026-10-22
- fff-kit 1.1.2: PBKDF2 600.000 yineleme, tıklama hırsızlığına (clickjacking) karşı koruma

### 1.2.3 — 2026-10-22
- Erişilebilirlik: gezi günlüğündeki ülke, tarih ve içe aktarma alanlarının artık ekran okuyucular tarafından seslendirilen adları var (8 dilin tamamı).
- Mobil: dar ekranlarda metin, kutucuklar ve tablo başlıkları en az 12 px'tir; sürüm düğmesinin dokunma hedefi daha büyüktür.

### 1.2.2 — 2026-10-22
- Diğer dillerde kalan Romence metin düzeltildi: iki bölüm başlığı (yeni banknot serisi, Avrupa mevduat sigortası sistemi) ve iki alt bilgi satırı artık çevrilmiştir.

### 14 Ekim 2026 (v1.1.0)
- Yeni: tüm atlasta yerel arama, bölümü sesli okuma, ortak takım, testler.

### 1.0.0 — 12 Ekim 2026
- Sürüm ve son güncelleme tarihi uygulamada gösterilir (alt bilgi).

### 11.10.2026 (üçüncü güncelleme) — 11 Ekim 2026
- Sınav: sonuç, yanlış yanıtlanan soruları ("Gözden geçirilecekler") doğru yanıt ve açıklamayla listeler ve yalnızca onların yeniden denenmesine izin verir (her şey sayfanın belleğinde kalır).

### 11.10.2026 (ikinci güncelleme) — 11 Ekim 2026
- `#id` aracılığıyla bölümlere doğrudan bağlantılar; Geri/İleri çalışır ve sayfa başlığı güncellenir (yerel depolama yok).
- İlk açılışta sistemin açık teması dikkate alınır; geçerli bölüm için yazdırma stili; menü araması için "/" kısayolu.

### 11.10.2026 — 11 Ekim 2026
- Erişilebilirlik: h1 başlığı (AGORA), mobil çubuk için anlamsal header; axe kontrolünde ihlal yok.
- Güncelleme: AMB'nin yeni banknotlara ilişkin anketi sona erdi (21 Eylül 2026, 9,96 milyon katılımcı; nihai karar 2026'nın sonlarında; dolaşım 2030'lu yıllardan itibaren).

## Lisans

Lisans henüz bildirilmemiştir.

## Yazar

Alexio — Alexandru-Ionuț Chiuță, iletişim: alexio@trom.tf

## Özet

AGORA, avro bölgesine ilişkin tek dosyalı, çevrimdışı, Romence bir atlastır (Bulgaristan'ın 1 Ocak 2026'da katılmasıyla 21 üye): tarih, kurumlar, ülke profilleri, Romanya ve avro ile bir gezgin rehberi; kutucuk haritası, sınav, sözlük ve küçük yerel hesaplayıcılar içerir. Depolama yok, ağ isteği yok, izin yok; gezi günlüğü bellekte yaşar ve JSON olarak dışa/içe aktarılabilir. Temel bilgiler 8 Ekim 2026'da AMB, Avrupa Komisyonu ve Eurostat kaynaklarıyla yeniden kontrol edilmiştir; diğer içerik bilgilendirme amaçlıdır. Lisans henüz bildirilmemiştir.
