/* Akvaryum oyunu: tür kütüphanesi (sürüm 1, 13.12.2026)
   Fiyatlar oyun parası. Oranlar tipik akvaryum dükkânı fiyatlarına göre ayarlandı
   (ör. neon tetra ucuz, diskus en pahalı). Bekir gerçek dükkân fiyatlarıyla düzeltebilir.
   Yeni tür eklemek = bu listeye yeni bir kart eklemek. */
window.KUTUPHANE = {
  surum: 1,
  baslangicBakiye: 500,
  tankLitre: 60,

  baliklar: [
    // ---- canlı doğuranlar ----
    {id:'lepistes', ad:'Lepistes', latince:'Poecilia reticulata', fiyat:20, boy:4, sicak:[22,28], ph:[7,8], ureme:'canli', yasam:'orta', huy:'baris', suru:0,
     not:'Erkeği küçük ve renkli kuyruklu, dişisi iri ve sade. Yaklaşık 4 haftada bir 20-40 yavru doğurur.',
     gorunum:{bh:.3, kuyruk:'fan', tl:.6, dor:.45, an:.3, ust:'#868d84', alt:'#e0e3d9', yuz:'#ff7a2f', yuz2:'#3a7bff', desen:'lepistes'}},
    {id:'endler', ad:'Endler', latince:'Poecilia wingei', fiyat:30, boy:3, sicak:[24,28], ph:[7,8], ureme:'canli', yasam:'orta', huy:'baris', suru:0,
     not:'Lepistesin minik ve parlak kuzeni. Lepistesle melezlenebilir.',
     gorunum:{bh:.28, kuyruk:'fork', tl:.35, dor:.4, an:.3, ust:'#6b7a50', alt:'#d8d2b8', yuz:'#ff6b1a', yuz2:'#1d1d1d', desen:'lepistes'}},
    {id:'moli', ad:'Siyah moli', latince:'Poecilia sphenops', fiyat:35, boy:8, sicak:[24,28], ph:[7.5,8.5], ureme:'canli', yasam:'orta', huy:'baris', suru:0,
     not:'Sert ve hafif tuzlu suyu sever. Yosun kemirir.',
     gorunum:{bh:.42, kuyruk:'fan', tl:.35, dor:.8, an:.35, ust:'#161618', alt:'#3a3a3e', yuz:'rgba(40,40,46,.85)', desen:'parlak'}},
    {id:'plati', ad:'Plati', latince:'Xiphophorus maculatus', fiyat:25, boy:6, sicak:[22,26], ph:[7,8], ureme:'canli', yasam:'orta', huy:'baris', suru:0,
     not:'Başlangıç için en kolay balıklardan. Bol yavru verir.',
     gorunum:{bh:.45, kuyruk:'fan', tl:.3, dor:.5, an:.3, ust:'#e14a1c', alt:'#ffb35a', yuz:'#ff6a2a', desen:null}},
    {id:'kilic', ad:'Kılıç kuyruk', latince:'Xiphophorus hellerii', fiyat:35, boy:12, sicak:[22,28], ph:[7,8], ureme:'canli', yasam:'orta', huy:'yari', suru:0,
     not:'Erkeğin kuyruğunda uzun bir kılıç var. Erkekler birbirine sataşabilir.',
     gorunum:{bh:.32, kuyruk:'kilic', tl:.32, dor:.5, an:.3, ust:'#c2271f', alt:'#ff8a52', yuz:'#e03a20', desen:'yatay', renk:'rgba(120,16,16,.7)', n:1}},

    // ---- yumurtlayanlar ----
    {id:'neon', ad:'Neon tetra', latince:'Paracheirodon innesi', fiyat:15, boy:4, sicak:[20,26], ph:[5,7], ureme:'yumurta', yasam:'orta', huy:'baris', suru:6,
     not:'En az 6 tane sürü halinde mutlu olur. Evde üretmesi zordur.',
     gorunum:{bh:.3, kuyruk:'fork', tl:.3, dor:.45, an:.35, ust:'#55656f', alt:'#e4ecee', yuz:'rgba(220,235,240,.35)', desen:'neon'}},
    {id:'kardinal', ad:'Kardinal tetra', latince:'Paracheirodon axelrodi', fiyat:25, boy:5, sicak:[24,29], ph:[4.5,6.5], ureme:'yumurta', yasam:'orta', huy:'baris', suru:6,
     not:'Neona benzer ama kırmızısı tüm gövde boyunca uzanır. Yumuşak ve asidik su ister.',
     gorunum:{bh:.3, kuyruk:'fork', tl:.3, dor:.45, an:.35, ust:'#4b5a63', alt:'#e4ecee', yuz:'rgba(220,235,240,.35)', desen:'kardinal'}},
    {id:'zebra', ad:'Zebra danio', latince:'Danio rerio', fiyat:12, boy:5, sicak:[18,26], ph:[6.5,7.5], ureme:'yumurta', yasam:'yuzey', suru:6,
     not:'Çok hareketli, dayanıklı. Yumurtalarını saçar, büyükler yumurtaları yer.',
     gorunum:{bh:.26, kuyruk:'fork', tl:.3, dor:.4, an:.4, ust:'#c9c79a', alt:'#f2efd8', yuz:'rgba(230,225,190,.45)', desen:'yatay', renk:'rgba(35,51,107,.85)', n:4}},
    {id:'burun', ad:'Kırmızı burun tetra', latince:'Hemigrammus bleheri', fiyat:30, boy:5, sicak:[23,27], ph:[5.5,7], ureme:'yumurta', yasam:'orta', huy:'baris', suru:8,
     not:'Burnunun kırmızılığı suyun kalitesini gösterir: soluklaşırsa su kötüdür.',
     gorunum:{bh:.28, kuyruk:'fork', tl:.32, dor:.45, an:.35, ust:'#b9c2bf', alt:'#eef1ee', yuz:'rgba(240,240,240,.6)', desen:'burun'}},
    {id:'rasbora', ad:'Arlekin rasbora', latince:'Trigonostigma heteromorpha', fiyat:20, boy:4.5, sicak:[22,28], ph:[5,7], ureme:'yumurta', yasam:'orta', huy:'baris', suru:8,
     not:'Yumurtalarını geniş yaprakların altına yapıştırır.',
     gorunum:{bh:.36, kuyruk:'fork', tl:.35, dor:.45, an:.35, ust:'#d98a5a', alt:'#f3cdb0', yuz:'rgba(240,140,100,.5)', desen:'ucgen'}},
    {id:'sumatra', ad:'Sumatra barbı', latince:'Puntigrus tetrazona', fiyat:20, boy:7, sicak:[22,27], ph:[6,8], ureme:'yumurta', yasam:'orta', huy:'yari', suru:6,
     not:'Uzun yüzgeçli balıkların (beta, melek, erkek lepistes) yüzgeçlerini ısırır.',
     gorunum:{bh:.55, kuyruk:'fork', tl:.32, dor:.55, an:.4, ust:'#c9a64f', alt:'#f3e2b4', yuz:'#e2452a', desen:'dikey', renk:'rgba(15,15,15,.85)', n:4}},
    {id:'corydoras', ad:'Corydoras', latince:'Corydoras paleatus', fiyat:30, boy:6, sicak:[22,26], ph:[6,8], ureme:'yumurta', yasam:'dip', huy:'baris', suru:4,
     not:'Dipte gezer, dibe çöken yemi temizler. Yumurtalarını cama yapıştırır.',
     gorunum:{bh:.4, kuyruk:'fork', tl:.28, dor:.75, an:.3, ust:'#7a6650', alt:'#ddd0bb', yuz:'rgba(205,185,155,.55)', desen:'benek', renk:'rgba(40,28,18,.55)'}},
    {id:'ancistrus', ad:'Ancistrus', latince:'Ancistrus sp.', fiyat:60, boy:13, sicak:[22,27], ph:[6,7.5], ureme:'magara', yasam:'dip', huy:'baris', suru:0,
     not:'Camdaki ve taşlardaki yosunu yer, suyu temiz tutar. Erkek mağarada yumurtaları korur.',
     gorunum:{bh:.34, kuyruk:'round', tl:.3, dor:.9, an:.3, ust:'#36352f', alt:'#5c5a4e', yuz:'rgba(60,58,50,.85)', desen:'benek', renk:'rgba(230,220,190,.55)'}},
    {id:'beta', ad:'Beta', latince:'Betta splendens', fiyat:70, boy:6, sicak:[24,30], ph:[6,7.5], ureme:'kopuk', yasam:'yuzey', huy:'yari', suru:0,
     not:'İki erkek aynı tankta kavga eder. Erkek su yüzüne köpükten yuva yapar.',
     gorunum:{bh:.36, kuyruk:'veil', tl:.8, dor:.9, an:1.1, ust:'#1b2c8f', alt:'#4a6ae6', yuz:'#c4163a', yuz2:'#3149d8', desen:'parlak'}},
    {id:'gurami', ad:'İnci gurami', latince:'Trichopodus leerii', fiyat:60, boy:12, sicak:[24,28], ph:[6,7.5], ureme:'kopuk', yasam:'yuzey', huy:'baris', suru:0,
     not:'İnci gibi beneklerle kaplı sakin bir balık. Köpük yuva yapar.',
     gorunum:{bh:.45, kuyruk:'fork', tl:.35, dor:.5, an:1.05, ust:'#8e8a78', alt:'#e9e2cf', yuz:'rgba(200,190,160,.6)', desen:'inci', renk:'rgba(255,255,245,.85)'}},
    {id:'ramirez', ad:'Ramirez çiklit', latince:'Mikrogeophagus ramirezi', fiyat:90, boy:7, sicak:[26,30], ph:[5,7], ureme:'zemin', yasam:'dip', huy:'baris', suru:0,
     not:'Renkli ve hassas küçük çiklit. Çift olarak yumurtalarını düz taşa bırakır, birlikte korur.',
     gorunum:{bh:.55, kuyruk:'fan', tl:.3, dor:.8, an:.4, ust:'#d6b23a', alt:'#7fb8d9', yuz:'rgba(80,160,230,.6)', desen:'inci', renk:'rgba(60,150,255,.8)'}},
    {id:'kribensis', ad:'Kribensis', latince:'Pelvicachromis pulcher', fiyat:70, boy:10, sicak:[24,27], ph:[6,7.5], ureme:'magara', yasam:'dip', huy:'yari', suru:0,
     not:'Dişinin karnı pembe-kırmızı. Mağarada ürer, yavruları korurken kavgacı olur.',
     gorunum:{bh:.32, kuyruk:'round', tl:.3, dor:.6, an:.35, ust:'#5c6b6e', alt:'#f0d6a8', yuz:'rgba(240,200,120,.6)', desen:'gobek', renk:'rgba(230,60,110,.6)'}},
    {id:'melek', ad:'Melek balığı', latince:'Pterophyllum scalare', fiyat:100, boy:15, sicak:[24,30], ph:[6,7.5], ureme:'zemin', yasam:'orta', huy:'yari', suru:0,
     not:'Büyüyünce neon gibi küçük balıkları yer. Çiftler yumurtayı yaprağa bırakır.',
     gorunum:{bh:.95, kuyruk:'fork', tl:.38, dor:1.5, an:1.5, ust:'#9aa6a8', alt:'#f3f5f1', yuz:'rgba(230,236,236,.5)', desen:'dikey', renk:'rgba(20,20,26,.75)', n:3}},
    {id:'diskus', ad:'Diskus', latince:'Symphysodon sp.', fiyat:450, boy:18, sicak:[28,31], ph:[5,7], ureme:'zemin', yasam:'orta', huy:'baris', suru:0,
     not:'Akvaryumların kralı. Çok sıcak ve çok temiz su ister, yavrularını derisinden salgıyla besler.',
     gorunum:{bh:.92, kuyruk:'fan', tl:.22, dor:.5, an:.5, ust:'#c2410c', alt:'#f6a019', yuz:'rgba(225,95,35,.65)', desen:'dalga'}},
    {id:'japon', ad:'Japon balığı', latince:'Carassius auratus', fiyat:40, boy:18, sicak:[10,24], ph:[7,8], ureme:'yumurta', yasam:'orta', huy:'baris', suru:0,
     not:'Soğuk su balığı: ısıtıcı istemez. Çok kirletir, tropik balıklarla aynı tanka uymaz.',
     gorunum:{bh:.58, kuyruk:'veil', tl:.6, dor:.6, an:.5, ust:'#e0561b', alt:'#ffc069', yuz:'rgba(255,140,60,.6)', desen:'gobek', renk:'rgba(255,250,235,.35)'}}
  ],

  bitkiler: [
    {id:'vallis', ad:'Vallisneria', latince:'Vallisneria spiralis', fiyat:20, isik:1, co2:0, hiz:'hizli', yer:'arka', cizim:'cim', renk:['#1d5a24','#5fb24a'], not:'Uzun şerit yapraklar, kolay. Kökten yan filiz verir.'},
    {id:'amazon', ad:'Amazon kılıcı', latince:'Echinodorus bleheri', fiyat:35, isik:2, co2:0, hiz:'orta', yer:'orta', cizim:'kilic', renk:['#2c7a2f','#5cb246'], not:'Gür, geniş yapraklı merkez bitki. Kök tableti sever.'},
    {id:'kripto', ad:'Kriptokorin', latince:'Cryptocoryne wendtii', fiyat:25, isik:1, co2:0, hiz:'yavas', yer:'on', cizim:'kilic', renk:['#5a4a2a','#7f8f3c'], olcek:.55, not:'Az ışıkta yaşar. Yer değiştirince yapraklarını dökebilir.'},
    {id:'anubias', ad:'Anubias', latince:'Anubias barteri var. nana', fiyat:40, isik:1, co2:0, hiz:'yavas', yer:'tas', cizim:'anubias', renk:['#1c4a22','#2f6b30'], not:'Kuma gömülmez, taşa veya köke bağlanır. Neredeyse ölümsüz.'},
    {id:'egrelti', ad:'Java eğreltisi', latince:'Microsorum pteropus', fiyat:35, isik:1, co2:0, hiz:'yavas', yer:'tas', cizim:'egrelti', renk:['#2a5a26','#4c8a3a'], not:'Köke bağlanır, balıklar yemez.'},
    {id:'yosun', ad:'Java yosunu', latince:'Taxiphyllum barbieri', fiyat:15, isik:1, co2:0, hiz:'orta', yer:'tas', cizim:'tasYosun', renk:['#26652a','#5cb848'], not:'Yavru balıkların en iyi saklanma yeri.'},
    {id:'ludwigia', ad:'Ludwigia', latince:'Ludwigia repens', fiyat:20, isik:2, co2:1, hiz:'hizli', yer:'arka', cizim:'govde', renk:['#3e6b2a','#c2443a'], not:'Güçlü ışıkta kızıllaşan gövdeli bitki.'},
    {id:'rotala', ad:'Rotala', latince:'Rotala rotundifolia', fiyat:20, isik:3, co2:1, hiz:'hizli', yer:'arka', cizim:'govde', renk:['#4f8a3a','#e58a6a'], not:'İnce, pembe uçlu. Güçlü ışık ister.'},
    {id:'montecarlo', ad:'Monte Carlo', latince:'Micranthemum tweediei', fiyat:45, isik:3, co2:2, hiz:'orta', yer:'on', cizim:'hali', renk:['#3d8f33','#86d45e'], not:'Zemini halı gibi kaplar. Güçlü ışık ve CO₂ ister.'},
    {id:'boynuz', ad:'Boynuz yaprak', latince:'Ceratophyllum demersum', fiyat:10, isik:1, co2:0, hiz:'hizli', yer:'arka', cizim:'boynuz', renk:['#2d6b2a','#5aa142'], not:'Çok hızlı büyür, suyu en iyi temizleyen bitki.'},
    {id:'pistia', ad:'Su marulu', latince:'Pistia stratiotes', fiyat:15, isik:2, co2:0, hiz:'hizli', yer:'yuzer', cizim:'yuzen', renk:['#7fb069','#b5d98a'], not:'Yüzeyde yüzer, gölge yapar, suyu temizler.'}
  ],

  isiklar: [
    {id:'basit', ad:'Basit LED', seviye:1, fiyat:0, not:'Az ışık isteyen bitkiler için yeterli.'},
    {id:'bitki', ad:'Bitki LED', seviye:2, fiyat:150, not:'Orta ışıklı bitkiler gelişir, renkler canlanır.'},
    {id:'tam', ad:'Tam spektrum RGB', seviye:3, fiyat:400, not:'Halı ve kızıl bitkiler için güçlü ışık.'}
  ],

  dekor: [
    {id:'tas', ad:'Dere taşları', fiyat:15, not:'Doğal gri çakıl taşları.'},
    {id:'kok', ad:'Kök dalı', fiyat:35, not:'Saklanma yeri, doğal görünüm. Ancistrus sever.'},
    {id:'magara', ad:'Taş mağara', fiyat:30, not:'Mağarada üreyen balıklar (ancistrus, kribensis) için şart.'},
    {id:'hava', ad:'Hava taşı', fiyat:30, not:'Kabarcık perdesi, suya oksijen katar.'}
  ]
};
