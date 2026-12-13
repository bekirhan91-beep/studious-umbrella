# Maliyet ve verimlilik fikirleri – 30.11.2026

Hazırlayan: Maliyet Uzmanı · Patron: Bekir Bey · Satış yeri: Trendyol (Han3DTasarım)
Durum: **Sadece fikir.** Hiçbir fiyat, stok, ayar, ürün veya ilan değiştirilmedi, yayınlanmadı.

## 0. Kullanılan veriler

| Kaynak | Ne | Not |
|---|---|---|
| trendyol_siparis_ozeti (30 gün, 31.10–30.11) | 83 paket, 85 adet, ciro 44.628,75 TL (iptal hariç), 3 iptal, 1 iade | Araç kaydı 29.11'e kadar: 14.10–29.11 |
| trendyol_iade_analizi (30 gün) | 17 iade kaydı, genel iade oranı %21,18 | Neden dağılımı: Beğenmedim 9, Ebat küçük 4, Yanlış ürün 2 |
| hesap_maliyet (kargo 95,80 TL) | Çam ağacı seti ve çerçeve seti maliyeti | Kargo değeri Trendyol faturasından |
| hesap_iade_zarari | Mumluk (12 iade), balon köpek (3 iade) | Komisyon kaybı varsayımla açık |
| hesap_sabitler | Komisyon %21, KDV %20, makineler, elektrik 15 TL/gün | kargoUcretiTL hâlâ 120 |
| Kütüphane / arşiv | Önceki fikirler, dersler, rapor kayıtları | Tekrar edilmedi (bkz. Bölüm 5) |

**Eksik:** Ürün listesinin tamamı (141 ürün, araç ilk sayfayı kısaltarak döndürdü); makine çalışma saatleri; fiziksel stok sayımı; kutu ölçüleri/desi; malzemeler.md (boş, yani filament maliyeti hâlâ sabit varsayımdan geliyor).

---

## Fikir 1 – Mumluk iade oranını düşür (ölçü ve beklenti)
1. **Ne ve neye dayanıyor:** "Dekoratif Çizgili Tasarım Mumluk Seti" (yenimumluk6) 47 adet satmış, 12'si iade (**%25,5**). İade nedenleri: Beğenmedim 5, Ebat küçük geldi 4, Yanlış sipariş 1, Yanlış ürün 1, Teslim edilemeyen 1. Ebat şikâyeti, ürün sayfasındaki ölçü bilgisinin yetersiz olduğuna işaret edebilir.
2. **Tahmini kazanç:** Hesap motoru (hesap_iade_zarari, 12 iade, kargo 95,80 TL, satış ~595 TL): **30 günde kargo zararı 2.299 TL**; komisyon kaybı da dahil edilirse toplam **3.799 TL** (komisyonun iadede geri gelmediği varsayımıyla). İade oranını yarıya indirmek ayda **yaklaşık 1.150–1.900 TL** tasarruf demek (hesap_islem: 2.299,2/2 = 1.149,6; 3.798,6/2 = 1.899,3) (**tahmin**, iade oranının yarıya düşeceği varsayımıyla).
3. **Zorluk:** Kolay.
4. **İlk adım:** Ebat şikâyetlerinin 4 siparişini Trendyol'dan inceleyip ölçülerin nerede belirsiz kaldığına bak; açıklamaya cm ölçüsü ekle. **Dikkat:** Ürün görseline yazı konmaz (kırmızı çizgi). Ölçü bilgisi açıklama metninde ya da ayrı bilgi görselinde olmalı. Değişiklik için patron onayı gerekir.

## Fikir 2 – Balon köpek ürünlerinde iade ve paketleme kontrolü
1. **Ne ve neye dayanıyor:** "Balon köpek Baskı01" (baskı02 barkodu) 7 satış, 3 iade (**%42,9**). Nedenler: Beğenmedim 2, Yanlış ürün gönderildi 1. Örnek küçük, ama iade oranı genel orandan çok yüksek.
2. **Tahmini kazanç:** hesap_iade_zarari (3 iade, kargo 95,80, satış 330): **30 günde 782,70 TL** zarar (komisyon kaybı dahil). Yanlış ürün kaynaklı iadeyi sıfırlamak bu tutarın bir kısmını geri kazandırır (**tahmin**: ~1/3'ü).
3. **Zorluk:** Kolay.
4. **İlk adım:** Paketlemeden önce barkod/ürün eşleşme kontrol listesi (tek kişilik, 1 dakikalık). Bu ürünün 3 iadesinin gerçek nedenini Trendyol iade detayından doğrula (küçük örnek).

## Fikir 3 – Sepet birleştirme ile kargo payını düşür
1. **Ne ve neye dayanıyor:** 30 günde 83 paket, 85 adet. Yani siparişlerin neredeyse tamamı tek ürün (1,02 adet/paket). Her paket Trendyol'da ~95,80 TL kargo (1 desi, faturalardan). Aynı pakette ikinci bir ürün, o ürünün kargosunu ortadan kaldırır.
2. **Tahmini kazanç:** Her birleşen ek ürün ~95,80 TL kargo tasarrufu. 30 günde 10 sipariş birleşirse **~958 TL/ay** (hesap_islem: 10 × 95,80) (**tahmin**: birleşme sayısı varsayım). Paketleme (20 TL) ayrıca tek kez sayılır.
3. **Zorluk:** Orta (kampanya metni + fiyat tabanı kontrolü).
4. **İlk adım:** Bu ürünlerde "2. ürün indirimi" ya da 2'li set için hesap_maliyet ile fiyat tabanını çıkar. İndirimden sonra kâr marjı %35 kuralının altına düşmemeli (Fikir 4'e bak). Kampanya için patron onayı gerekir.

## Fikir 4 – Fiyat hatası: iki ürün %35 kuralının altında, ayrıca satış sıfır
1. **Ne ve neye dayanıyor:** Hesap motoru (kargo 95,80 TL, komisyon %21, paketleme 20 TL, amortisman dahil):
   - **Çam ağacı seti** (800 TL): net kâr 215,70 TL = **%27,0**. Hedef %35 için satış ≈ **1.035 TL** (hesap_islem).
   - **Bebek çerçeve seti** (500 TL): net kâr 67,18 TL = **%13,4**. Hedef %35 için satış ≈ **894 TL** (hesap_islem). Günlük makine hedefi (500 TL) için tek başına gereken en düşük fiyat 643 TL (yuvarlak 645).
   - **Her iki ürünün 30 günlük satışı: 0.** Sipariş özetinde barkodları yok (yeniyılağacı, bebekmagnet, yılbaşıev).
   Yani fiyat yetersiz, ayrıca ürünler satmıyor.
2. **Tahmini kazanç:** Doğrudan kazanç yok, bu bir karar meselesi. Mevcut fiyatla satış olmadığı için "kâr kaybı" henüz gerçekleşmiş değil. Kâr hedefine göre fiyatı yükseltmek ya da maliyeti düşürmek gerekir; rakam satış hacmine bağlı (**tahmin**).
3. **Zorluk:** Kolay (karar), Orta (uygulama).
4. **İlk adım:** Patronla şu soruyu netleştir: %35 kuralı yeni ürünlere mi, mevcut ürünlere de mi uygulanır? Bu cevap gelmeden fiyat önerisi yapılmamalı. Çam ağacı için de Kütüphane'deki 803,6 TL uyarısı ile bu hesap farklı; iki uyarı birlikte değerlendirilmeli.

## Fikir 5 – Stok ve ölü sermaye: yılbaşı ürünleri 30 gündür satmıyor
1. **Ne ve neye dayanıyor:** Trendyol'da stok adedi: yeniyılağacı 50, yılbaşıev 50, bebekmagnet 100 (iki varyant, toplam 200 yazıyor, ama aynı barkod). Toplam **~300 adet**. Bu ürünlerin 30 günlük satışı sıfır. Mevsim (yılbaşı) yaklaşıyor ama şu an talep yok.
2. **Tahmini kazanç:** Stok fiziksel olarak üretilmişse bağlı nakit: çam seti malzeme 96,25 TL/adet (hesap_maliyet). 50 çam seti için 4.812,5 TL (hesap_islem; **tahmin**, üretildiyse). Bu tutar serbest kalırsa tasarruf değil nakit akışı iyileşir. Ayrıca Trendyol'daki stok adedi fiziksel stokla eşleşmeyebilir.
3. **Zorluk:** Kolay (sayım), Orta (karar).
4. **İlk adım:** Fiziksel stok sayımı yap, Trendyol adetiyle karşılaştır. Fikir 4'teki fiyat kararı netleşmeden yeni üretim yapılmasın.

## Fikir 6 – Makine kapasitesi ve boşta duran makine
1. **Ne ve neye dayanıyor:** Üç makinenin günlük sabit yükü (sabitler, hesap_islem): amortisman **480 TL/gün** (P1S 168, A1 120, P2S 192) + elektrik **45 TL/gün** = **525 TL/gün**. 30 günde ortalama ~2,8 adet satış. Makine kapasitesi satışın çok üstünde, ama makinelerin gerçekte kaç saat çalıştığı bilinmiyor.
2. **Tahmini kazanç:** Bir makine boşta kalırsa günlük sabit yükü: P1S 183, A1 135, P2S 207 TL/gün (**tahmin**: boşta geçen gün sayısı kadar ayda kayıp). Örnek: A1 ayda 20 gün boşsa 135 × 20 = 2.700 TL sabit yük (hesap_islem; **tahmin**).
3. **Zorluk:** Kolay (ölçüm), Orta (karar).
4. **İlk adım:** Bir hafta boyunca her makinenin fiili baskı saatini not et. Bu veri olmadan makine sayısı hakkında karar verilmez. Satış/kapasite oranı açık değil.

## Fikir 7 – Kargo kutusunu küçük tut (desi)
1. **Ne ve neye dayanıyor:** Kargo ücretleri 1 desi üzerinden. Kutu boyutları bilinmiyor; desi 2 ve üzeri için Trendyol verisi yok. Piyasa araştırması (ARAŞTIRMA, doğrulanmadı) 1 desi ile 3 desi arasında ~18 TL fark gösteriyor (sentos.com.tr, 8 Eyl 2026).
2. **Tahmini kazanç:** Kutu bir alt baremde kalırsa ürün başına ~15–20 TL (**tahmin**, araştırma rakamına dayalı; panelden doğrulanmalı).
3. **Zorluk:** Kolay.
4. **İlk adım:** Her ürün için kutunun en×boy×yükseklik ölçüsünü al, desi hesapla (en×boy×yükseklik/3000), ürünlerin desi tablosunu çıkar.

## Fikir 8 – Gerçek filament ve fire ölçümü (malzeme defteri boş)
1. **Ne ve neye dayanıyor:** malzemeler.md hâlâ boş. Tüm maliyet hesaplarında filament fiyatı sabitler (Porima 500, Elas 600 TL/kg) ve fire %10 varsayımı kullanılıyor. Yani kâr hesabının en büyük kalemi ölçülmemiş.
2. **Tahmini kazanç:** Doğrudan kazanç yok, karar doğruluğu. Fire %10 yerine %15 çıkarsa çam seti (175 g) için malzeme 4,37 TL artar (hesap_islem: 175×1,15 − 175×1,10 = 8,75 g × 0,50 TL/g; **Porima 500 TL/kg varsayımı**). Gerçek ölçüm olmadan kâr rakamlarına güvenilmemeli.
3. **Zorluk:** Kolay.
4. **İlk adım:** Patronun aldığı filament faturasını "şunu aldım: ..." diye gönder. Böylece malzemeler.md dolar ve gerçek TL/gram hesaplanır. Tek bir ürünü 10 adet basıp fireyi ölç.

---

## 5. Tekrar edilmeyen (arşivde var)
Aşağıdaki fikirler arşivde zaten kayıtlı; bu raporda yeniden önerilmedi: mumluk için ikinci ilan (Görev 20, Fikir 1), kişiye özel bebek magneti (Görev 20, Fikir 2), yaprak fiyat hizalaması (Görev 20, Fikir 3), çam ağacı 800/803,6 TL uyarısı, bakkal/market anahtarlık testi (video notları), Shopier/han3dtasarim.com (önceki raporlar). Fikir 3'teki "ücretsiz kargo eşiği" ile ilgili not, Görev 01'deki eşik notunun devamıdır, yeni bir fikir değil; kargo birleştirme kısmı yeni olarak ele alındı.

## 6. Süreç ve veri tutarlılığı (fikir değil, düzeltme)
- **Eski raporlar yanlış makine fiyatı kullandı:** Görev 02 raporu 15.000 TL'lik makine ile amortisman hesaplamış. Güncel sabitler P1S 35.000, A1 25.000, P2S 40.000 TL. Bu raporlar tekrar kullanılmadan önce düzeltilmeli.
- **kargo-tarifesi.md boş:** Kargo raporu (Görev 03) dosyaya 7 satır eklediğini yazıyor, ancak dosya yalnızca başlık satırı içeriyor. Kayıt eksik.
- **sabitler.json kargoUcretiTL = 120** hâlâ eski değer; gerçek veri 95,80 TL. Bu fark bütün başabaş hesaplarında ürün başına ~24 TL. Güncelleme patron onayıyla.
- **Kâr sabitleri çelişkisi:** Eski kütüphane notu komisyonu %0 yazıyor; Trendyol kayıtları %21. Doğru değer %21 (satıcı panelinden doğrulanmalı).

## 7. Eksik veri listesi
1. Ürün listesinin tamamı (141 ürün; araç ilk sayfayı kısaltarak döndürdü).
2. Makine çalışma saatleri (Fikir 6).
3. Fiziksel stok sayımı (Fikir 5).
4. Kutu ölçüleri ve desi (Fikir 7).
5. Filament faturaları (Fikir 8).
6. Patronun %35 kuralının mevcut ürünlere uygulanıp uygulanmayacağı (Fikir 4).
7. Gerçek kargo faturasında KDV dahil mi hariç mi (kargo-raporu açık bırakmış).

## Onay gerekiyor
- `sabitler.json` içindeki `kargoUcretiTL` (120 → 95,80) güncellemesi.
- Ürün fiyat değişikliği (Fikir 4) ve kampanya (Fikir 3).
- Yeni üretim (Fikir 5) ve makine kararı (Fikir 6).
- Ürün sayfası / ölçü metni değişikliği (Fikir 1).
- Hiçbir değişiklik yapılmadı.

KARAR: Bu bir fikir raporudur; onay/red kararı verilmedi.
