# Akvaryum oyunu: başlangıç sistemi

Son güncelleme: 13 Aralık 2026. Bu belge oyunun ortak defteri. Her konuşmadan sonra güncellenir.
Çalışma şekli: oyunu bir anda yapmıyoruz. Her adımda fikirleri konuşuyoruz, Bekir karar veriyor, sonra o parça yapılıyor.

## 1. Şu an elimizde ne var
- `index.html`: tarayıcıda açılan küçük bir **deneme tankı** (prototip). Amacı oyunu bitirmek değil, fikirleri elle tutulur hale getirmek.
- Deneme tankında olanlar: 7 balık türü, yem verme, su kirlenmesi ve temizleme, ısıtıcı (kapalı / 25° / 28°), gece-gündüz ışığı, para kazanma, mağaza, bitki ve taş yerleştirme, otomatik kayıt.
- Her şey kodla çiziliyor (hazır resim yok). Gerçekçilik için ileride gerçek çizim / 3D modeller gerekecek.

## 2. Oyunun ana fikri (taslak, konuşulacak)
"Gerçekçi bir akvaryumu sıfırdan kurup büyütme." Balıkların ihtiyaçları gerçek hayattaki gibi: doğru sıcaklık, temiz su, doğru beslenme, uyumlu türler.

## 3. Karar bekleyen sorular (Bekir'e)
1. ~~Görünüm~~ → 3D, kontroller basit (cevaplandı)
2. ~~Oyunun hissi~~ → gerçekçi (cevaplandı)
3. Oyun içi ekonomi → balık alıp satarak para kazanılır, başlangıç bakiyesi var (cevaplandı). Mağazada gerçek parayla satış modeli hâlâ açık.
4. **Hedef oyuncu:** çocuklar mı, akvaryum meraklısı yetişkinler mi, herkes mi?
5. **İlk sürümde mutlaka olsun dediğin 3 şey** ne?

## 4. Fikir havuzu (beğendiklerimizi işaretleyeceğiz)
- [ ] Gerçek su kimyası: amonyak, nitrit, nitrat, pH (sadeleştirilmiş)
- [ ] Yeni tank "döngüsü": ilk günler su olgunlaşana kadar az balık
- [ ] Tür uyumu: bazı balıklar birbirini kovalar / yer
- [x] Balıkların üremesi, yavru büyütme (canlı doğuran / yumurtlayan ayrımı)
- [ ] Hastalıklar (beyaz benek vb.) ve ilaç verme
- [ ] Tank boyutları: 30 L, 60 L, 200 L, deniz akvaryumu
- [x] Deniz tankı: mercanlar, palyaço balığı, anemon (tatlı sudan sonra)
- [ ] Gerçek zaman: oyunu kapatınca da zaman akar, bildirim "balıkların acıktı"
- [ ] Fotoğraf modu: tankının güzel bir fotoğrafını çekip paylaş
- [ ] Görevler ve başarımlar ("ilk yavru", "30 gün temiz su")
- [x] Canlı bitki çeşitleri, büyüme ve budama
- [x] Aydınlatma çeşitleri (bitki büyümesini etkiler)
- [ ] Rahatlatıcı müzik ve su sesi
- [ ] Arkadaşların tankını ziyaret etme
- [ ] **İkinci oyun fikri: çiftlik** (inek, koyun, köpek, tavuk). Akvaryumdan sonra, aynı al-sat ve üreme altyapısıyla.

## 4b. Tür kütüphanesi
`veri.js` dosyasında: 20 tatlı su balığı, 11 canlı bitki, 3 aydınlatma, 4 dekor. Her türün fiyatı, boyu, sevdiği sıcaklık ve pH, üreme şekli, huyu ve notu var.
Fiyat oranları tipik dükkân fiyatlarına göre (neon 15, lepistes 20, melek 100, diskus 450 oyun parası). Başlangıç bakiyesi 500.

## 5. Teknik yol (öneri)
**Öneri:** oyunu web teknolojisiyle (HTML/JavaScript) yazmaya devam etmek, mağazalar için **Capacitor** ile telefon uygulamasına paketlemek.
- Artı: aynı kod hem tarayıcıda hem Android'de hem iPhone'da çalışır; Bekir her değişikliği linkten anında deneyebilir.
- Eksi: çok ağır 3D grafikte yetersiz kalabilir.
- Alternatif: 3D ve "çok gerçekçi" görüntü istenirse **Godot** (ücretsiz oyun motoru) veya **Unity**. Daha güçlü ama her deneme için derleme gerekir, geliştirme yavaşlar.
- Karar 3. bölümdeki 1. soruya (2D / 3D) bağlı.

## 6. Test etmek için ne gerekiyor
Aşama aşama, en ucuzdan başlayarak:

| Aşama | Ne yaparsın | Maliyet | Ne gerekir |
|---|---|---|---|
| 1. Link ile deneme | Telefonda linki açıp oynarsın | Ücretsiz | Hiçbir şey, şu an hazır |
| 2. Android'e kurma | Telefonuna APK dosyası kurarsın | Ücretsiz | Android telefon, "bilinmeyen kaynaklar" izni |
| 3. Google Play kapalı test | Play Store'dan davetle indirirsin | 25 $ tek sefer | Google Play geliştirici hesabı |
| 4. iPhone test (TestFlight) | iPhone'a test sürümü kurarsın | 99 $ / yıl | Apple Developer hesabı + Mac veya bulut derleme servisi |

Önemli kurallar:
- **Google Play:** yeni kişisel hesaplar, oyunu herkese açmadan önce en az **12 test kişisiyle 14 gün** kapalı test yapmak zorunda. Bu yüzden kapalı testi erken başlatmak iyi olur.
- **Apple:** iPhone sürümü derlemek için Mac gerekir; Mac yoksa bulut servisleri (Codemagic, Xcode Cloud gibi) kullanılabilir.
- Hesap açma ve ödemeleri Bekir kendisi yapar. Ajanlar ödeme yapmaz.

Öneri: şimdilik **1. aşama** (link) ile oyna. Oyun "bunu mağazaya koyarım" seviyesine gelince 2. ve 3. aşamaya geçeriz. iPhone en son.

## 7. Yol haritası (taslak)
1. Başlangıç sistemi ve deneme tankı (bu adım)
2. 3. bölümdeki soruların cevapları, oyun fikrinin netleşmesi
3. Teknik yol kararı (2D web mi, 3D motor mu)
4. Çekirdek oyun: seçilen 3 ana özellik
5. Görsel kalite: gerçek balık çizimleri / modeller, ses
6. Telefonda kurulabilir sürüm (Android)
7. Kapalı test (12 kişi, 14 gün)
8. Mağaza yayını

## 8. Karar günlüğü
| Tarih | Karar |
|---|---|
| 13.12.2026 | Oyun gerçekçi akvaryum olacak, App Store ve Google Play'de yayınlanacak. |
| 13.12.2026 | Oyun adım adım, fikir alışverişiyle yazılacak. |
| 13.12.2026 | Oyunda tatlı su ve tuzlu su akvaryumu olacak. **Önce tatlı su** ile başlanacak. |
| 13.12.2026 | Hedef: mümkün olan tüm balık türlerini eklemek. Canlı doğuranlar (lepistes vb.) ve yumurtlayanlar ayrı üreme davranışıyla. |
| 13.12.2026 | 3D olacak, kontroller basit. |
| 13.12.2026 | Para balık alıp satarak kazanılır, oyuna başlangıç bakiyesiyle başlanır. Fiyatlar gerçek dükkân fiyatlarıyla orantılı. |
| 13.12.2026 | Önce akvaryum; çiftlik fikri sonraya (ikinci oyun). |
| 13.12.2026 | Canlı bitki çeşitleri ve aydınlatma seçenekleri gerçekçi olacak. Oyunun hissi: **gerçekçi**. |

## 9. Nerede kaldık (13.12.2026, 19:08) — proje beklemede
Bekir akvaryumu beklemeye aldı, önce çiftlik oyunu yapılacak. Kaldığımız yer:

**Hazır olanlar**
- `veri.js` kütüphanesi: 20 balık (olgunluk günü, ömür, gebelik, yavru sayısı, uyum bayrakları), 11 bitki (ışık, CO₂, zorluk, büyüme hızı), 6 yem, 4 CO₂ sistemi, 3 ışık (watt), 4 dekor.
- Araştırma: `arastirmalar/2026-12-13-akvaryum-oyun-gercekcilik.md`.
- `index.html` hâlâ ilk 2D deneme tankı (eski kurallarla). Yeni kurallar henüz koda girmedi.

**Bekir'in onayladığı ve sıradaki sürüme girecekler**
1. Zaman: **1 gerçek saat = 1 oyun günü**, her şey gerçek güne göre (en son karar; 15 dakikada büyüme fikrinin yerine geçti). Test için hızlandırma düğmesi önerilecek.
2. Para dakikada gelmez; **sadece al-sat**. Başlangıç bakiyesi 500. Genç al, büyüt, sat; yavruları sat.
3. Masraflar: yem, elektrik (ısıtıcı, ışık, filtre), su değişimi, CO₂.
4. **Cinsiyet ve eşleşme**: her balık erkek/dişi, yetişkin çiftler eşleşir. Canlı doğuranlarda dükkânda cinsiyet seçilir.
5. Üreme gerçekçi: canlı doğuranlar doğurur, yumurtlayanlar doğru ortam ister (mağara, düz taş, köpük yuva, yosun). Büyükler yavruyu yer, bitkiler saklar.
6. Uyum: melek küçük balığı yer, sumatra yüzgeç ısırır, iki erkek beta kavga eder.
7. Yavrular küçük görünür, zamanla büyür. Balığa dokununca **yaş** görünür, **isim verilebilir**.
8. Su kalitesi: **fazla yem ve fazla balık suyu bozar** (amonyak → nitrat), su değişimi ve bitkiler düzeltir.
9. Bitkiler: **küçük dikilir, büyür, çok büyüyünce budanır** (budamadan çelik çıkar), **Monte Carlo zamanla zemini kaplar**, ışık/CO₂/zorluk seviyeleri.
10. **Gübreler**: sıvı gübre ve kök tableti; fazlası yosun yapar.
11. Menü: balıklar, yemler, bitkiler, gübreler, ışıklar, CO₂, dekor, tankım.
12. 3D, basit kontroller (kaydır döndür, iki parmak yakınlaştır, dokun yem at). Teknik öneri: Three.js + Capacitor.
