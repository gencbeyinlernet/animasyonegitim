// Modül 5 — Yapay Zekâ ile Görsel Üretimi ve Düzenleme (72 dk)
const MINYATUR = `Minyatür dünya tarzında bir görsel oluştur: Dev bir mor lavanta sabunu karlı bir dağa dönüşmüş. Sabunun köpükleri kar gibi; minik kayakçılar bu köpüklü yamaçtan kayıyor. Sabunun eteklerinde minik bir kayak kulübesi ve lavanta dallarından ağaçlar var.
Görselin üst kısmında büyük, beyaz harflerle şu yazı olsun: "LAVANTA SEZONU AÇILDI"
Stil: Gerçekçi minyatür fotoğrafı, yumuşak gün ışığı, renkli ve neşeli. Dikey format.`;

const SECIM_DUZELT = `Seçtiğim bölgeye minik, kırmızı bir teleferik ekle. Geri kalan her şey aynı kalsın.`;

const GEMINI_1 = `Bu fotoğraftaki sabunu hiç değiştirme. Fotoğrafı profesyonel bir stüdyo çekimi gibi yap: düz krem renkli bir zemin, yumuşak ve eşit ışık, sabunun altında doğal bir gölge.`;
const GEMINI_2 = `Aynı sabunu, kış temalı bir sahnede göster: karlı bir pencerenin önünde, ahşap bir tepside; yanında bir fincan sıcak çikolata ve yanan bir mum. Sabunun şekli, rengi ve üzerindeki desen hiç değişmesin. Dikey format.`;
const GEMINI_3 = `Şimdi iki görseli birleştir: Bu karakter sayfasındaki Baloncuk, kış sahnesindeki sabunun yanında dursun ve sabuna sarılsın. Sabun ve Baloncuk hiç değişmesin.`;

const GEMINI_RENK = `Sadece ışığı biraz daha sıcak ve akşam saatine uygun yap. Geri kalan her şey aynı kalsın.`;
const GEMINI_NESNE = `Sadece sıcak çikolata fincanını kaldır; yerinde tepsinin devamı görünsün. Geri kalan her şey aynı kalsın.`;

const PHOTOROOM_ARKA = `Açık renk mermer bir banyo tezgâhı, arkada bulanık yeşil bitkiler, yumuşak sabah ışığı`;

const SAHNE_GEMINI = `Bu fotoğraftaki sabunu hiç değiştirmeden sıcak bir akşam banyosu sahnesine yerleştir: beyaz bir küvetin kenarında, yanında katlanmış bir havlu ve yanan iki mum. Arka plan hafif bulanık. Sabunun şekli, rengi, kenarları ve üzerindeki desen birebir aynı kalsın. Dikey format.`;

const SERI_1 = `Seri görsel 1: Mor renkli el yapımı bir lavanta sabunu, düz pastel lila bir zeminin ortasında duruyor; yanında birkaç taze lavanta dalı.
Stil tarifi: Tepeden çekim, minimalist ürün fotoğrafı, yumuşak ve eşit ışık, hafif gölge, pastel tonlar, ürün kadrajın tam ortasında. Kare format.`;
const SERI_2 = `Seri görsel 2: Aynı stil tarifini birebir kullan. Bu kez yeşil renkli el yapımı bir defne sabunu, düz pastel adaçayı yeşili zeminde; yanında birkaç taze defne yaprağı.`;
const SERI_3 = `Seri görsel 3: Aynı stil tarifini birebir kullan. Bu kez krem renkli el yapımı bir zeytinyağlı sabun, düz pastel krem zeminde; yanında küçük bir zeytin dalı.`;

const BALONCUK_SERI = `Bu karakter sayfasındaki Baloncuk'u hiç değiştirmeden şu sahnede göster: Bir banyo küvetinde, köpüklerin arasında keyifle yüzüyor ve başında minik bir duş bonesi var. Stil karakter sayfasıyla aynı olsun. Dikey format.`;

const ORTAM_SERI = `Aynı banyoda, aynı küvetin yanında ikinci sahne: Baloncuk küvetten çıkmış, küçük beyaz bir havluyla kuruluyor. Banyo, ışık, renkler ve Baloncuk birebir aynı kalsın; sadece Baloncuk'un yaptığı iş değişsin. Dikey format.`;

const PRO_ISTEK = `Yüklediğim üç sabunu ve Baloncuk'u tek bir sahnede birleştir: Açık bir kraft kâğıdı hediye kutusunun içinde üç sabun yan yana duruyor; Baloncuk kutunun kenarına oturmuş, el sallıyor.
Kutunun kapağında şu yazı olsun: "Köpük Atölyesi · Üçlü Hediye Kutusu"
Sabunların şekli, rengi ve Baloncuk hiç değişmesin. Yumuşak gün ışığı, profesyonel ürün fotoğrafı, dikey 4:5.`;

const OPENART_ISTEK = `Mor renkli el yapımı bir lavanta sabunu, yosun kaplı bir taşın üzerinde; arkada sisli bir lavanta tarlası, gün doğumu ışığı. Sabunun üzerinde kabartma "KÖPÜK" yazısı. Profesyonel ürün fotoğrafı, dikey 4:5.`;

const ESKIZ_ISTEK = `Bu elle çizilmiş eskizi gerçekçi bir ürün fotoğrafına çevir: Çizimdeki oval, üzerinde çiçek kabartması olan sabun; açık pembe renkte, gül kokulu, beyaz seramik bir tabakta duruyor.
Eskizdeki şekli ve deseni koru. Profesyonel ürün fotoğrafı, yumuşak gün ışığı, sade krem zemin, kare format.`;

const ACI_ISTEK = `Bu fotoğraftaki sabunu hiç değiştirmeden iki yeni fotoğraf üret: biri tepeden çekim, biri kenarındaki dokuyu gösteren çok yakın çekim. Zemin ve ışık aynı kalsın.`;

const FILTRE_ISTEK = `Bu fotoğrafa sıcak tonlu, hafif grenli, eski film fotoğrafı havası ver. Sabunun şekli ve rengi değişmesin.`;

const MODEL_ISTEK = `Bu fotoğraftaki sabunu bir kadının avuçlarında göster: Banyo lavabosunun önünde, elleri hafif köpüklü. Yüzü görünmesin; kadrajda sadece eller ve sabun olsun. Sabunun şekli, rengi ve deseni hiç değişmesin. Doğal gün ışığı, yakın çekim, dikey format.`;

const KARSILASTIR = `Pembe renkli, kalp şeklinde el yapımı bir gül sabunu. Beyaz bir tabakta, etrafında kurutulmuş gül yaprakları. Arka planda bulanık, sıcak bir yatak odası. Yumuşak gün ışığı, yakın çekim, profesyonel ürün fotoğrafı. Görselin altında şu yazı olsun: "SEVGİLİLER GÜNÜNE ÖZEL". Dikey format.`;

module.exports = {
  kod: 'm05',
  baslik: 'Yapay Zekâ ile Görsel Üretimi ve Düzenleme',
  ozet: `ChatGPT, Gemini, Canva ve Photoroom ile görsel üretilir ve düzenlenir (arka plan, renk, detay, nesne); telefonla çekilmiş ürün fotoğrafları profesyonel görünüme getirilir; karakter ve ortam tutarlılığıyla seri görseller üretilir. Profesyonel araçlar (Nano Banana Pro, Kling, OpenArt) ve eskizden, fotoğraftan, insan modelle görsel üretimi gösterilir.`,
  araclar: 'ChatGPT, Gemini (Nano Banana 2 ve Pro), Canva, Photoroom, Kling, OpenArt',
  hazirlik: [
    `Masaüstünde şu dosyalar olsun: **urun-foto.jpg** (lavanta sabununun telefonla, mutfak tezgâhında çekilmiş sıradan bir fotoğrafı; arka planda birkaç gereksiz eşya görünsün), **baloncuk-karakter-sayfasi.png** (Modül 4).`,
    `5.3 için **urun-foto.jpg** dosyasının içinde silinecek bir nesne (örneğin bir kaşık ya da şişe kapağı) görünsün.`,
    `Canva'da arka plan silme, Sihirli Silgi ve Sihirli Genişletme Pro özellikleri olabilir. Çekimden önce kendi hesabında hangisinin açık olduğunu kontrol et; Pro yoksa Canva Pro'nun ücretsiz deneme süresini başlat. [KONTROL ET]`,
    `Photoroom hesabını önceden aç (photoroom.com). Ücretsiz pakette indirilen görselde filigran olur; videoda bunu göster.`,
    `5.5'te ürettiğin üç seri görseli masaüstüne **seri-1.png**, **seri-2.png**, **seri-3.png** adıyla indir; 5.6'da kullanacaksın.`,
    `5.6 için: Nano Banana Pro ücretli Google AI paketlerinde. Çekimden önce Gemini'de **Pro ile yeniden oluştur** seçeneğinin hesabında göründüğünü kontrol et. **Kling** (kling.ai) ve **OpenArt** (openart.ai) hesaplarına giriş yapmış ol; ikisinde de kalan krediyi kontrol et. [KONTROL ET]`,
    `5.7 için: Beyaz kâğıda kalemle oval, üzerinde çiçek kabartması olan bir sabun çiz ve telefonla fotoğrafla: **eskiz.jpg**. Basit bir çizim yeterli; ne kadar basit olursa gösterim o kadar etkili olur.`,
    `Görsel üretimleri bir dakika kadar sürebilir; kılavuzda bekleme sırasında söyleyeceğin cümleler var. Her dersin sonucunu çekimden önce bir kez dene.`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 5', baslik: 'Yapay Zekâ ile Görsel Üretimi ve Düzenleme', alt: 'Ürün fotoğrafı, düzenleme, tutarlı seri görseller ve profesyonel araçlar', bilgi: '8 ders · 72 dakika' },
    { id: 'harita', tur: 'tablo', ust: 'Bu modülün araçları', baslik: 'Hangi iş, hangi araç?', basliklar: ['İş', 'Araç'], satirlar: [
      ['Sıfırdan yaratıcı görsel, üzerinde yazı', 'ChatGPT'],
      ['Gerçek ürün fotoğrafını bozmadan düzenlemek', 'Gemini'],
      ['Tasarım içinde hızlı düzeltme', 'Canva'],
      ['Telefon fotoğrafından temiz ürün fotoğrafı', 'Photoroom'],
      ['Çok referanslı, 4K, profesyonel görsel', 'Nano Banana Pro'],
      ['Farklı modelleri denemek, karakter kaydetmek', 'OpenArt, Kling'],
    ] },
    // 5.1
    { id: 'b51', tur: 'bolum', no: '5.1', baslik: 'ChatGPT ile görsel üretmek', sure: 10, araclar: 'ChatGPT' },
    { id: 'chatgpt-guc', tur: 'kartlar', ust: 'ChatGPT\'nin güçlü yanları', baslik: 'Hayal et, yazdır', sutun: 3, kartlar: [
      { ikon: 'sparkles', baslik: 'Yaratıcı sahneler', metin: 'Gerçekte çekilemeyecek görüntüler' },
      { ikon: 'type', baslik: 'Görsel üzerinde yazı', metin: 'Türkçe başlık ve kısa cümleler' },
      { ikon: 'pencil-line', baslik: 'Bölgeyi seçip düzeltme', metin: 'Sadece seçtiğin yer değişir' },
    ] },
    { id: 'minyatur', tur: 'alinti', zemin: 'koyu', ust: 'Çok beğeni alan bir tarz', metin: '__Minyatür dünya:__\nÜrünün dev, insanlar minicik.', alt: 'Şaşırtır, durdurur, paylaştırır.' },
    { id: 'minyatur-istek', tur: 'istek', ust: 'Minyatür dünya isteği', arac: 'ChatGPT', kucuk: true, metin: MINYATUR },
    { id: 'olcu', tur: 'tablo', ust: 'Ölçü', baslik: 'Görseli nerede kullanacaksın?', basliklar: ['Yer', 'İste', 'Not'], satirlar: [
      ['Instagram gönderisi', 'Dikey', 'Gerekirse Canva\'da 4:5\'e kırp'],
      ['Hikâye ve Reels', 'Dikey', '9:16'],
      ['Pazaryeri ürün görseli', 'Kare', 'Beyaz ya da açık zemin'],
      ['Web sitesi üst görseli', 'Yatay', 'Yazıya yer bırak'],
    ] },
    { id: 'secim', tur: 'akis', ust: 'Bölgeyi seçip düzeltme', baslik: 'Sadece seçtiğin yer değişsin', adimlar: [
      { ikon: 'mouse-pointer-click', baslik: 'Görsele tıkla', metin: 'Düzenleme ekranı açılır' },
      { ikon: 'paintbrush', baslik: 'Bölgeyi boya', metin: 'Seçim fırçasıyla' },
      { ikon: 'message-circle', baslik: 'Ne olacağını yaz', metin: 'Tek değişiklik' },
    ] },
    // 5.2
    { id: 'b52', tur: 'bolum', no: '5.2', baslik: 'Görsel düzenleme: arka plan, renk, detay ve nesne (Gemini)', sure: 10, araclar: 'Gemini' },
    { id: 'gemini-guc', tur: 'kartlar', ust: 'Gemini\'nin güçlü yanları', baslik: 'Elindeki fotoğrafı koruyarak değiştir', sutun: 3, kartlar: [
      { ikon: 'shield-check', baslik: 'Ürünü korur', metin: 'Şekil, renk ve desen aynı kalır', vurgu: true },
      { ikon: 'image', baslik: 'Ortamı değiştirir', metin: 'Arka plan, ışık, mevsim' },
      { ikon: 'layers', baslik: 'Görselleri birleştirir', metin: 'Ürün ve maskot aynı karede' },
    ], not: 'Gemini\'nin görsel modeline "Nano Banana" deniyor; ücretsiz sürümü Nano Banana 2.' },
    { id: 'duzenleme-turleri', tur: 'kartlar', ust: 'Yapay zekâyla görsel düzenleme', baslik: 'Dört tür düzenleme', sutun: 4, sik: true, kartlar: [
      { ikon: 'image', baslik: 'Arka plan', metin: '"Arka planı beyaz mermer yap"' },
      { ikon: 'sun', baslik: 'Renk ve ışık', metin: '"Işığı daha sıcak yap", "Rengi canlandır"' },
      { ikon: 'focus', baslik: 'Detay', metin: '"Sabunun dokusunu netleştir"' },
      { ikon: 'eraser', baslik: 'Nesne', metin: '"Fincanı kaldır", "Yanına bir mum ekle"' },
    ], not: 'Her mesajda tek değişiklik ve her seferinde: "Geri kalan her şey aynı kalsın."' },
    { id: 'sirali', tur: 'akis', ust: 'Aynı sohbette, adım adım', baslik: 'Bir fotoğraftan dört düzenleme', adimlar: [
      { ikon: 'camera', baslik: 'Stüdyo', metin: 'Arka planı temizle' },
      { ikon: 'sparkles', baslik: 'Kış sahnesi', metin: 'Ortamı değiştir' },
      { ikon: 'sun', baslik: 'Işık ve nesne', metin: 'Işığı ısıt, fincanı kaldır' },
      { ikon: 'smile', baslik: 'Baloncuk ekle', metin: 'İki görseli birleştir' },
    ] },
    { id: 'gemini-istekler', tur: 'istek', ust: 'Dört düzenleme isteği', arac: 'Gemini', kucuk: true, metin: `1) ${GEMINI_1}\n2) Kış sahnesi: karlı pencere önü, ahşap tepsi, sıcak çikolata, mum.\n3) Işığı ısıt; sonra fincanı kaldır. Her seferinde tek değişiklik.\n4) Baloncuk sabunun yanında, sabuna sarılıyor.` },
    { id: 'filigran', tur: 'madde', ust: 'Bilmen gerekenler', baslik: 'Gemini görsellerinde işaret', maddeler: [
      { ikon: 'eye', metin: 'Köşede **görünür bir Gemini işareti** olabilir; ayarlardan kapatılabiliyor.' },
      { ikon: 'scan', metin: 'Görselde ayrıca **görünmez bir dijital işaret** (SynthID) vardır; kapatılamaz.' },
      { ikon: 'hourglass', metin: 'Ücretsiz pakette **günlük üretim sınırı** var; ertesi gün yenilenir.' },
    ] },
    // 5.3
    { id: 'b53', tur: 'bolum', no: '5.3', baslik: 'Canva\'nın yapay zekâ araçları', sure: 8, araclar: 'Canva' },
    { id: 'canva-araclar', tur: 'kartlar', ust: 'Canva\'da yapay zekâ', baslik: 'Dört hızlı araç', sutun: 4, kartlar: [
      { ikon: 'eraser', baslik: 'Sihirli Silgi', metin: 'Fotoğraftaki istenmeyen nesneyi siler' },
      { ikon: 'scan', baslik: 'Sihirli Genişletme', metin: 'Fotoğrafın kenarlarını yapay zekâyla büyütür' },
      { ikon: 'layers-2', baslik: 'Arka Plan Sökücü', metin: 'Ürünü arka plandan ayırır' },
      { ikon: 'wand-sparkles', baslik: 'Yazıdan görsel', metin: 'Tasarımın içinde görsel üretir' },
    ], not: 'Bu araçların çoğu Canva Pro\'da. Canva Pro\'yu ücretsiz deneme süresiyle deneyebilirsin.' },
    { id: 'genislet', tur: 'karsilastir', ust: 'En çok işe yarayan', baslik: 'Kare fotoğraftan hikâye görseli', ortaIkon: 'arrow-right', sagVurgu: true,
      sol: { ikon: 'image', baslik: 'Elindeki fotoğraf', maddeler: ['Kare ya da yatay', 'Hikâyeye koyunca kenarlar boş kalır'] },
      sag: { ikon: 'scan', baslik: 'Sihirli Genişletme', maddeler: ['Dikey 9:16 seç', 'Boş kenarları yapay zekâ doldurur', 'Ürün aynı kalır'] } },
    // 5.4
    { id: 'b54', tur: 'bolum', no: '5.4', baslik: 'Ürün fotoğrafını profesyonel hâle getirmek: Photoroom ve Gemini', sure: 10, araclar: 'Photoroom, Gemini' },
    { id: 'telefon', tur: 'alinti', zemin: 'kirmizi', ust: 'İyi haber', metin: 'Stüdyoya gerek yok.\n__Telefon fotoğrafı yeter.__', alt: 'Yeter ki ürün net ve iyi ışıkta çekilmiş olsun.' },
    { id: 'cekim-ipucu', tur: 'kartlar', ust: 'Telefonla çekerken', baslik: 'Yapay zekâya iyi bir başlangıç ver', sutun: 4, sik: true, kartlar: [
      { ikon: 'sun', baslik: 'Gün ışığı', metin: 'Pencere kenarı; flaş yok' },
      { ikon: 'scan', baslik: 'Net', metin: 'Ürüne dokunarak odakla' },
      { ikon: 'crop', baslik: 'Kadraj', metin: 'Ürünün tamamı görünsün' },
      { ikon: 'layers', baslik: 'Sade zemin', metin: 'Düz bir yüzey yeter' },
    ] },
    { id: 'photoroom-akis', tur: 'akis', ust: 'Photoroom', baslik: 'Dört adımda temiz ürün fotoğrafı', adimlar: [
      { ikon: 'upload', baslik: 'Fotoğrafı yükle', metin: 'Arka plan kendiliğinden silinir' },
      { ikon: 'image', baslik: 'Yapay zekâ arka planı', metin: 'Ortamı yazarak tarif et' },
      { ikon: 'sun', baslik: 'Gölge ekle', metin: 'Ürün havada durmasın' },
      { ikon: 'download', baslik: 'İndir', metin: 'Ücretsizde filigranlı' },
    ] },
    { id: 'ayni-mi', tur: 'madde', ust: 'En önemli kontrol', baslik: 'Ürün aynı kaldı mı?', maddeler: [
      { ikon: 'search', metin: 'Orijinal fotoğrafla **yan yana** koy ve yakınlaştır.' },
      { ikon: 'list-checks', metin: 'Şekil, renk, kenarlar, desen, etiket, yazı: **hepsi aynı mı?**' },
      { ikon: 'ban', metin: 'Ürün değiştiyse **kullanma.** Müşteri gördüğü ürünü almak ister.' },
    ] },
    // 5.5
    { id: 'b55', tur: 'bolum', no: '5.5', baslik: 'Aynı stilde seri görseller: karakter ve ortam tutarlılığı', sure: 8, araclar: 'ChatGPT, Gemini' },
    { id: 'seri-neden', tur: 'karsilastir', ust: 'Neden seri?', baslik: 'Profilin bir vitrin', orta: 'vs',
      sol: { ikon: 'frown', baslik: 'Her görsel farklı', isaret: 'x', maddeler: ['Farklı ışık, farklı açı', 'Profil karışık görünür'] },
      sag: { ikon: 'smile', baslik: 'Aynı stil', maddeler: ['Aynı ışık, açı ve zemin', 'Profil düzenli bir vitrin gibi', 'Ziyaretçi takip etmeye karar verir'] } },
    { id: 'stil-tarifi', tur: 'kartlar', ust: 'Üç yöntem', baslik: 'Stili sabit tutmanın yolları', sutun: 3, kartlar: [
      { ikon: 'file-text', baslik: 'Stil tarifi', metin: 'Işık, açı, zemin ve stili bir kez yaz; her istekte aynen kullan' },
      { ikon: 'message-circle', baslik: 'Aynı sohbet', metin: '"Aynı stil tarifini kullan; sadece ürünü değiştir"' },
      { ikon: 'image', baslik: 'Örnek görsel', metin: 'Beğendiğin görseli yükle: "Bu görselin stilinde"' },
    ] },
    { id: 'seri-istek', tur: 'istek', ust: 'Stil tarifiyle seri görsel', arac: 'ChatGPT', kucuk: true, metin: SERI_1 },
    { id: 'karakter-ortam', tur: 'karsilastir', ust: 'Referans odaklı üretim', baslik: 'Karakter ve ortam tutarlılığı', orta: '+', sagVurgu: false,
      sol: { ikon: 'smile', baslik: 'Karakter', maddeler: ['Karakter sayfasını yükle', '"Baloncuk hiç değişmesin"', 'Aynı renk, aynı yüz, aynı oran'] },
      sag: { ikon: 'house', baslik: 'Ortam', maddeler: ['Beğendiğin sahneyi referans yap', '"Aynı banyoda, aynı ışıkta"', 'Sahneler bir hikâye gibi birbirini izler'] },
      not: 'Videoda sahne sürekliliği için de aynı yöntemi kullanacağız (Modül 8).' },
    // 5.6
    { id: 'b56', tur: 'bolum', no: '5.6', baslik: 'Profesyonel görsel araçları: Nano Banana Pro, Kling ve OpenArt', sure: 10, araclar: 'Gemini, Kling, OpenArt' },
    { id: 'ekosistem', tur: 'akis', ust: 'Görsel üretim ekosistemleri', baslik: 'Model, uygulama, çatı', adimlar: [
      { ikon: 'cpu', baslik: 'Model', metin: 'Görseli üreten beyin: Nano Banana, GPT Image, Kling, Seedream' },
      { ikon: 'app-window', baslik: 'Uygulama', metin: 'Modeli kullandığın yer: Gemini, ChatGPT, Kling' },
      { ikon: 'layers', baslik: 'Çatı platform', metin: 'Birçok model tek hesapta: OpenArt' },
    ], not: 'Aynı model birden fazla uygulamada olabilir. Önce işi seç, sonra modeli.' },
    { id: 'pro-tablo', tur: 'tablo', ust: 'Profesyonel araçlar', baslik: 'Hangisi, ne zaman?', sik: true, basliklar: ['Araç', 'Ne zaman?', 'Koşul'], satirlar: [
      ['Nano Banana Pro', 'Çok referanslı sahne, 4K, uzun ve doğru yazı', 'Ücretli Google AI paketi'],
      ['Kling', 'Videoya gidecek karakteri ve ürünü hazırlamak', 'Ücretsiz kredi; filigran, ticari kullanım ücretli'],
      ['OpenArt', 'Aynı isteği farklı modellerde denemek, karakter kaydetmek', 'Deneme kredisi; ticari kullanım ücretli'],
    ] },
    { id: 'nano-pro', tur: 'madde', ust: 'Nano Banana Pro', baslik: 'Ücretsiz sürümden farkı', maddeler: [
      { ikon: 'images', metin: '**14\'e kadar referans görseli** tek sahnede birleştirir.' },
      { ikon: 'users', metin: 'Birden fazla kişiyi ve ürünü **tutarlı** tutar.' },
      { ikon: 'expand', metin: '**2K ve 4K** çıktı verir; baskıya da uygun.' },
      { ikon: 'type', metin: '**Uzun ve doğru yazı:** afiş, ambalaj, menü.' },
    ] },
    { id: 'pro-istek', tur: 'istek', ust: 'Dört referansla tek sahne', arac: 'Gemini · Nano Banana Pro', kucuk: true, metin: PRO_ISTEK },
    { id: 'openart-akis', tur: 'akis', ust: 'OpenArt', baslik: 'Aynı istek, farklı modeller', adimlar: [
      { ikon: 'image', baslik: 'Görsel oluştur', metin: 'Create → Image' },
      { ikon: 'sliders-horizontal', baslik: 'Model seç', metin: 'Listeden bir model' },
      { ikon: 'repeat', baslik: 'Modeli değiştir', metin: 'Aynı istekle tekrar üret' },
      { ikon: 'user', baslik: 'Karakter kaydet', metin: 'Baloncuk her yerde aynı' },
    ] },
    { id: 'is-sec', tur: 'alinti', zemin: 'koyu', ust: 'Aklında kalsın', metin: 'Önce __işi__ seç, sonra modeli.', alt: 'Ürün korunacaksa Gemini; yazı çoksa ChatGPT ya da Nano Banana Pro; karakter videoya gidecekse Kling ya da OpenArt.' },
    // 5.7
    { id: 'b57', tur: 'bolum', no: '5.7', baslik: 'Eskizden, fotoğraftan ve modelle görsel üretmek', sure: 8, araclar: 'ChatGPT, Gemini' },
    { id: 'uc-yol', tur: 'kartlar', ust: 'Yazıdan başka yollar', baslik: 'Elindekinden başla', sutun: 3, kartlar: [
      { ikon: 'pencil-line', baslik: 'Eskizden', metin: 'Kâğıda çizdiğin fikri gerçekçi görsele çevir' },
      { ikon: 'camera', baslik: 'Fotoğraftan', metin: 'Yeni açı, yakın çekim, ışık ve filtre' },
      { ikon: 'user', baslik: 'Modelle', metin: 'Ürünü bir insanın elinde ya da üzerinde göster' },
    ] },
    { id: 'eskiz-istek', tur: 'istek', ust: 'Eskizden ürün görseli', arac: 'ChatGPT', kucuk: true, metin: ESKIZ_ISTEK },
    { id: 'model-kural', tur: 'madde', ust: 'İnsan modelle görsel', baslik: 'Dört kural', maddeler: [
      { ikon: 'hand', metin: '**Yüz yerine eller:** daha doğal, daha güvenli.' },
      { ikon: 'ban', metin: 'Gerçek bir kişiye ya da **ünlüye benzetme.**' },
      { ikon: 'shield-check', metin: 'Ürün **birebir aynı** kalsın; olduğundan farklı gösterme.' },
      { ikon: 'tag', metin: 'Gerçekçi insan görselinde **yapay zekâ etiketini** aç (Modül 13).' },
    ] },
    { id: 'model-istek', tur: 'istek', ust: 'Ürün, insan modelin elinde', arac: 'Gemini', kucuk: true, metin: MODEL_ISTEK },
    // 5.8
    { id: 'b58', tur: 'bolum', no: '5.8', baslik: 'Uygulama: ürün ve maskot görselleri', sure: 8, araclar: 'ChatGPT, Gemini, Canva' },
    { id: 'uc-arac', tur: 'istek', ust: 'Aynı istek, üç araç', arac: 'ChatGPT · Gemini · Canva', kucuk: true, metin: KARSILASTIR },
    { id: 'karsilastirma', tur: 'tablo', ust: 'Sonuç', baslik: 'Hangi araç ne zaman?', sik: true, basliklar: ['Araç', 'En iyi olduğu iş', 'Zayıf yanı'], satirlar: [
      ['ChatGPT', 'Yaratıcı sahne, görselde yazı', 'Gerçek ürünü korumakta zorlanabilir'],
      ['Gemini', 'Gerçek ürünü koruyarak düzenleme', 'Ücretsizde günlük sınır'],
      ['Canva', 'Tasarım içinde hızlı görsel', 'Kalite geride kalabilir'],
      ['Photoroom', 'Temiz ürün fotoğrafı', 'Ücretsizde filigran'],
      ['Nano Banana Pro', 'Çok referans, 4K, uzun yazı', 'Ücretli paket'],
      ['OpenArt', 'Modelleri tek yerde denemek', 'Kredi çabuk biter'],
    ] },
    { id: 'uygulama', tur: 'akis', ust: 'Uygulama', baslik: 'Kendi markan için beş görsel', adimlar: [
      { ikon: 'camera', baslik: 'Ürün fotoğrafı', metin: 'Photoroom ya da Gemini ile temizle' },
      { ikon: 'images', baslik: '3 seri görsel', metin: 'Aynı stil tarifiyle' },
      { ikon: 'smile', baslik: '2 maskot görseli', metin: 'Karakter sayfasıyla' },
    ] },
    { id: 'ozet', tur: 'madde', ust: 'Modül 5 özeti', baslik: 'Neler öğrendik?', kucuk: true, maddeler: [
      { ikon: 'sparkles', metin: '**ChatGPT** yaratıcı sahne ve yazı; **Gemini** gerçek ürünü koruyarak düzenleme.' },
      { ikon: 'eraser', metin: '**Canva** tasarım içinde hızlı düzeltme; **Photoroom** telefon fotoğrafını temizler.' },
      { ikon: 'search', metin: 'Gerçek ürünü düzenlediğinde **orijinalle yan yana** kontrol et.' },
      { ikon: 'images', metin: '**Stil tarifi**, **karakter sayfası** ve **ortam referansı** ile tutarlı seri görsel üret.' },
      { ikon: 'layers', metin: 'Profesyonel işte **Nano Banana Pro, Kling, OpenArt**: önce işi seç, sonra modeli.' },
      { ikon: 'pencil-line', metin: 'Eskizden, fotoğraftan ve insan modelle görsel üret; **ürünü olduğundan farklı gösterme.**' },
    ] },
  ],
  dersler: [
    {
      no: '5.1', baslik: 'ChatGPT ile görsel üretmek', sure: 10, araclar: 'ChatGPT',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `Beşinci modüle hoş geldin. Markamızın kimliği hazır. Şimdi sosyal medyada paylaşacağımız görselleri üretmeye başlıyoruz.`,
          `Bu modülde önce dört temel araç kullanacağız ve her birini en iyi olduğu işte kullanacağız. Modülün sonunda da profesyonellerin kullandığı araçlara bakacağız.`,
        ]],
        ['goster', 'harita'],
        ['soyle', [
          `Sıfırdan yaratıcı bir görsel ya da üzerinde yazı olan bir görsel istiyorsak ChatGPT. Elimizdeki gerçek ürün fotoğrafını bozmadan düzenlemek istiyorsak Gemini. Tasarımın içinde hızlı bir düzeltme yapacaksak Canva. Telefonla çektiğimiz ürün fotoğrafını temiz bir satış fotoğrafına çevireceksek Photoroom.`,
          `Daha profesyonel işler için de üç araç var: Çok sayıda referans görseli tek sahnede birleştiren ve 4K üreten Nano Banana Pro; farklı modelleri tek yerde denediğimiz OpenArt; karakterimizi videoya hazırladığımız Kling.`,
          `Bu ayrımı bilmek çok önemli; çünkü yanlış aracı seçersen saatlerce uğraşıp yine istediğini alamayabilirsin.`,
        ]],
        ['goster', 'b51'],
        ['goster', 'chatgpt-guc'],
        ['soyle', [
          `ChatGPT ile başlayalım. ChatGPT'nin üç güçlü yanı var.`,
          `Bir: Yaratıcı sahneler. Gerçekte çekilmesi imkânsız görüntüleri üretebilir. İki: Görselin üzerine yazı yazabilir; Türkçe başlıklarda da artık oldukça başarılı. Üç: Görselin sadece bir bölgesini seçip değiştirebilirsin; geri kalanı aynı kalır.`,
        ]],
        ['goster', 'minyatur'],
        ['soyle', [
          `Bugün sosyal medyada çok beğeni alan bir tarzla başlayacağız: minyatür dünya.`,
          `Bu tarzda ürün dev gibidir, insanlar ise minicik. Ürünün bir şehre, bir dağa ya da bir parka dönüşür. İnsanlar bu görsellerde durur, ayrıntılara bakar ve arkadaşlarına gönderir. Akışta durdurmak ve paylaştırmak, tam istediğimiz şey.`,
        ]],
        ['goster', 'minyatur-istek'],
        ['soyle', `İstekte lavanta sabunumuzu karlı bir dağa çevirdim: Köpükler kar oluyor, minik kayakçılar köpüklü yamaçtan kayıyor. Üstüne de "Lavanta sezonu açıldı" yazısını ekledim.`],
        ['yap', { ekran: 'ChatGPT', adimlar: [
          `ChatGPT'de **Yeni sohbet** aç, isteği yapıştır, **Enter**.`,
          `Görsel hazırlanırken **olcu** slaytına geç ve anlatmaya devam et.`,
        ], istek: MINYATUR }],
        ['goster', 'olcu'],
        ['soyle', [
          `Görsel hazırlanırken ölçüleri konuşalım; bir sonraki modülde ayrıntısına gireceğiz.`,
          `Instagram gönderisi ve Reels için dikey görsel iste. Pazaryeri ürün görselleri genellikle kare ve açık zeminli olur. Web sitesinin üst görseli içinse yatay iste ve üzerine yazı koyacağın yere boşluk bırakmasını söyle.`,
          `ChatGPT her oranı birebir üretemeyebilir. Örneğin Instagram'ın 4'e 5 oranını tam tutturamazsa, görseli Canva'da kırparız.`,
        ]],
        ['soyle', `Görselimiz geldi. Bakalım: Dev lavanta sabunu, köpükten kar, minik kayakçılar... Şimdi yazıya yakından bakalım; "LAVANTA SEZONU AÇILDI". Harf harf kontrol ediyorum.`],
        ['dal', [
          { kosul: 'Yazı doğruysa:', soyle: `Yazı kusursuz. Şimdi bu görselde sadece küçük bir bölgeyi değiştireceğim.` },
          { kosul: 'Yazıda hata varsa:', soyle: `Şu harfte hata var. Önce bölge seçerek düzeltmeyi göstereceğim; aynı yöntemle yazıyı da seçip "Yazıyı tam olarak şöyle yaz" diyerek düzeltebilirsin.` },
        ]],
        ['goster', 'secim'],
        ['yap', { ekran: 'ChatGPT, aynı sohbet', adimlar: [
          `Görsele tıkla; düzenleme ekranı açılsın.`,
          `Sağ üstteki **Seç** (fırça) aracına tıkla ve görselin sağ üst köşesindeki gökyüzünü boya. [KONTROL ET]`,
          `Açılan kutuya düzeltme isteğini yaz, **Enter**.`,
          `Yeni görseli eskisiyle karşılaştır; sadece seçilen bölgenin değiştiğini göster.`,
          `Görselin üzerindeki **İndir** simgesine tıkla ve **minyatur.png** olarak kaydet.`,
        ], istek: SECIM_DUZELT }],
        ['soyle', [
          `Bak, sadece boyadığım bölgeye bir teleferik eklendi. Kayakçılar, yazı, sabun; geri kalan her şey aynı.`,
          `Bu yöntem, beğendiğin bir görseldeki küçük bir kusuru düzeltmenin en hızlı yolu. Bütün görseli yeniden üretmek yerine sadece sorunlu bölgeyi seçiyorsun.`,
        ]],
        ['sonuc', `Üzerinde "LAVANTA SEZONU AÇILDI" yazan minyatür dünya görseli ve bölge seçilerek teleferik eklenmiş hâli (minyatur.png).`],
      ],
    },
    {
      no: '5.2', baslik: 'Görsel düzenleme: arka plan, renk, detay ve nesne (Gemini)', sure: 10, araclar: 'Gemini',
      akis: [
        ['goster', 'b52'],
        ['goster', 'gemini-guc'],
        ['soyle', [
          `ChatGPT hayal ettiğimiz şeyi üretmekte çok iyi. Ama satış yapacaksak çoğu zaman elimizdeki gerçek ürünü göstermemiz gerekir. İşte burada Gemini devreye giriyor.`,
          `Gemini'nin görsel modeline "Nano Banana" deniyor; şu anki ücretsiz sürümünün adı Nano Banana 2. En büyük gücü, yüklediğin fotoğraftaki ürünü koruyarak sadece istediğin şeyi değiştirmesi. Ürünün şekli, rengi, deseni aynı kalır; ortam, ışık ya da mevsim değişir.`,
          `Bir de iki farklı görseli birleştirebilir. Örneğin ürünümüzü ve maskotumuzu aynı karede buluşturabilir.`,
        ]],
        ['goster', 'duzenleme-turleri'],
        ['soyle', [
          `Yapay zekâyla bir görseli dört şekilde düzenleyebiliriz.`,
          `Bir: Arka plan. Ürün aynı kalır, ortam değişir: "Arka planı beyaz mermer yap."`,
          `İki: Renk ve ışık. "Işığı daha sıcak yap", "Rengi biraz daha canlı yap."`,
          `Üç: Detay. "Sabunun dokusunu netleştir", "Kenarlardaki lekeyi temizle."`,
          `Dört: Nesne. Bir şeyi kaldırmak ya da eklemek: "Fincanı kaldır", "Yanına bir mum ekle."`,
          `Kural Modül 3'teki gibi: Her mesajda tek değişiklik ve her seferinde "Geri kalan her şey aynı kalsın."`,
        ]],
        ['goster', 'sirali'],
        ['soyle', `Telefonla çektiğim sıradan bir sabun fotoğrafını aynı sohbette adım adım düzenleyeceğim. Önce arka planı temizleyip stüdyo fotoğrafı yapacağım, sonra kış sahnesine taşıyacağım, sonra ışığı ve nesneleri düzelteceğim, en son da Baloncuk'u ekleyeceğim.`],
        ['goster', 'gemini-istekler'],
        ['soyle', `Her isteğin başında aynı cümle var: "Sabunu hiç değiştirme." Gemini'ye neyin aynı kalacağını her seferinde açıkça söylüyoruz.`],
        ['yap', { ekran: 'Gemini (gemini.google.com)', adimlar: [
          `Gemini'de **Yeni sohbet** aç.`,
          `**+** simgesine tıkla, **Dosya yükle**'yi seç, **urun-foto.jpg** dosyasını seç. [KONTROL ET]`,
          `Birinci isteği yapıştır, **Enter**.`,
          `Sonuç gelince orijinal fotoğrafla yan yana göster.`,
        ], istek: GEMINI_1 }],
        ['soyle', [
          `Bak, mutfak tezgâhındaki sıradan fotoğraf bir stüdyo çekimine dönüştü. Arka plandaki gereksiz eşyalar gitti, ışık düzeldi, sabunun altında doğal bir gölge var.`,
          `Ama asıl önemli olan sabun: Rengi, şekli, kenarları ve üzerindeki desen aynı. İşte Gemini'nin farkı bu.`,
        ]],
        ['yap', { ekran: 'Gemini, aynı sohbet', adimlar: [
          `İkinci isteği yapıştır, **Enter**.`,
        ], istek: GEMINI_2 }],
        ['soyle', [
          `Şimdi aynı sabunu bir kış sahnesine taşıdık: karlı pencere, sıcak çikolata, yanan mum.`,
          `Bu yöntemle her mevsim, her özel gün için yeni bir çekim yapmadan yeni görseller üretebilirsin. Yılbaşı, Anneler Günü, yaz tatili... Ürünün aynı, sahne değişiyor.`,
          `Şimdi bu görselde iki küçük düzenleme yapacağım; ama ikisini tek mesajda değil, sırayla.`,
        ]],
        ['yap', { ekran: 'Gemini, aynı sohbet', adimlar: [
          `Işık isteğini yapıştır, **Enter**.`,
          `Sonuç gelince nesne isteğini yapıştır, **Enter**.`,
          `Son iki görseli yan yana göster: ışık ve fincan.`,
        ], istek: [
          { baslik: 'Renk ve ışık', metin: GEMINI_RENK },
          { baslik: 'Nesne çıkarma', metin: GEMINI_NESNE },
        ] }],
        ['soyle', [
          `Önce ışık ısındı; sahne artık bir kış akşamı gibi. Sonra fincan kalktı ve yerine tepsinin devamı geldi. Sabun ise hiç değişmedi.`,
          `Bu düzenlemeleri bir fotoğraf programında yapmak bilgi ve zaman ister. Burada tek bir cümle yetti.`,
        ]],
        ['yap', { ekran: 'Gemini, aynı sohbet', adimlar: [
          `**+** simgesine tıkla, **baloncuk-karakter-sayfasi.png** dosyasını yükle.`,
          `Birleştirme isteğini yapıştır, **Enter**.`,
        ], istek: GEMINI_3 }],
        ['dal', [
          { kosul: 'Birleştirme başarılıysa:', soyle: `İşte Baloncuk, kış sahnesinde sabunumuza sarılıyor. İki ayrı görseli tek bir sahnede birleştirdik. Bu, sevimli ve paylaşılmaya çok uygun bir gönderi.` },
          { kosul: 'Sabun ya da Baloncuk değiştiyse:', soyle: `Birleştirmede şu ayrıntı değişti. Aynı sohbette "Sabun ilk fotoğraftaki gibi olsun" ya da "Baloncuk karakter sayfasındaki gibi olsun" diyerek tek bir düzeltme isteyeceğim.` },
        ]],
        ['goster', 'filigran'],
        ['soyle', [
          `Gemini görselleriyle ilgili üç şeyi bilmen gerekiyor.`,
          `Bir: Görselin köşesinde görünür bir Gemini işareti olabilir. Ayarlardan bu işareti kapatabiliyorsun.`,
          `İki: Görselde ayrıca gözle görülmeyen bir dijital işaret var. Buna SynthID deniyor ve kapatılamıyor. Yani görselin yapay zekâ ile üretildiği tespit edilebiliyor. Bunun sosyal medyadaki etiket kurallarıyla ilgisini Modül 13'te konuşacağız.`,
          `Üç: Ücretsiz pakette günlük bir üretim sınırı var. Bittiğinde ertesi gün yenileniyor.`,
        ]],
        ['sonuc', `Aynı telefon fotoğrafından adım adım düzenlenmiş görseller: stüdyo çekimi, kış sahnesi, ışığı ısıtılmış ve fincanı kaldırılmış hâli, Baloncuk'un sabuna sarıldığı birleştirilmiş görsel.`],
        ['dikkat', `Görünür işareti kapatma ayarı Ağustos 2026'da geldi ve bazı ülkelerde sunulmuyor. Çekim günü Gemini ayarlarında "Medya filigranı" seçeneğini kontrol et; yoksa bu cümleyi "Ücretli paketlerde görünür işaret olmuyor" diye değiştir. [KONTROL ET]`],
      ],
    },
    {
      no: '5.3', baslik: 'Canva\'nın yapay zekâ araçları', sure: 8, araclar: 'Canva',
      akis: [
        ['goster', 'b53'],
        ['goster', 'canva-araclar'],
        ['soyle', [
          `Canva'yı bir tasarım aracı olarak tanıyoruz ama içinde çok kullanışlı yapay zekâ araçları da var. Dördüne bakacağız.`,
          `Sihirli Silgi: Fotoğraftaki istenmeyen bir nesnenin üzerini boyarsın, yapay zekâ onu siler ve arkasını doldurur.`,
          `Sihirli Genişletme: Fotoğrafın kenarlarını büyütür. Kare bir fotoğrafı, eksik kısımlarını yapay zekâya tamamlatarak dikey hâle getirirsin.`,
          `Arka Plan Sökücü: Ürünü tek tıkla arka plandan ayırır.`,
          `Bir de yazıdan görsel üretme aracı var; tasarımın içinden çıkmadan görsel üretebilirsin.`,
          `Bu araçların çoğu Canva Pro'da. Canva Pro'yu ücretsiz deneme süresiyle deneyebilirsin.`,
        ]],
        ['yap', { ekran: 'Canva (canva.com)', adimlar: [
          `**Tasarım oluştur**'a tıkla, **Fotoğraf düzenle**'yi seç ve **urun-foto.jpg** dosyasını yükle. [KONTROL ET]`,
          `Fotoğrafa tıkla, üstteki **Düzenle**'ye tıkla, **Sihirli Silgi**'yi seç. [KONTROL ET]`,
          `Fırçayla arka plandaki istenmeyen nesnenin (kaşık, kapak) üzerini boya; **Sil**'e tıkla.`,
          `Önce ve sonrayı göstermek için geri al / ileri al (**Ctrl+Z**, **Ctrl+Y**) yap.`,
        ] }],
        ['soyle', `Bak, tezgâhtaki kaşık gitti ve yerine sanki hiç orada değilmiş gibi tezgâhın devamı geldi. Ürünün kendisine dokunmadık.`],
        ['goster', 'genislet'],
        ['soyle', [
          `Şimdi en çok işine yarayacak araca geçelim: Sihirli Genişletme.`,
          `Elinde kare ya da yatay bir ürün fotoğrafı var ve onu Instagram hikâyesinde kullanmak istiyorsun. Hikâye dikey olduğu için fotoğrafın altı ve üstü boş kalır. Sihirli Genişletme bu boşlukları yapay zekâyla doldurur.`,
        ]],
        ['yap', { ekran: 'Canva, aynı tasarım', adimlar: [
          `Fotoğrafa tıkla, **Düzenle → Sihirli Genişletme**'yi seç. [KONTROL ET]`,
          `Oran olarak **Hikâye (9:16)**'yı seç, **Genişlet**'e tıkla.`,
          `Sunulan seçeneklerden birini seç, **Bitti**'ye tıkla.`,
        ] }],
        ['soyle', [
          `İşte kare fotoğrafımız dikey bir hikâye görseline dönüştü. Tezgâhın devamı ve duvarın üst kısmı yapay zekâ tarafından eklendi.`,
          `Genişletilen kısımlara yakından bak. Bazen tuhaf ayrıntılar çıkabilir. Beğenmezsen diğer seçeneklere bak ya da yeniden üret.`,
        ]],
        ['sonuc', `Canva'da istenmeyen nesnesi silinmiş ve dikey 9:16 hikâye ölçüsüne genişletilmiş ürün fotoğrafı.`],
        ['dikkat', [
          `Canva'da Türkçe menü adları farklı olabilir ("Magic Eraser", "Magic Expand" İngilizce de görünebilir). Çekim günü kontrol et. [KONTROL ET]`,
          `Pro hesabın yoksa araçları açtığında Pro uyarısı çıkar; videoda deneme süresini başlatmayı göster ya da uyarıyı göstererek geç.`,
        ]],
      ],
    },
    {
      no: '5.4', baslik: 'Ürün fotoğrafını profesyonel hâle getirmek: Photoroom ve Gemini', sure: 10, araclar: 'Photoroom, Gemini',
      akis: [
        ['goster', 'b54'],
        ['goster', 'telefon'],
        ['soyle', [
          `E-ticarette en büyük masraflardan biri ürün fotoğrafı. Profesyonel bir çekim için stüdyo, ışık ve fotoğrafçı gerekir.`,
          `İyi haber şu: Artık telefon fotoğrafı yeter. Yeter ki ürün net ve iyi ışıkta çekilmiş olsun.`,
        ]],
        ['goster', 'cekim-ipucu'],
        ['soyle', [
          `Telefonla çekerken dört şeye dikkat et. Gün ışığında, pencere kenarında çek; flaş kullanma. Ekranda ürüne dokunarak odakla ki net çıksın. Ürünün tamamı kadrajda olsun; kenarları kesilmesin. Zemin sade olsun; düz bir masa yüzeyi yeter.`,
          `Yapay zekâ ne kadar iyi bir fotoğrafla başlarsa sonuç o kadar iyi olur.`,
        ]],
        ['goster', 'photoroom-akis'],
        ['soyle', `Photoroom, e-ticaret satıcılarının en çok kullandığı uygulamalardan biri. Telefon uygulaması da var, web sitesi de. Ben web sitesinden göstereceğim.`],
        ['yap', { ekran: 'Photoroom (photoroom.com)', adimlar: [
          `Photoroom'da **Fotoğrafla başla** (ya da **Yükle**) düğmesine tıkla ve **urun-foto.jpg** dosyasını seç. [KONTROL ET]`,
          `Arka planın kendiliğinden silindiğini göster.`,
          `Sol menüden **Arka plan**'a tıkla, **Yapay zekâ arka planları**'nı seç; açıklama kutusuna arka plan tarifini yaz ve **Oluştur**'a tıkla. [KONTROL ET]`,
          `Sunulan seçeneklerden birini seç.`,
          `**Gölgeler** bölümünden **Yapay zekâ gölgeleri**'ni aç. [KONTROL ET]`,
          `**İndir**'e tıkla; indirilen görselde filigranı göster.`,
        ], istek: PHOTOROOM_ARKA }],
        ['soyle', [
          `Bak: Fotoğrafı yükler yüklemez arka plan silindi. Sonra arka planı yazarak tarif ettim ve Photoroom ürünü bu ortama yerleştirdi. Gölgeyi de ekleyince ürün havada durmuyor, gerçekten tezgâhın üzerinde duruyormuş gibi görünüyor.`,
          `Ücretsiz pakette indirdiğin görselde Photoroom filigranı var ve bu görseli ticari olarak kullanamıyorsun. Satış için kullanacaksan ücretli pakete geçmen gerekiyor.`,
        ]],
        ['soyle', `Şimdi aynı ürünü Gemini ile bir yaşam sahnesine yerleştirelim. Photoroom temiz bir ürün fotoğrafı için çok iyi; Gemini ise ürünü daha karmaşık, hikâyesi olan bir sahneye koymakta güçlü.`],
        ['yap', { ekran: 'Gemini', adimlar: [
          `Gemini'de **Yeni sohbet** aç, **urun-foto.jpg** dosyasını yükle.`,
          `Sahne isteğini yapıştır, **Enter**.`,
          `Sonucu orijinal fotoğrafla yan yana koy; sabuna yakınlaştır.`,
        ], istek: SAHNE_GEMINI }],
        ['goster', 'ayni-mi'],
        ['soyle', [
          `Şimdi bu dersin en önemli adımı: Ürün aynı kaldı mı?`,
          `Orijinal fotoğrafla yeni görseli yan yana koyuyorum ve yakınlaştırıyorum. Şekline, rengine, kenarlarına, desenine bakıyorum. Ürününde etiket ya da yazı varsa onları da harf harf kontrol et.`,
          `Ürün değiştiyse o görseli kullanma. Müşteri fotoğrafta gördüğü ürünü almak ister. Başka bir ürün gelirse hem güven kaybedersin hem de iade ve şikâyetle uğraşırsın.`,
        ]],
        ['sonuc', `Photoroom'da arka planı ve gölgesi yapay zekâyla oluşturulmuş ürün fotoğrafı (filigranlı); Gemini'de akşam banyosu sahnesine yerleştirilmiş ve orijinalle karşılaştırılmış ürün.`],
      ],
    },
    {
      no: '5.5', baslik: 'Aynı stilde seri görseller: karakter ve ortam tutarlılığı', sure: 8, araclar: 'ChatGPT, Gemini',
      akis: [
        ['goster', 'b55'],
        ['goster', 'seri-neden'],
        ['soyle', [
          `Birisi gönderini beğendiğinde ne yapar? Çoğu zaman profiline girer ve diğer paylaşımlarına bakar. Takip edip etmeyeceğine o birkaç saniyede karar verir.`,
          `Her görsel farklı ışıkta, farklı açıda, farklı tarzdaysa profil karışık görünür. Aynı stilde görsellerle ise profilin düzenli bir mağaza vitrini gibi olur. İşte bu yüzden seri görsel üretmeyi öğreneceğiz.`,
        ]],
        ['goster', 'stil-tarifi'],
        ['soyle', [
          `Stili sabit tutmanın üç yolu var.`,
          `Bir: Stil tarifi. Işığı, açıyı, zemini ve stili bir kez yazarsın ve her istekte aynen kullanırsın.`,
          `İki: Aynı sohbet. İlk görseli ürettiğin sohbette devam edersin ve "Aynı stil tarifini kullan, sadece ürünü değiştir" dersin.`,
          `Üç: Örnek görsel. Beğendiğin bir görseli yüklersin ve "Bu görselin stilinde" dersin.`,
          `Ben ilk ikisini birlikte kullanacağım.`,
        ]],
        ['goster', 'seri-istek'],
        ['yap', { ekran: 'ChatGPT', adimlar: [
          `ChatGPT'de **Yeni sohbet** aç; birinci isteği yapıştır, **Enter**.`,
          `Görsel gelince ikinci isteği yaz, **Enter**.`,
          `Görsel gelince üçüncü isteği yaz, **Enter**.`,
          `Üç görseli sırayla göster.`,
          `Üç görseli masaüstüne **seri-1.png**, **seri-2.png**, **seri-3.png** adıyla indir (5.6'da kullanacaksın).`,
        ], istek: [
          { baslik: 'Seri görsel 1', metin: SERI_1 },
          { baslik: 'Seri görsel 2', metin: SERI_2 },
          { baslik: 'Seri görsel 3', metin: SERI_3 },
        ] }],
        ['soyle', [
          `Üç görsel, üç farklı sabun; ama aynı stil: tepeden çekim, pastel zemin, ortada ürün, yanında doğal bir süs. Bu üç görseli profilinde yan yana gördüğünü düşün; düzenli ve profesyonel bir vitrin.`,
          `Her ürüne kendi renginde bir zemin verdim. Böylece seri hem uyumlu hem de renkli oldu.`,
        ]],
        ['goster', 'karakter-ortam'],
        ['soyle', [
          `Ürün serisinde stili sabit tuttuk. Maskotlu içeriklerde iki şeyi daha sabit tutmamız gerekiyor: karakteri ve ortamı. Buna referans odaklı üretim diyoruz.`,
          `Soldaki karakter tutarlılığı: Baloncuk her görselde aynı görünmeli; aynı renk, aynı yüz, aynı oran. Bunun için Modül 4'te hazırladığımız karakter sayfasını yüklüyoruz ve "Baloncuk hiç değişmesin" diyoruz.`,
          `Sağdaki ortam tutarlılığı: Bir hikâye anlatıyorsan sahneler aynı mekânda geçmeli. Beğendiğin sahneyi referans yaparsın ve "aynı banyoda, aynı ışıkta" dersin. Böylece görseller bir hikâyenin kareleri gibi birbirini izler.`,
          `Bu, Modül 8'de video sahnelerini birbirine bağlarken de kullanacağımız yöntem. Deneyelim.`,
        ]],
        ['yap', { ekran: 'Gemini', adimlar: [
          `Gemini'de **Yeni sohbet** aç, **baloncuk-karakter-sayfasi.png** dosyasını yükle.`,
          `İsteği yapıştır, **Enter**.`,
          `Sonucu karakter sayfasıyla yan yana göster.`,
        ], istek: BALONCUK_SERI }],
        ['soyle', `Baloncuk köpüklerin arasında, başında minik bir duş bonesiyle yüzüyor. Ve yine aynı Baloncuk. Şimdi aynı banyoda hikâyeye devam edelim.`],
        ['yap', { ekran: 'Gemini, aynı sohbet', adimlar: [
          `Ortam isteğini yapıştır, **Enter**.`,
          `İki sahneyi yan yana göster: küvet, fayanslar, ışık ve Baloncuk.`,
        ], istek: ORTAM_SERI }],
        ['dal', [
          { kosul: 'Banyo ve Baloncuk aynıysa:', soyle: `Bak: Aynı küvet, aynı fayanslar, aynı ışık; Baloncuk da aynı. Sadece yaptığı iş değişti. Bu iki görsel bir hikâyenin iki karesi gibi. Kaydırmalı bir gönderide arka arkaya koyduğunda izleyen hikâyeyi takip eder.` },
          { kosul: 'Banyo değiştiyse:', soyle: `Baloncuk aynı ama banyonun bazı ayrıntıları değişti. Aynı sohbette "Banyo bir önceki görseldeki gibi olsun; fayansları ve küveti değiştirme" diyerek tek bir düzeltme isteyeceğim.` },
        ]],
        ['soyle', `Bu yöntemle maskotuna her hafta yeni bir sahne verebilir, aynı mekânda geçen bir dizi oluşturabilirsin.`],
        ['sonuc', `Aynı stilde üç ürün görseli (lavanta, defne, zeytinyağlı) ve aynı banyoda geçen iki Baloncuk sahnesi.`],
      ],
    },
    {
      no: '5.6', baslik: 'Profesyonel görsel araçları: Nano Banana Pro, Kling ve OpenArt', sure: 10, araclar: 'Gemini (Nano Banana Pro), Kling, OpenArt',
      akis: [
        ['goster', 'b56'],
        ['soyle', [
          `Şimdiye kadar ücretsiz başlayabileceğin araçlarla çalıştık. Bu derste daha profesyonel işler için üç araca bakacağız: Nano Banana Pro, Kling ve OpenArt.`,
          `Ama önce bir kavramı netleştirelim; çünkü bu isimler çok karışıyor.`,
        ]],
        ['goster', 'ekosistem'],
        ['soyle', [
          `Görsel üretiminde üç katman var.`,
          `Birincisi model: Görseli üreten beyin. Nano Banana, GPT Image, Kling, Seedream gibi.`,
          `İkincisi uygulama: Modeli kullandığın yer. Nano Banana'yı Gemini uygulamasında, GPT Image'ı ChatGPT'de kullanıyorsun.`,
          `Üçüncüsü çatı platform: Birçok modeli tek hesapta toplayan siteler. OpenArt bunlardan biri.`,
          `Aynı model birden fazla yerde olabilir. Bu yüzden "en iyi araç hangisi" diye değil, "bu iş için hangisi" diye sormalısın.`,
        ]],
        ['goster', 'pro-tablo'],
        ['soyle', [
          `Nano Banana Pro, Gemini'nin profesyonel görsel modeli. Çok referanslı sahnelerde, 4K çıktıda ve uzun yazılarda en güçlülerden. Ücretli Google AI paketlerinde var.`,
          `Kling'i daha çok videoyla tanıyacağız; ama görsel de üretiyor. Asıl işimize yarayan yanı şu: Karakterimizi ve ürünümüzü bir kez kaydedip hem görselde hem videoda aynı tutabiliyoruz.`,
          `OpenArt ise çatı platform: Aynı isteği farklı modellerde deneyip en iyisini seçiyorsun; karakterini de kaydedebiliyorsun.`,
        ]],
        ['goster', 'nano-pro'],
        ['soyle', [
          `Nano Banana Pro'nun ücretsiz sürümden farkı dört maddede.`,
          `Bir: On dörde kadar referans görseli tek bir sahnede birleştirebiliyor.`,
          `İki: Birden fazla kişiyi ve ürünü aynı sahnede tutarlı tutuyor.`,
          `Üç: 2K ve 4K çıktı veriyor; yani baskıya da uygun.`,
          `Dört: Uzun ve doğru yazı yazabiliyor: afiş, ambalaj, menü.`,
          `Deneyelim. Üç seri görselimizi ve Baloncuk'u tek sahnede birleştirip Üçlü Hediye Kutusu görseli yapacağız.`,
        ]],
        ['goster', 'pro-istek'],
        ['yap', { ekran: 'Gemini (gemini.google.com), ücretli paket', adimlar: [
          `Gemini'de **Yeni sohbet** aç; araçlardan **Görsel oluştur**'u seç. [KONTROL ET]`,
          `**+** simgesiyle **seri-1.png**, **seri-2.png**, **seri-3.png** ve **baloncuk-karakter-sayfasi.png** dosyalarını yükle.`,
          `İsteği yapıştır, **Enter**.`,
          `Görsel gelince görselin üzerindeki **⋮** menüsünden **Pro ile yeniden oluştur**'u (Redo with Pro) seç. [KONTROL ET]`,
          `İki sonucu yan yana göster; kutunun üzerindeki yazıya ve sabunlara yakınlaştır.`,
          `Pro görselini **İndir** (tam boyut) ile kaydet ve dosya bilgisinde çözünürlüğü göster. [KONTROL ET]`,
        ], istek: PRO_ISTEK }],
        ['dal', [
          { kosul: 'Pro sonucu belirgin şekilde daha iyiyse:', soyle: `Farkı görüyor musun? Dört referansın hepsi sahnede ve hepsi doğru: üç sabun ve Baloncuk. Kutunun üzerindeki yazı da harfi harfine doğru. Bu görseli büyük boyutta indirip baskıda bile kullanabilirim.` },
          { kosul: 'İki sonuç birbirine yakınsa:', soyle: `Bu sahnede iki sonuç birbirine yakın çıktı. İşte bu yüzden önce ücretsiz modeli deniyoruz. Pro'nun farkı daha çok referans, daha uzun yazı ve büyük boyut gerektiğinde ortaya çıkıyor.` },
        ]],
        ['soyle', `Şimdi Kling'e geçelim ve Baloncuk'u bir kez kaydedelim. Modül 7 ve Modül 8'de onu bu kayıttan hareketlendireceğiz.`],
        ['yap', { ekran: 'Kling (kling.ai)', adimlar: [
          `Kling'de sol menüden **Element** (Elements) kütüphanesini aç; **Yeni element**'e tıkla. [KONTROL ET]`,
          `**baloncuk-karakter-sayfasi.png** dosyasını yükle; varsa farklı açılardan Baloncuk görsellerini de ekle.`,
          `Adını **Baloncuk** koy, kısa bir açıklama yaz ("sabun köpüğü maskot, lila tonlu, yuvarlak gözlü"), **Kaydet**.`,
          `Kütüphanede Baloncuk'un kartını göster.`,
        ] }],
        ['soyle', [
          `Baloncuk artık Kling'in element kütüphanesinde. Bundan sonra her yeni görsel ya da videoda onu bu kütüphaneden seçeceğiz; Kling de Baloncuk'u her sahnede aynı tutmaya çalışacak.`,
        ]],
        ['goster', 'openart-akis'],
        ['soyle', `Son olarak OpenArt. Burada aynı isteği iki farklı modelde deneyeceğim.`],
        ['yap', { ekran: 'OpenArt (openart.ai)', adimlar: [
          `OpenArt'ta **Create → Image** (Görsel oluştur) ekranını aç. [KONTROL ET]`,
          `Model listesini aç ve kısaca göster; **Nano Banana** modelini seç.`,
          `İsteği yapıştır, **Create**.`,
          `Sonuç gelince modeli **Seedream** (ya da listede olan başka bir model) olarak değiştir; aynı istekle tekrar **Create**. [KONTROL ET]`,
          `İki sonucu yan yana göster; harcanan krediyi göster.`,
          `Sol menüden **Characters** (Karakterler) bölümünü aç; **Create character**'a tıkla, **baloncuk-karakter-sayfasi.png** dosyasını yükle, adını **Baloncuk** koy, kaydet. [KONTROL ET]`,
        ], istek: OPENART_ISTEK }],
        ['soyle', [
          `Aynı istek, iki model, iki farklı yorum. Birinde ışık daha başarılı, diğerinde sabunun üzerindeki yazı. Hangisini seçeceğine sen karar veriyorsun.`,
          `Baloncuk'u burada da karakter olarak kaydettim; OpenArt'ın görsel ve video araçlarında onu seçebileceğim.`,
          `Bir uyarı: OpenArt'ın deneme kredileri hızlı biter ve ticari kullanım ücretli paketlerde. Bu yüzden önce ücretsiz araçlarla dene; OpenArt'ı karşılaştırma ve özel işler için kullan.`,
        ]],
        ['goster', 'is-sec'],
        ['soyle', `Kısacası: Önce işi seç, sonra modeli. Ürün korunacaksa Gemini; yazı çoksa ChatGPT ya da Nano Banana Pro; karakter videoya gidecekse Kling ya da OpenArt.`],
        ['sonuc', `Nano Banana Pro ile üretilmiş Üçlü Hediye Kutusu görseli; Kling ve OpenArt'a kaydedilmiş Baloncuk karakteri; OpenArt'ta iki modelle üretilmiş aynı sahne.`],
        ['dikkat', [
          `Nano Banana Pro'ya erişim yolu (Pro ile yeniden oluştur, model seçici ya da "Düşünen" mod) paketlere ve ülkeye göre değişiyor. Erişimin yoksa bu bölümü sunumla anlat; önceden ürettiğin Pro görselini göster. [KONTROL ET]`,
          `Kling ve OpenArt'ta menü adları sık değişiyor. Çekimden önce element ve karakter oluşturma ekranlarını bir kez dene. [KONTROL ET]`,
        ]],
      ],
    },
    {
      no: '5.7', baslik: 'Eskizden, fotoğraftan ve modelle görsel üretmek', sure: 8, araclar: 'ChatGPT, Gemini',
      akis: [
        ['goster', 'b57'],
        ['goster', 'uc-yol'],
        ['soyle', [
          `Şimdiye kadar çoğunlukla yazıyla başladık. Ama yapay zekâya elindeki her şeyle başlayabilirsin.`,
          `Bir: Eskiz. Kâğıda çizdiğin basit bir fikir, gerçekçi bir ürün görseline dönüşebilir. Yeni bir ürün ya da ambalaj tasarlarken çok işe yarar.`,
          `İki: Fotoğraf. Elindeki tek bir fotoğraftan yeni açılar, yakın çekimler ve farklı havalar üretebilirsin.`,
          `Üç: Model. Ürününü bir insanın elinde ya da üzerinde gösterebilirsin; mankene ya da fotoğrafçıya gerek kalmadan.`,
        ]],
        ['goster', 'eskiz-istek'],
        ['yap', { ekran: 'ChatGPT', adimlar: [
          `**eskiz.jpg** dosyasını kameraya ya da ekrana göster.`,
          `ChatGPT'de **Yeni sohbet** aç; **+** ile **eskiz.jpg** dosyasını yükle.`,
          `Eskiz isteğini yapıştır, **Enter**.`,
          `Eskizle sonucu yan yana göster.`,
        ], istek: ESKIZ_ISTEK }],
        ['soyle', [
          `Bak: Kâğıttaki basit çizim, gerçek bir ürün fotoğrafına dönüştü. Oval şekil ve çiçek kabartması korundu.`,
          `Bu yöntemle yeni bir ürünü üretmeden önce nasıl görüneceğini görebilir, takipçilerine "Hangisini üretelim?" diye sorabilirsin. Bu da yorum getiren bir gönderi demek.`,
        ]],
        ['soyle', `Şimdi elimizdeki tek bir fotoğraftan yeni fotoğraflar üretelim. Bunun için Gemini'yi kullanacağım; çünkü ürünü en iyi koruyan o.`],
        ['yap', { ekran: 'Gemini', adimlar: [
          `Gemini'de **Yeni sohbet** aç; **urun-foto.jpg** dosyasını yükle.`,
          `Açı isteğini yapıştır, **Enter**.`,
          `Sonuç gelince filtre isteğini yapıştır, **Enter**.`,
        ], istek: [
          { baslik: 'Yeni açılar', metin: ACI_ISTEK },
          { baslik: 'Stil ve filtre', metin: FILTRE_ISTEK },
        ] }],
        ['soyle', [
          `Tek bir telefon fotoğrafından tepeden çekim ve dokuyu gösteren yakın çekim elde ettik. Ürün sayfasında birden fazla açı, müşterinin güvenini artırır.`,
          `Sonra aynı fotoğrafa eski film fotoğrafı havası verdik. Fotoğraf uygulamalarındaki filtreler gibi; ama tek bir cümleyle, istediğin havayı tarif ederek.`,
        ]],
        ['dikkat', `Yeni açılar üretildiğinde ürünün görünmeyen yüzünü yapay zekâ tahmin eder. Ürün sayfasında kullanmadan önce gerçek ürünle karşılaştır; farklıysa kullanma.`],
        ['goster', 'model-kural'],
        ['soyle', [
          `Şimdi ürünü bir insanın elinde göstereceğiz. Önce dört kural.`,
          `Bir: Mümkünse yüz yerine elleri göster. Hem daha doğal duruyor hem de kimseye benzeme riski yok.`,
          `İki: Gerçek bir kişiye ya da bir ünlüye benzeyen görsel üretme. Bu hem kişilik haklarını ihlal eder hem de seni hukuki risk altına sokar.`,
          `Üç: Ürün birebir aynı kalsın. Ürünü olduğundan farklı gösteren görsel, müşteriyi yanıltır.`,
          `Dört: Gerçekçi bir insan görseli kullanıyorsan, paylaşırken yapay zekâ etiketini aç. Bunu Modül 13'te ayrıntılı konuşacağız.`,
        ]],
        ['goster', 'model-istek'],
        ['yap', { ekran: 'Gemini, aynı sohbet', adimlar: [
          `Model isteğini yapıştır, **Enter**.`,
          `Sonucu orijinal ürün fotoğrafıyla yan yana göster; sabuna yakınlaştır.`,
        ], istek: MODEL_ISTEK }],
        ['dal', [
          { kosul: 'Sabun korunduysa:', soyle: `Sabunumuz bir çift elin içinde, köpükler arasında. Bu görsel, ürünün nasıl kullanıldığını gösteriyor; müşteri kendini o eller yerine koyuyor. Sabun da birebir aynı.` },
          { kosul: 'Sabun değiştiyse:', soyle: `Eller güzel ama sabunun şu kısmı değişmiş. Aynı sohbette "Sabun ilk fotoğraftaki gibi olsun" diyerek düzelteceğim. Düzelmezse bu görseli kullanmıyorum.` },
        ]],
        ['sonuc', `Eskizden üretilmiş gül sabunu görseli; tek fotoğraftan iki yeni açı ve film havası verilmiş hâli; insan modelin avuçlarında lavanta sabunu.`],
      ],
    },
    {
      no: '5.8', baslik: 'Uygulama: ürün ve maskot görselleri', sure: 8, araclar: 'ChatGPT, Gemini, Canva',
      akis: [
        ['goster', 'b58'],
        ['soyle', [
          `Bu modülde birçok farklı araçla görsel ürettik. Şimdi aynı isteği üç araca verip sonuçları karşılaştıralım. Böylece hangi işte hangi aracı seçeceğine kendin karar verebileceksin.`,
          `Yeni bir ürün düşünelim: Sevgililer Günü için kalp şeklinde bir gül sabunu.`,
        ]],
        ['goster', 'uc-arac'],
        ['yap', { ekran: 'ChatGPT, Gemini ve Canva sekmeleri', adimlar: [
          `ChatGPT'de **Yeni sohbet** aç, isteği yapıştır, **Enter**.`,
          `Gemini'de **Yeni sohbet** aç, aynı isteği yapıştır, **Enter**.`,
          `Canva'da **Tasarım oluştur → Instagram hikâyesi** aç; sol menüden **Uygulamalar**'a tıkla, yazıdan görsel aracını (**Sihirli Medya** ya da **Dream Lab**) aç; aynı isteği yapıştır, **Oluştur**. [KONTROL ET]`,
          `Üç sonucu sırayla göster; özellikle "SEVGİLİLER GÜNÜNE ÖZEL" yazısına yakınlaştır.`,
        ], istek: KARSILASTIR }],
        ['soyle', [
          `Üç sonuca bakalım. Her birinde sabunun şekline, ışığa ve özellikle yazıya bakıyorum.`,
          `Sonuçlar her seferinde değişebilir ama genel tablo genellikle şöyle olur.`,
        ]],
        ['goster', 'karsilastirma'],
        ['soyle', [
          `ChatGPT yaratıcı sahnelerde ve görsel üzerindeki yazıda güçlü; ama gerçek bir ürünü birebir korumakta zorlanabilir.`,
          `Gemini, gerçek ürünü ve maskotu koruyarak düzenlemede en güçlüsü. Ücretsiz pakette günlük bir sınırı var.`,
          `Canva'nın en büyük avantajı hız: Tasarımın içinden çıkmadan görsel üretip hemen kullanırsın. Ama görsel kalitesi diğer ikisinin gerisinde kalabilir.`,
          `Photoroom ise telefon fotoğrafını temiz bir ürün fotoğrafına çevirmekte en pratik araç; ücretsizde filigran var.`,
          `Profesyonel tarafta Nano Banana Pro çok referanslı sahnelerde ve büyük boyutta öne çıkıyor; ama ücretli. OpenArt ise farklı modelleri denemek için ideal; kredisi çabuk bitiyor.`,
          `Kısacası tek bir "en iyi" araç yok. İşe göre araç var.`,
        ]],
        ['goster', 'uygulama'],
        ['soyle', [
          `Şimdi sıra sende. Kendi ürünün için beş görsel üret.`,
          `Önce ürününün telefon fotoğrafını çek ve Photoroom ya da Gemini ile temizle. Sonra bir stil tarifi yazıp aynı stilde üç seri görsel üret. Son olarak maskotunu, karakter sayfasını kullanarak aynı mekânda geçen iki farklı sahnede göster.`,
        ]],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. ChatGPT yaratıcı sahne ve yazı için; Gemini gerçek ürünü koruyarak düzenlemek için: arka plan, renk, detay ve nesne. Canva tasarım içinde hızlı düzeltme için; Photoroom telefon fotoğrafını temizlemek için. Gerçek ürünü düzenlediğinde mutlaka orijinalle yan yana kontrol et. Seri görseller için stil tarifi, karakter sayfası ve ortam referansı kullan. Profesyonel işlerde Nano Banana Pro, Kling ve OpenArt var; ama önce işi seç, sonra modeli.`,
          `Bir sonraki modülde bu görselleri gerçek sosyal medya tasarımlarına dönüştüreceğiz: gönderiler, hikâyeler, kampanya afişleri ve kaydırmalı gönderiler.`,
        ]],
        ['sonuc', `Aynı istekle ChatGPT, Gemini ve Canva'da üretilmiş üç gül sabunu görseli ve karşılaştırması.`],
      ],
    },
  ],
  kaynaklar: [
    `Gemini görsel üretimi, günlük kota ve SynthID: [[Gemini Yardım: Görsel oluşturma ve düzenleme|https://support.google.com/gemini/answer/14286560]]. Görünür işareti kapatma ayarı (Ağustos 2026): [[PCWorld|https://www.pcworld.com/article/3213409]], [[TechRadar|https://techradar.com/ai-platforms-assistants/gemini/gemini-now-lets-you-turn-off-the-visible-watermark-on-your-ai-creations-heres-how-to-do-it-and-how-your-content-is-still-flagged-as-ai]].`,
    `Photoroom ücretsiz paket (ayda 250 dışa aktarma, filigran, ticari kullanım yok, günlük kullanım sınırları): [[Photoroom fiyatlandırma|https://www.photoroom.com/pricing]], [[Photoroom Yardım: Günlük sınırlar|https://help.photoroom.com/en/articles/15934542-daily-usage-limits]].`,
    `Canva arka plan sökücünün Pro özelliği olduğu: [[Canva fiyatlandırma|https://www.canva.com/pricing/]]. Sihirli Silgi ve Sihirli Genişletme'nin hangi pakette olduğu kaynaklarda net değil; çekim günü kontrol et.`,
    `ChatGPT'de bölge seçerek düzenleme ve görsel oranları çekim günü kontrol edilmeli.`,
    `Nano Banana 2 (Şubat 2026, Gemini'de varsayılan) ve Nano Banana Pro (14 referans görsel, 4K, birden fazla kişide tutarlılık; ücretli paketlerde "Pro ile yeniden oluştur"): [[GSMArena: Nano Banana 2|https://www.gsmarena.com/google_launches_nano_banana_2-news-71742.php]], [[Google geliştirici blogu: Nano Banana Pro|https://blog.google/technology/developers/gemini-3-pro-image-developers/]]. [KONTROL ET]`,
    `Kling elementleri (1–7 referans görselle karakter, ürün ve mekân kaydı): [[Kling O1 kullanım kılavuzu|https://kling.ai/quickstart/klingai-video-o1-user-guide]], [[Kling element kütüphanesi|https://kling.ai/release-note/release-notes/u3o4p73f2h]].`,
    `OpenArt modelleri, karakter özelliği ve kredi: [[OpenArt|https://openart.ai/features/ai-storyboard-generator/]], [[voyager.so fiyat|https://voyager.so/blog/openart-pricing]].`,
    `Yapay zekâ ile üretilen gerçekçi insan görsellerinde etiket: Meta, TikTok ve YouTube kuralları Modül 13.4'te.`,
  ],
};
