# Mobil çiftlik oyunu planı (görüşünüze açık)

Merhaba. Telefon için (Android ve iPhone) bir çiftlik oyunu tasarlıyoruz. Henüz kod yok, fikir aşamasındayız. Aşağıdaki planı okuyup sondaki sorulara dürüst ve detaylı cevap verir misin?

## Ana fikir
- Hayali bir Anadolu köyünde (Afyon esintili), dededen kalan bakımsız çiftliği canlandırıyorsun.
- Hayvanlar: inek, koyun, tavuk, köpek (sonra keçi, at, arı, manda, kaz/ördek/hindi, kedi).
- **En önemli hedef çok sevilen bir oyun olması**, para kazanmak ikinci planda.
- Hissi: gerçekçi ama sıcak ve rahat. Ailece herkes oynayabilir. Detaylı ve derin bir oyun, ama arayüzü sade.
- 3D, kontroller basit (eğik kuş bakışı, parmakla kaydır/döndür/yaklaştır). İnternetsiz oynanır.

## Zaman ve gerçekçilik
- Oyunda 1 gerçek saat = 1 oyun günü. Gerçek takvim (365 gün), oyun ilkbaharda başlar. Oyun kapalıyken de zaman akar.
- Gerçek biyoloji: inek gebeliği ~9 ay (oyunda ~12 gerçek gün), koyun ~5 ay, tavuk kuluçkası 21 gün, köpek ~63 gün.
- İnek sadece doğurduktan sonra süt verir (~305 gün), doğumdan önce 2 ay kuru dönem. Koyunlar mevsimli doğurur, ilkbaharda kırkılır. Tavuk kışın az yumurtlar.
- Hayvanlar ölmez ama ihmal edilirse hastalanır, üzülür, verimi düşer. Yaşlılar emekli olur.

## Para: gerçek Türk lirası, 2026 fiyatları
- İnek 120-450 bin TL, koyun 15-45 bin TL, genç tavuk ~260 TL, Kangal yavrusu 15-30 bin TL.
- Çiğ süt 24,30 TL/litre, yumurta toptan ~4 TL, saman ~3,5 TL/kg, süt yemi ~20 TL/kg.
- Başlangıç: 250.000 TL miras, 4 tavuk, 1 Kangal köpek (adı Paşa).
- Pazar fiyatları günden güne ve mevsime göre değişir (saman yazın ucuz kışın pahalı, Kurban öncesi küçükbaş pahalanır).
- Gerçek parayla satın alma: ileride sadece süs/aksesuar. Reklam yok. Kredi yok.

## Köy ve büyüme
- Köy haritası: 3x3 arazi + köy meydanı (pazar, veteriner, kahvehane, cami, çeşme). Para kazandıkça yeni araziler açılır (mera, dere kenarı, tepelik, ormanlık, göl kenarı).
- 5 kademe: Avlu → Küçük ahır → Çiftlik → Büyük çiftlik → Köyün ağası.
- Ana ilerleme zinciri (sütçülük): elle sağım → sağım makinesi → soğutma tankı → süt toplama arabası → köy süt toplama merkezi → mandıra (beyaz peynir, kaşar, tereyağı, Afyon kaymağı) → kendi markan → biyogaz ve güneş paneli → süt fabrikası.
- Toplam 110 gerçek hayat geliştirmesi var: gübre ve tezek, kompost, silaj, TMR yem karma, tarla ve traktör, sağım robotu, elit boğa sperması, hayvan sigortası, kooperatif, çiftlik turizmi, muhtarlık seçimi vb.

## Hayvanlarla bağ (oyunun kalbi)
- Her hayvanın adı, yaşı, cinsiyeti ve huyu var: utangaç, oyuncu, obur, huysuz, meraklı, tembel.
- Okşama ve fırçalama, sevgi puanı (verimi %30'a kadar artırır). Sevgi arttıkça adını çağırınca koşarak gelir, başını sürter.
- Hayvanlar arasında arkadaşlık var; arkadaşı satılan hayvan birkaç gün üzgün durur.
- Küçük sürprizler: titrek bacaklı yeni doğan buzağı, akşamüstü zıplaşan kuzular, yanlış saatte öten horoz, kayıp civcivi getiren köpek.
- Doğumda isim koyma anı, soy ağacı, renk ve verim kalıtımı, nadir renkler, her hayvanın hayat hikâyesi defteri.
- Hava durumuna göre davranış: yağmurda ağaç altına sığınma, karda eşeleme, sıcakta gölgede yatma.
- Gece tilki gelir; kümes kapısı ve köpek tavukları korur.

## Köylüler
Muhtar, komşu teyze (siparişler, mandıra tarifleri), veteriner, bakkal, kahveci (dedikodu = fiyat ipuçları), çoban, marangoz ve rakip büyük çiftçi (panayırda yarışılır). Köylüler kısa Türkçe sesli cümleler söyler, görev verir. Köylülerle ilişki puanı var (indirim, özel görev).

## Arayüz
- Sıcak köy tarzı: ahşap tabela gibi düğmeler, kâğıt kartlar, defter gibi pazar menüsü (fiyatlar kurşun kalemle, değişen fiyatın üstü çizili).
- Üstte ahşap tabela: para, tarih/mevsim, saat. Altta 5 düğme: Pazar, İnşa, Hayvanlarım, Depo, Köy.
- Bilgi önce simge ve kalplerle, karta dokununca sayılarla.
- Bildirimleri köpek Paşa konuşma balonuyla verir. İlk günü de o anlatır.
- Ses: gerçek hayvan kayıtları, bağlama/kaval müzik, dokunuşta ses ve titreşim.

## Gelecek
- Oyunda baştan bir "Görüş bildir" kapısı var. İleride yapay zekâ destek ajanları oyuncu taleplerini ve şikâyetlerini toplayıp cevaplayacak, hiçbir mesaj cevapsız kalmayacak.
- Teknik yol önerisi: web teknolojisi (Three.js) + Capacitor ile mağaza paketleme. Alternatif Godot/Unity.
- Yayın: önce telefonda link ile test, sonra Google Play kapalı test (12 kişi, 14 gün), sonra App Store.

---
## Senden istediğim
1. Bu planın en güçlü 5 yanı ne?
2. En zayıf ya da riskli 5 yanı ne? (Özellikle: gerçek fiyatlar ve gerçek sürelerle oyun sıkıcı olur mu? Telefonda 3D performans? Tek kişinin yapabileceği bir kapsam mı?)
3. Oyuncuların bu oyunu "çok sevmesi" için eklenmesi gereken 10 fikir öner.
4. Benzer oyunlardan (çiftlik ve hayvan bakım oyunları) bu plana uyarlanabilecek dersler neler?
5. İlk oynanabilir sürümde (en küçük ama eğlenceli hâli) neler olmalı, neler sonraya kalmalı?
6. Teknik yol (Three.js + Capacitor mı, Godot mu, Unity mi) için önerin ve gerekçen.
Cevaplarını madde madde ve Türkçe yaz.
