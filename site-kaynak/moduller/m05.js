// Modül 5 — Yapay Zekâ ile Görsel Üretimi (54 dk)
const MINYATUR = `Minyatür dünya tarzında bir görsel oluştur: Dev bir mor lavanta sabunu karlı bir dağa dönüşmüş. Sabunun köpükleri kar gibi; minik kayakçılar bu köpüklü yamaçtan kayıyor. Sabunun eteklerinde minik bir kayak kulübesi ve lavanta dallarından ağaçlar var.
Görselin üst kısmında büyük, beyaz harflerle şu yazı olsun: "LAVANTA SEZONU AÇILDI"
Stil: Gerçekçi minyatür fotoğrafı, yumuşak gün ışığı, renkli ve neşeli. Dikey format.`;

const SECIM_DUZELT = `Seçtiğim bölgeye minik, kırmızı bir teleferik ekle. Geri kalan her şey aynı kalsın.`;

const GEMINI_1 = `Bu fotoğraftaki sabunu hiç değiştirme. Fotoğrafı profesyonel bir stüdyo çekimi gibi yap: düz krem renkli bir zemin, yumuşak ve eşit ışık, sabunun altında doğal bir gölge.`;
const GEMINI_2 = `Aynı sabunu, kış temalı bir sahnede göster: karlı bir pencerenin önünde, ahşap bir tepside; yanında bir fincan sıcak çikolata ve yanan bir mum. Sabunun şekli, rengi ve üzerindeki desen hiç değişmesin. Dikey format.`;
const GEMINI_3 = `Şimdi iki görseli birleştir: Bu karakter sayfasındaki Baloncuk, kış sahnesindeki sabunun yanında dursun ve sabuna sarılsın. Sabun ve Baloncuk hiç değişmesin.`;

const PHOTOROOM_ARKA = `Açık renk mermer bir banyo tezgâhı, arkada bulanık yeşil bitkiler, yumuşak sabah ışığı`;

const SAHNE_GEMINI = `Bu fotoğraftaki sabunu hiç değiştirmeden sıcak bir akşam banyosu sahnesine yerleştir: beyaz bir küvetin kenarında, yanında katlanmış bir havlu ve yanan iki mum. Arka plan hafif bulanık. Sabunun şekli, rengi, kenarları ve üzerindeki desen birebir aynı kalsın. Dikey format.`;

const SERI_1 = `Seri görsel 1: Mor renkli el yapımı bir lavanta sabunu, düz pastel lila bir zeminin ortasında duruyor; yanında birkaç taze lavanta dalı.
Stil tarifi: Tepeden çekim, minimalist ürün fotoğrafı, yumuşak ve eşit ışık, hafif gölge, pastel tonlar, ürün kadrajın tam ortasında. Kare format.`;
const SERI_2 = `Seri görsel 2: Aynı stil tarifini birebir kullan. Bu kez yeşil renkli el yapımı bir defne sabunu, düz pastel adaçayı yeşili zeminde; yanında birkaç taze defne yaprağı.`;
const SERI_3 = `Seri görsel 3: Aynı stil tarifini birebir kullan. Bu kez krem renkli el yapımı bir zeytinyağlı sabun, düz pastel krem zeminde; yanında küçük bir zeytin dalı.`;

const BALONCUK_SERI = `Bu karakter sayfasındaki Baloncuk'u hiç değiştirmeden şu sahnede göster: Bir banyo küvetinde, köpüklerin arasında keyifle yüzüyor ve başında minik bir duş bonesi var. Stil karakter sayfasıyla aynı olsun. Dikey format.`;

const KARSILASTIR = `Pembe renkli, kalp şeklinde el yapımı bir gül sabunu. Beyaz bir tabakta, etrafında kurutulmuş gül yaprakları. Arka planda bulanık, sıcak bir yatak odası. Yumuşak gün ışığı, yakın çekim, profesyonel ürün fotoğrafı. Görselin altında şu yazı olsun: "SEVGİLİLER GÜNÜNE ÖZEL". Dikey format.`;

module.exports = {
  kod: 'm05',
  baslik: 'Yapay Zekâ ile Görsel Üretimi',
  ozet: `ChatGPT, Gemini, Canva ve Photoroom ile görsel üretilir ve düzenlenir; telefonla çekilmiş ürün fotoğrafları profesyonel görünüme getirilir; aynı stilde seri görseller ve maskotlu görseller üretilir.`,
  araclar: 'ChatGPT, Gemini, Canva, Photoroom',
  hazirlik: [
    `Masaüstünde şu dosyalar olsun: **urun-foto.jpg** (lavanta sabununun telefonla, mutfak tezgâhında çekilmiş sıradan bir fotoğrafı; arka planda birkaç gereksiz eşya görünsün), **baloncuk-karakter-sayfasi.png** (Modül 4).`,
    `5.3 için **urun-foto.jpg** dosyasının içinde silinecek bir nesne (örneğin bir kaşık ya da şişe kapağı) görünsün.`,
    `Canva'da arka plan silme, Sihirli Silgi ve Sihirli Genişletme Pro özellikleri olabilir. Çekimden önce kendi hesabında hangisinin açık olduğunu kontrol et; Pro yoksa Canva Pro'nun ücretsiz deneme süresini başlat. [KONTROL ET]`,
    `Photoroom hesabını önceden aç (photoroom.com). Ücretsiz pakette indirilen görselde filigran olur; videoda bunu göster.`,
    `Görsel üretimleri bir dakika kadar sürebilir; kılavuzda bekleme sırasında söyleyeceğin cümleler var. Her dersin sonucunu çekimden önce bir kez dene.`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 5', baslik: 'Yapay Zekâ ile Görsel Üretimi', alt: 'Ürün fotoğrafı, sahne, seri görsel ve maskotlu görseller', bilgi: '6 ders · 54 dakika' },
    { id: 'harita', tur: 'tablo', ust: 'Bu modülün araçları', baslik: 'Hangi iş, hangi araç?', basliklar: ['İş', 'Araç'], satirlar: [
      ['Sıfırdan yaratıcı görsel, üzerinde yazı', 'ChatGPT'],
      ['Gerçek ürün fotoğrafını bozmadan düzenlemek', 'Gemini'],
      ['Tasarım içinde hızlı düzeltme', 'Canva'],
      ['Telefon fotoğrafından temiz ürün fotoğrafı', 'Photoroom'],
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
    { id: 'b52', tur: 'bolum', no: '5.2', baslik: 'Gemini (Nano Banana) ile fotoğraf düzenlemek', sure: 10, araclar: 'Gemini' },
    { id: 'gemini-guc', tur: 'kartlar', ust: 'Gemini\'nin güçlü yanları', baslik: 'Elindeki fotoğrafı koruyarak değiştir', sutun: 3, kartlar: [
      { ikon: 'shield-check', baslik: 'Ürünü korur', metin: 'Şekil, renk ve desen aynı kalır', vurgu: true },
      { ikon: 'image', baslik: 'Ortamı değiştirir', metin: 'Arka plan, ışık, mevsim' },
      { ikon: 'layers', baslik: 'Görselleri birleştirir', metin: 'Ürün ve maskot aynı karede' },
    ], not: 'Gemini\'nin görsel modeline "Nano Banana" deniyor.' },
    { id: 'sirali', tur: 'akis', ust: 'Aynı sohbette, adım adım', baslik: 'Bir fotoğraftan üç görsel', adimlar: [
      { ikon: 'camera', baslik: 'Stüdyo', metin: 'Düz zemin, eşit ışık' },
      { ikon: 'sparkles', baslik: 'Kış sahnesi', metin: 'Mevsime göre ortam' },
      { ikon: 'smile', baslik: 'Baloncuk ekle', metin: 'İki görseli birleştir' },
    ] },
    { id: 'gemini-istekler', tur: 'istek', ust: 'Üç düzenleme isteği', arac: 'Gemini', kucuk: true, metin: `1) ${GEMINI_1}\n2) Kış sahnesi: karlı pencere önü, ahşap tepsi, sıcak çikolata, mum.\n3) Baloncuk sabunun yanında, sabuna sarılıyor.` },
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
    { id: 'b55', tur: 'bolum', no: '5.5', baslik: 'Aynı stilde seri görseller üretmek', sure: 8, araclar: 'ChatGPT, Gemini' },
    { id: 'seri-neden', tur: 'karsilastir', ust: 'Neden seri?', baslik: 'Profilin bir vitrin', orta: 'vs',
      sol: { ikon: 'frown', baslik: 'Her görsel farklı', isaret: 'x', maddeler: ['Farklı ışık, farklı açı', 'Profil karışık görünür'] },
      sag: { ikon: 'smile', baslik: 'Aynı stil', maddeler: ['Aynı ışık, açı ve zemin', 'Profil düzenli bir vitrin gibi', 'Ziyaretçi takip etmeye karar verir'] } },
    { id: 'stil-tarifi', tur: 'kartlar', ust: 'Üç yöntem', baslik: 'Stili sabit tutmanın yolları', sutun: 3, kartlar: [
      { ikon: 'file-text', baslik: 'Stil tarifi', metin: 'Işık, açı, zemin ve stili bir kez yaz; her istekte aynen kullan' },
      { ikon: 'message-circle', baslik: 'Aynı sohbet', metin: '"Aynı stil tarifini kullan; sadece ürünü değiştir"' },
      { ikon: 'image', baslik: 'Örnek görsel', metin: 'Beğendiğin görseli yükle: "Bu görselin stilinde"' },
    ] },
    { id: 'seri-istek', tur: 'istek', ust: 'Stil tarifiyle seri görsel', arac: 'ChatGPT', kucuk: true, metin: SERI_1 },
    // 5.6
    { id: 'b56', tur: 'bolum', no: '5.6', baslik: 'Uygulama: ürün ve maskot görselleri', sure: 8, araclar: 'ChatGPT, Gemini, Canva' },
    { id: 'uc-arac', tur: 'istek', ust: 'Aynı istek, üç araç', arac: 'ChatGPT · Gemini · Canva', kucuk: true, metin: KARSILASTIR },
    { id: 'karsilastirma', tur: 'tablo', ust: 'Sonuç', baslik: 'Hangi araç ne zaman?', basliklar: ['Araç', 'En iyi olduğu iş', 'Zayıf yanı'], satirlar: [
      ['ChatGPT', 'Yaratıcı sahne, görsel üzerinde yazı', 'Gerçek ürünü birebir korumakta zorlanabilir'],
      ['Gemini', 'Gerçek ürünü ve maskotu koruyarak düzenleme', 'Ücretsiz pakette günlük sınır'],
      ['Canva', 'Tasarımın içinde hızlı görsel ve düzeltme', 'Görsel kalitesi diğerlerinin gerisinde kalabilir'],
      ['Photoroom', 'Telefon fotoğrafından temiz ürün fotoğrafı', 'Ücretsizde filigran ve ticari kullanım yok'],
    ] },
    { id: 'uygulama', tur: 'akis', ust: 'Uygulama', baslik: 'Kendi markan için beş görsel', adimlar: [
      { ikon: 'camera', baslik: 'Ürün fotoğrafı', metin: 'Photoroom ya da Gemini ile temizle' },
      { ikon: 'images', baslik: '3 seri görsel', metin: 'Aynı stil tarifiyle' },
      { ikon: 'smile', baslik: '2 maskot görseli', metin: 'Karakter sayfasıyla' },
    ] },
    { id: 'ozet', tur: 'madde', ust: 'Modül 5 özeti', baslik: 'Neler öğrendik?', maddeler: [
      { ikon: 'sparkles', metin: '**ChatGPT** yaratıcı sahne ve yazı; **Gemini** gerçek ürünü koruyarak düzenleme.' },
      { ikon: 'eraser', metin: '**Canva** tasarım içinde hızlı düzeltme; **Photoroom** telefon fotoğrafını temizler.' },
      { ikon: 'search', metin: 'Gerçek ürünü düzenlediğinde **orijinalle yan yana** kontrol et.' },
      { ikon: 'images', metin: '**Stil tarifi** ve **karakter sayfası** ile seri görsel üret.' },
    ] },
  ],
  dersler: [
    {
      no: '5.1', baslik: 'ChatGPT ile görsel üretmek', sure: 10, araclar: 'ChatGPT',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `Beşinci modüle hoş geldin. Markamızın kimliği hazır. Şimdi sosyal medyada paylaşacağımız görselleri üretmeye başlıyoruz.`,
          `Bu modülde dört araç kullanacağız ve her birini en iyi olduğu işte kullanacağız.`,
        ]],
        ['goster', 'harita'],
        ['soyle', [
          `Sıfırdan yaratıcı bir görsel ya da üzerinde yazı olan bir görsel istiyorsak ChatGPT. Elimizdeki gerçek ürün fotoğrafını bozmadan düzenlemek istiyorsak Gemini. Tasarımın içinde hızlı bir düzeltme yapacaksak Canva. Telefonla çektiğimiz ürün fotoğrafını temiz bir satış fotoğrafına çevireceksek Photoroom.`,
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
      no: '5.2', baslik: 'Gemini (Nano Banana) ile fotoğraf düzenlemek', sure: 10, araclar: 'Gemini',
      akis: [
        ['goster', 'b52'],
        ['goster', 'gemini-guc'],
        ['soyle', [
          `ChatGPT hayal ettiğimiz şeyi üretmekte çok iyi. Ama satış yapacaksak çoğu zaman elimizdeki gerçek ürünü göstermemiz gerekir. İşte burada Gemini devreye giriyor.`,
          `Gemini'nin görsel modeline "Nano Banana" deniyor. En büyük gücü, yüklediğin fotoğraftaki ürünü koruyarak sadece istediğin şeyi değiştirmesi. Ürünün şekli, rengi, deseni aynı kalır; ortam, ışık ya da mevsim değişir.`,
          `Bir de iki farklı görseli birleştirebilir. Örneğin ürünümüzü ve maskotumuzu aynı karede buluşturabilir.`,
        ]],
        ['goster', 'sirali'],
        ['soyle', `Telefonla çektiğim sıradan bir sabun fotoğrafından, aynı sohbette adım adım üç farklı görsel üreteceğim. Önce stüdyo fotoğrafı, sonra kış sahnesi, en son da Baloncuk'lu bir görsel.`],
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
        ]],
        ['yap', { ekran: 'Gemini, aynı sohbet', adimlar: [
          `**+** simgesine tıkla, **baloncuk-karakter-sayfasi.png** dosyasını yükle.`,
          `Üçüncü isteği yapıştır, **Enter**.`,
        ], istek: GEMINI_3 }],
        ['dal', [
          { kosul: 'Birleştirme başarılıysa:', soyle: `İşte Baloncuk, kış sahnesinde sabunumuza sarılıyor. İki ayrı görseli tek bir sahnede birleştirdik. Bu, sevimli ve paylaşılmaya çok uygun bir gönderi.` },
          { kosul: 'Sabun ya da Baloncuk değiştiyse:', soyle: `Birleştirmede şu ayrıntı değişti. Aynı sohbette "Sabun ilk fotoğraftaki gibi olsun" ya da "Baloncuk karakter sayfasındaki gibi olsun" diyerek tek bir düzeltme isteyeceğim.` },
        ]],
        ['goster', 'filigran'],
        ['soyle', [
          `Gemini görselleriyle ilgili üç şeyi bilmen gerekiyor.`,
          `Bir: Görselin köşesinde görünür bir Gemini işareti olabilir. Ayarlardan bu işareti kapatabiliyorsun.`,
          `İki: Görselde ayrıca gözle görülmeyen bir dijital işaret var. Buna SynthID deniyor ve kapatılamıyor. Yani görselin yapay zekâ ile üretildiği tespit edilebiliyor. Bunun sosyal medyadaki etiket kurallarıyla ilgisini Modül 12'de konuşacağız.`,
          `Üç: Ücretsiz pakette günlük bir üretim sınırı var. Bittiğinde ertesi gün yenileniyor.`,
        ]],
        ['sonuc', `Aynı telefon fotoğrafından üç görsel: stüdyo çekimi, kış sahnesi ve Baloncuk'un sabuna sarıldığı birleştirilmiş görsel.`],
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
      no: '5.5', baslik: 'Aynı stilde seri görseller üretmek', sure: 8, araclar: 'ChatGPT, Gemini',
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
        ], istek: [
          { baslik: 'Seri görsel 1', metin: SERI_1 },
          { baslik: 'Seri görsel 2', metin: SERI_2 },
          { baslik: 'Seri görsel 3', metin: SERI_3 },
        ] }],
        ['soyle', [
          `Üç görsel, üç farklı sabun; ama aynı stil: tepeden çekim, pastel zemin, ortada ürün, yanında doğal bir süs. Bu üç görseli profilinde yan yana gördüğünü düşün; düzenli ve profesyonel bir vitrin.`,
          `Her ürüne kendi renginde bir zemin verdim. Böylece seri hem uyumlu hem de renkli oldu.`,
        ]],
        ['soyle', `Maskotumuz için de aynı mantık geçerli. Baloncuk'un her görselde aynı görünmesi için Modül 4'te hazırladığımız karakter sayfasını kullanıyoruz.`],
        ['yap', { ekran: 'Gemini', adimlar: [
          `Gemini'de **Yeni sohbet** aç, **baloncuk-karakter-sayfasi.png** dosyasını yükle.`,
          `İsteği yapıştır, **Enter**.`,
          `Sonucu karakter sayfasıyla yan yana göster.`,
        ], istek: BALONCUK_SERI }],
        ['soyle', `Baloncuk köpüklerin arasında, başında minik bir duş bonesiyle yüzüyor. Ve yine aynı Baloncuk. Bu şekilde ona her hafta yeni bir sahne verebilir, maskotunla bir dizi oluşturabilirsin.`],
        ['sonuc', `Aynı stilde üç ürün görseli (lavanta, defne, zeytinyağlı) ve karakter sayfasıyla üretilmiş yeni bir Baloncuk sahnesi.`],
      ],
    },
    {
      no: '5.6', baslik: 'Uygulama: ürün ve maskot görselleri', sure: 8, araclar: 'ChatGPT, Gemini, Canva',
      akis: [
        ['goster', 'b56'],
        ['soyle', [
          `Bu modülde dört farklı araçla görsel ürettik. Şimdi aynı isteği üç araca verip sonuçları karşılaştıralım. Böylece hangi işte hangi aracı seçeceğine kendin karar verebileceksin.`,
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
          `Kısacası tek bir "en iyi" araç yok. İşe göre araç var.`,
        ]],
        ['goster', 'uygulama'],
        ['soyle', [
          `Şimdi sıra sende. Kendi ürünün için beş görsel üret.`,
          `Önce ürününün telefon fotoğrafını çek ve Photoroom ya da Gemini ile temizle. Sonra bir stil tarifi yazıp aynı stilde üç seri görsel üret. Son olarak maskotunu, karakter sayfasını kullanarak iki farklı sahnede göster.`,
        ]],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. ChatGPT yaratıcı sahne ve yazı için; Gemini gerçek ürünü koruyarak düzenlemek için. Canva tasarım içinde hızlı düzeltme için; Photoroom telefon fotoğrafını temizlemek için. Gerçek ürünü düzenlediğinde mutlaka orijinalle yan yana kontrol et. Seri görseller için de stil tarifi ve karakter sayfası kullan.`,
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
  ],
};
