# Çiftlik oyunu: tasarım defteri

Son güncelleme: 13 Aralık 2026. Akvaryum oyunu beklemede; şimdi çiftlik.
Çalışma şekli: oyunu bir anda yapmıyoruz. Her adımda fikir konuşuyoruz, Bekir seçiyor, sonra o parça yapılıyor.

## 0. Nerede kaldık (her oturumda güncellenir)
- **Durum (13.12.2026 16:20):** KONUŞMA AŞAMASI. Bekir "projeye dökmeden bol konuşalım, en son oyuna dökeriz" dedi. Kod yazılmıyor.
- Hazır olanlar: araştırma (`arastirmalar/2026-12-13-ciftlik-hayvancilik-koy-hayati.md`), 140+ soru (`sorular.html`, cevapları 3b'de, Claude karar verdi),
  110 geliştirme listesi (`GELISTIRMELER.md`).
- Bekir'in son istekleri: çok detaylı, gelişmiş, **arayüzü mükemmel** bir oyun; sevilmesi paradan önemli; ileride destek ajanları bağlanacak.
- Arayüz tarzı seçildi: **sıcak köy tarzı** (ahşap tabela butonlar, defter gibi menüler). Şimdi ekran ekran konuşuluyor.
- Ana ekran taslağı onaylandı (16:23): üstte ahşap tabela (TL, tarih/mevsim, saat, gece gaz lambası); altta 5 tahta düğme
  (Pazar, İnşa, Hayvanlarım, Depo, Köy) ve kırmızı mühür bildirimi; hayvana dokununca kayan kâğıt kart (portre, ad, yaş, huy, kalpler,
  ihtiyaçlar, Sev/Fırçala/Sağ); pazar eski alışveriş defteri (kurşun kalem, üstü çizilen fiyatlar); bildirimler Paşa'nın konuşma balonuyla.
  Bilgi gösterimi: **karışım** (önce simge, karta dokununca sayılar).
- Hayvan karakteri onaylandı (16:25): huylar (utangaç, oyuncu, obur, huysuz, meraklı, tembel), sevgi arttıkça adını çağırınca gelir ve sürtünür,
  küçük sürprizler (titrek buzağı, zıplaşan kuzular, yanlış saatte öten horoz, kayıp civcivi getiren Paşa), arkadaşlıklar.
  Arkadaşı satılan hayvan birkaç gün **üzgün durur** (önce böyle denenecek, gerekirse yumuşatılır).
- Ses ve hareket onaylandı (16:26): gerçek hayvan kayıtları (her hayvanın sesi biraz farklı), gün içi ses dokusu (sabah horoz, akşam çanlar,
  gece cırcır), bağlama/kaval müzik, hava durumuna göre davranış (yağmurda ağaç altı, karda eşeleme, sıcakta gölge), dokunuş sesleri ve titreşim.
  **Köylülerin Türkçe insan sesi olacak** ve ileride köylülere görevler eklenecek (seslendirme ücretliyse önce fiyat sorulacak).
- Köylüler onaylandı (16:27): Muhtar Hüsnü Amca, Fatma Teyze (komşu, siparişler, mandıra tarifleri), Veteriner Selin Hanım, Bakkal Ramazan,
  Kahveci Osman (dedikodu = fiyat ve tilki ipuçları), Çoban Ali, Mehmet Usta (marangoz), rakip Kadir Ağa (panayır rakibi, sonunda geçilir).
  **Köylülerle ilişki puanı var** (yardım ettikçe indirim ve özel görev).
- Başka yapay zekâlara sormak için tek parça özet: `PLAN-OZETI.md`.
- Plan Gemini ve ChatGPT'ye soruldu, özet `DIS-GORUSLER.md`. **Süreler kararı (16:34): kısaltılmış oyun süreleri.** Gerçek sıralama korunur (inek > koyun > köpek > tavuk), bekleme kısalır.
  Taslak (gerçek zaman): inek gebeliği 4 gün, koyun 2,5 gün, köpek 1 gün, tavuk kuluçkası 3 saat; buzağı yetişkinliği 6 gün, kuzu 3 gün, civciv 1 gün; süt dönemi 5 gün + 1 gün kuru. Takvim yine 1 saat = 1 gün, mevsimler gerçek takvimde.
- **Platform: önce telefon, sonra bilgisayar (Steam).**
- **Oyunun adı: "Dedemin Çiftliği"** (16:35). Ekonomi: TL, 2026 fiyatlarından başlar ama oyunun kendi pazarı var (enflasyonu takip etmez);
  ilk büyük hedef muhtarın tanıştırdığı ucuz, yaşlıca sağmal inek "Sarıkız"; kazanç yolları çeşitli (sipariş, panayır, yavru, ürün işleme).
- Bekir soruları **tek tek tıklanabilir kartlarla** cevaplamak istiyor. `sorular.html` sırasıyla soruluyor; cevaplar 3b'deki Claude kararlarının yerine geçer.
  Soru takibi: `SORU-TAKIP.md`.
- Sıradaki: ilerleme zinciri ve kademeler, köy haritası.
- (eski) hayvanların karakteri ve animasyonları. Sonra ilerleme zinciri, köy haritası.
- Eski liste: (1) arayüz ekranları (ana ekran, hayvan kartı, pazar), (2) ilerleme zinciri ve kademeler, (3) hayvanların karakteri ve animasyonları, (4) köy haritası ve köylüler.
- Kredi biterse: bu bölümü oku, Bekir'e son sorduğun soruyu hatırlat ve oradan devam et.
- Not: 3D deneme kodu için Three.js 0.170 seçildi (henüz kod yok).

## 1. Ana fikir
Bir köyde küçük bir avludan başlayıp para kazandıkça yeni araziler açarak çiftliği büyütmek. Hayvanlar: inek, koyun, köpek, tavuk.
**En önemli hedef: çok sevilen bir oyun.** Para kazandırmak ikinci planda. Bu yüzden hayvanların animasyonları, tepkileri ve oyuncuyla bağı (sevme, isim, kişilik, yavru anları) öncelikli.

## 1b. Köy haritası ve büyüme
- Oyun bir köy haritasında geçer. Haritada kilitli araziler var; para kazandıkça satın alınıp açılır.
- Çiftlik kademe kademe büyür (örnek taslak, sorularla netleşecek): avlu ve kümes → küçük ahır ve ağıl → orta çiftlik (mera, samanlık) → büyük çiftlik (mandıra, tarla) → köyün en büyük çiftliği.

## 2. Akvaryumdan gelen kararlar (13.12.2026'da teyit edildi)
- [x] 3D, kontroller basit
- [x] Hissi gerçekçi
- [x] Para hayvan alıp satarak kazanılır, başlangıç bakiyesiyle başlanır, fiyatlar gerçek pazar fiyatlarıyla orantılı
- [x] Oyunda 1 saat = 1 gün
- [x] Yavrular doğar ve büyür; dişi/erkek var, eşleşince yavru olur
- [x] Hayvanlara isim verilir
- [x] Önce telefonda link ile test, sonra Google Play ve App Store

## 3. Çiftliğe özel kararlar (13.12.2026)
- Süt, yumurta, yün de satılır.
- Köpek çoban köpeği: koyunları toplar, tavukları tilkiye karşı korur.
- Yem önce satın alınır, tarla sonradan açılır.
- Para birimi **gerçek TL**, fiyatlar 2026 Türkiye fiyatları (bkz. `arastirmalar/2026-12-13-ciftlik-hayvancilik-koy-hayati.md`).
- Detaylı tasarım için 140+ soruluk "soru yağmuru" sayfası hazırlandı; cevaplar geldikçe buraya işlenecek.


## 3b. Soru yağmurunun cevapları (13.12.2026, Bekir "sen karar ver" dedi; kararları Claude verdi)
Soru listesi: `sorular.html`. Bekir istediği an herhangi birini değiştirebilir.

**Ruh:** gerçekçi ama sıcak ve rahat; ailece herkes; hayali bir Anadolu köyü (Afyon esintili: Akkaraman koyunu, dağ eteği, göl). Türkçe + ileride İngilizce.
Hikâye: dededen kalan bakımsız çiftliği canlandırma. Sonsuz oyun, büyük hedefe (Köyün ağası) ulaşınca final anı.
Hayvanlar ölmez ama ihmal edilirse hastalanır, üzülür, verimi düşer. Zorluk seçimi sonra. İnternetsiz çalışır.
Oyun kapalıyken zaman akar ama hayvanlar yemlik dolu kaldıkça yer; boş yemlikle sadece üzülür, ölmez.
**Detaylı oyun:** Bekir basit olmasın dedi; ihtiyaçlar, gerçek süreler ve gerçek fiyatlar korunur, ama arayüz sade.

**Sevgi ve animasyon (en önemli):** okşama/sevme ile kalpler, sevgi puanı verimi artırır (+%30'a kadar), adını çağırınca gelen köpek,
kişilikler (utangaç, oyuncu, huysuz, obur, tembel, meraklı), boşta çok çeşitli hareket (otlama, kuyruk sallama, kulak oynatma, göz kırpma,
nefes alma, uyuma), hafif yaramazlıklar, fırçalama, aksesuar (sonra), fotoğraf modu (sonra), hayat hikâyesi defteri, yaşlılara emeklilik, yumuşak veda.

**Görünüm:** eğik kuş bakışı, parmakla kaydır/döndür/yaklaştır; sıcak, hafif masalsı 3D; yatay ve dikey çalışır; gün batımı, gece, yıldızlar, ateş böcekleri.
İlk gün köpek Paşa anlatır.

**Köy ve araziler:** 3x3 arazi haritası + köy meydanı (pazar, veteriner, kahvehane, cami, çeşme). Başlangıç: avlu (kümes, köpek kulübesi).
Arazi tipleri: mera, dere kenarı, tepelik, ormanlık; fiyatlar dönüm fiyatlarıyla orantılı. 5 kademe: Avlu, Küçük ahır, Çiftlik, Büyük çiftlik, Köyün ağası.
Binalar serbest yerleştirilir, yükseltilir. Çit, süs, su yönetimi.

**İnek:** Holstein, Simental, Jersey, Yerli Kara. Sadece doğurduktan sonra süt (laktasyon ~305 gün, kuru dönem 60 gün). Günde 2 sağım.
Suni tohumlama (veteriner) ya da boğa. Buzağıya ağız sütü. Çan. Ömür gerçekçi. Et yok, sadece canlı satış.
**Koyun:** Akkaraman, Kıvırcık, Merinos, Sakız. İlkbaharda kırkım, sürü davranışı, mevsimli kuzulama, ikiz şansı, Kurban'da fiyat artışı.
**Tavuk:** Köy tavuğu, Leghorn, Denizli horozu, Gerze. Elle yumurta toplama, kuluçka 21 gün, horoz sabah öter, gündüz serbest gece kümes,
tilki gece gelir (kümes kapısı ve köpek korur), kışın yumurta azalır, civcivler anneyi takip eder.
**Köpek:** Kangal, Akbaş, Karabaş, Border Collie. Top oyunu, çağırınca gelir, tilkiyi kovalar, ihmal edilirse üzgün. Yavruları satılmaz, sadece hediye/sahiplendirme.
**Sonra:** keçi, at/eşek, arı, manda, kaz/ördek/hindi, kedi.

**Bakım:** açlık, su, temizlik, mutluluk, sağlık, sevgi. Yemlik ve suluk doldurma, gerçek yemler (saman, yonca, silaj, süt yemi, arpa, tavuk yemi, mama).
Ahır temizliği (gübre birikir, satılır). Hastalıklar sade anlatımla, veteriner ücretli. Soğukta barınak.
**Üreme:** aynı barınakta dişi-erkek kendiliğinden ya da veteriner; gerçek gebelik süreleri (oyun zamanıyla); doğumda isim koyma; sürekli büyüme;
renk ve verim kalıtımı; nadir renkler; akraba eşleşmesi engeli.

**Ekonomi:** gerçek TL. Başlangıç: dede mirası 250.000 TL, 4 tavuk + 1 Kangal. Köy ürünü perakende fiyatları (doğrudan satış).
Pazar her gün açık, fiyatlar günlük ±%5 ve mevsimsel (saman yazın ucuz, kışın pahalı; Kurban öncesi küçükbaş/büyükbaş artar).
Hayvan değeri: kilo x canlı kg fiyatı x ırk x sağlık x sevgi. Giderler gerçekçi. Kredi yok. Gerçek parayla satış: ileride sadece süs/aksesuar, reklam yok.
**Takvim:** gerçek takvim (365 gün, 1 saat = 1 gün, yani oyunda 1 yıl ≈ 15 gerçek gün). Oyun 1 Mart'ta (ilkbahar) başlar.
**Köy hayatı:** konuşulan köylüler, günlük siparişler, başarımlar, panayır, işçi (sonra), seviye = çiftlik kademesi. Bağlama/kaval esintili müzik (sonra).
**İlk sürüm (v0.1):** avlu, tavuklar, köpek, sevme, yumurta toplama, pazar, arazi açma, inek ve koyun alma, sağım, kırkım, gece-gündüz, kayıt.

## 3c. Gelecek: destek ajanları
Bekir ileride oyuna ajanlar bağlayacak: oyuncuların talep ve şikâyetlerini toplayıp cevaplayacaklar, hiçbir mesaj cevapsız kalmayacak.
Bu yüzden oyunda baştan bir **"Görüş bildir"** kapısı var: mesajlar şimdilik telefonda kuyrukta (`geribildirim` listesi: id, tarih, tür, metin, durum) bekliyor.
Mağaza sürümünde bu kuyruk bir sunucuya gönderilecek, ajanlar oradan okuyup cevabı oyuna geri yazacak (oyunda "Cevaplar" kutusu).

## 3d. Gelecek: online ve gelir modeli (karar sonraya, mimari buna açık olacak)
Bekir: "zaman çok, oyunu kurarken bunları da düşünelim." Seçenekler:
1. Ücretsiz deneme + tek seferlik tam sürüm; bilgisayar sürümü Steam'de doğrudan satış.
2. Kozmetik satış: ahır boyası, köpek tasması, özel inek desenleri (avantaj yok).
3. Ek paketler: arıcılık, at çiftliği, Karadeniz yaylası gibi bölge/hayvan paketleri (bölge seçme kararıyla uyumlu).
4. Destekçi paketi / sezon kartı: her mevsim yeni şenlik ve kıyafet.
5. İsteğe bağlı reklam: oyuncu isterse izler, küçük ödül alır. Zorla reklam yok.
6. **Online damızlık pazarı:** oyuncular birbirine soylu hayvan satar, oyun küçük komisyon alır (genetik sistem bunu değerli yapar).
7. **Online etkinlikler** (Bekir, 13.12): hem eğlendirsin hem gelir getirsin. Fikirler: dünya çapında haftalık "en güzel inek" yarışması (oyuncular oylar),
   ortak köy hedefi (tüm oyuncular birlikte 1 milyon litre süt toplar, herkes ödül alır), bayram ve yılbaşı özel etkinlikleri (sınırlı süreli süs ve kıyafet),
   sezonluk panayır kartı (ücretsiz yol + ücretli süs yolu), canlı damızlık müzayedesi, fotoğraf yarışması. Etkinlik ödülleri kozmetik ve kupa; güç satılmaz.
Kaçınılacaklar: para karşılığı hızlandırma, gerçek parayla güç satmak.
Mimari notu: kayıt ve hayvan verisi (genler, soy kütüğü) baştan sunucuya taşınabilir ve hilesiz doğrulanabilir biçimde tasarlanacak; "Görüş bildir" kanalıyla aynı arka uç.
- **Online olunca tekrar sor (Bekir, 13 Ara):** komşu çiftlikler, oyuncular arası ticaret sistemi, rekabet (şenlik yarışmaları). Şimdilik ertelendi.

## 4. Fikir havuzu
- **Geri getiren bildirimler (13 Ara, koordinatörden):** "İneğin doğum yaptı, yavruya bak", "Kuzular meraya çıkmak istiyor" gibi her gün oyuna çağıran, soy sistemine bağlı bildirimler. Oyuncu ayarlar (bildirim kararı), Paşa/dede ağzından sıcak dil.
- **Sonraki eklentiler (Bekir, 13 Ara):** at, ördek, kaz (keçi, arı, manda ile birlikte güncellemelerle teker teker). İlk sürüm küçük: tavuk, inek, koyun + Paşa.
- **Soylu atlar (Bekir: "Soylu atlar kanka mesela ahalteke"):** gerçek ırklar (Ahalteke, Arap atı, Rahvan); her ırkın hız, dayanıklılık, yürüyüş, renk özellikleri; çaprazlama ile nadir "efsane tay" hedefi; soy kütüğü ve DNA sistemine bağlı.
- [ ] Mevsimler (kışın ahır, yazın mera)
- [ ] Hava durumu (yağmur, kar)
- [ ] Hayvan pazarı: fiyatlar günden güne değişir
- [ ] Irklar: Holstein, Simental, Jersey inek; Merinos, Kıvırcık koyun; Kangal, Border Collie köpek; Leghorn, Denizli horozu tavuk
- [ ] Tilki tavukları kaçırır, köpek korur
- [ ] Traktör ve aletler
- [ ] Peynir / tereyağı yapma (işlenmiş ürün daha pahalı)
- [ ] Görevler ve başarımlar
- [ ] Doğal sesler (inek, horoz, köpek)

## 5. Teknik yol
Akvaryumdaki öneri geçerli: web (HTML/JavaScript, 3D için Three.js) + mağazalar için Capacitor. Her değişiklik linkten anında denenir.

## 6. Test ve mağaza
Akvaryum TASARIM.md 6. bölümle aynı: link → Android APK → Google Play kapalı test (25 $, 12 kişi 14 gün) → iPhone (99 $/yıl). Hesap ve ödemeleri Bekir yapar.

## 7. Karar günlüğü
| Tarih | Karar |
|---|---|
| 13.12.2026 | Akvaryum beklemeye alındı, çiftlik oyununa başlandı. Hayvanlar: inek, koyun, köpek, tavuk. |
| 13.12.2026 | Akvaryumdaki tüm temel kararlar çiftlik için de geçerli. Ürün satışı, çoban köpeği, yem satın alma (tarla sonra), gerçek TL fiyatları. |
| 13.12.2026 | Hedef para değil, **çok sevilen bir oyun**. Animasyon ve etkileşimler buna göre. |
| 13.12.2026 | Detaylı oyun olacak, basit değil. Bekir tüm kararları Claude'a bıraktı (3b). İleride destek ajanları bağlanacak (3c). |
| 13.12.2026 | Hedef kitle ileride **dünya**: dil desteği, yabancı bölgeler ve evrensel anlaşılırlık baştan düşünülecek. |
| 13.12.2026 | **Genetik/DNA sistemi** (Bekir: "soy gelişimi önemli, kayıt tutulsun, iyi genler iyi hayvanlar"): her hayvanın genleri var (renk/desen, süt verimi, yağ oranı, sağlık/dayanıklılık, büyüme hızı, huy eğilimi, boy). Yavru her genin bir kopyasını anneden, birini babadan alır; baskın/çekinik özellikler, nadir mutasyonlar. Soy kütüğü (en az 3 kuşak), genetik değer puanı, damızlık belgesi; elit boğa sperması bu sistemle anlam kazanır; akraba eşleşmesi sağlık genlerini bozar. |
| 13.12.2026 | Platform hedefi: önce telefon (Android, iPhone), sonra bilgisayar (Steam). Godot bu yüzden güçlü aday. |
| 13.12.2026 | Oyunun adı "Dedemin Çiftliği". Ekonomi oyun içinde dengelenir, başlangıç gerçek 2026 fiyatları. |
| 13.12.2026 | Hayvan süreleri gerçek değil, kısaltılmış oyun süreleri (sıralama gerçekçi). |
| 13.12.2026 | 8 köylü karakter ve köylülerle ilişki puanı. |
| 13.12.2026 | Ses ve hareket planı; köylüler Türkçe konuşacak, sonra görev verecek. |
| 13.12.2026 | Hayvan huyları, tanıma, sürprizler, arkadaşlık; satılanın arkadaşı üzgün durur (deneme). |
| 13.12.2026 | Ana ekran taslağı onaylandı; bilgi önce simge, dokununca sayı. |
| 13.12.2026 | Arayüz tarzı: sıcak köy tarzı (ahşap, kumaş, el yazısı dokunuşlar). |
| 13.12.2026 | Kodlama durduruldu: önce bol konuşma, tasarım olgunlaşınca oyuna dökülecek. 110 geliştirmelik ilerleme listesi (süt zinciri, mandıra, biyogaz...) hazırlandı. Hedef: çok detaylı, arayüzü mükemmel. |
| 13.12.2026 | Köy haritası: para kazandıkça açılan araziler, kademe kademe büyüyen çiftlik. |
- 13 Ara: Oyun HEP İNTERNETLE çalışacak (Bekir seçti). Sunucu baştan şart; kayıt sunucuda, hile zor. Not: ilk testler için geliştirici modunda yerel çalışma olabilir.
- 13 Ara: KONTROLLER HAY DAY GİBİ (dokun-sürükle: orağı tarlada kaydır, yemi yemliğe sürükle, kıstır-yakınlaştır). Karakterle yürüme ve traktör SÜRME YOK (Bekir 13 Ara 21:33). Traktör dokunup iş verilince kendi çalışır; köye haritadan dokunarak gidilir. Görsel kopyalanmaz, sadece kontrol rahatlığı.
