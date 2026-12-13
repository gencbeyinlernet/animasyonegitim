// Modül 7 — Animasyon: Görselleri Hareketlendirmek (49 dk)
const UC_STIL = `Bu karakter sayfasındaki Baloncuk'u, mor bir lavanta sabununun yanında kameraya el sallarken göster.
Tek bir yatay görselde, yan yana üç kare olsun; her karede aynı sahne, farklı stil:
1) Sevimli 3B animasyon: yumuşak ışık, parlak yüzeyler, oyuncak gibi.
2) 2B illüstrasyon: düz renkler, belirgin dış çizgi, sade arka plan.
3) Stop-motion kil animasyon: kil ve keçe dokusu, hafif parmak izleri, el yapımı maket gibi.
Baloncuk'un şekli, renkleri, gözleri ve başındaki lavanta dalı üç karede de aynı kalsın. Karelerin altına küçük harflerle stil adını yaz.`;

const STIL_TARIFI = `STİL TARİFİ — KÖPÜK ATÖLYESİ ANİMASYONLARI
Stil: Sevimli 3B animasyon; yumuşak, oyuncak gibi yüzeyler.
Renkler: Lavanta moru #7B5EA7, adaçayı yeşili #8DA88B, krem #F4EEE4; gökkuşağı yansımalı köpükler.
Işık: Yumuşak, sıcak gün ışığı; sert gölge yok.
Mekân: Ferah, beyaz ve krem tonlu banyo; mermer tezgâh.
Hareket: Yavaş ve yumuşak; hızlı kamera hareketi yok.
Bu stili bütün sahnelerde aynen koru.`;

const ANIM_ISTEK = `Köpük Atölyesi için dikey 1080×1920 hareketli bir indirim afişi hazırla (Instagram hikâyesi ve Reels için).
Sahne sırası, toplam 6 saniye, sonra başa dönsün:
1) Lavanta moru zemin üzerinde yarı saydam baloncuklar aşağıdan yukarı yavaşça süzülsün.
2) "İLK SİPARİŞE" yazısı yukarıdan kayarak gelsin.
3) Ortada çok büyük "%20" yazısı 0'dan 20'ye sayarak büyüsün ve sonunda hafifçe zıplasın.
4) Altında "31 Aralık'a kadar" yazısı belirsin.
Renkler: lavanta moru #7B5EA7, krem #F4EEE4, adaçayı yeşili #8DA88B. Yazılar kalın ve okunaklı. Üstten ve alttan 250 piksel boş kalsın.
"Video olarak indir" düğmesi ekle: animasyonu 6 saniyelik video dosyası olarak indirsin (tarayıcı destekliyorsa MP4, desteklemiyorsa WebM).
Türkçe karakterler doğru görünsün.`;

const ANIM_OZET = `Dikey 1080×1920 hareketli indirim afişi, 6 saniye, sonra başa dönsün:
1) Lavanta moru zeminde baloncuklar yukarı süzülsün.
2) "İLK SİPARİŞE" yukarıdan kayarak gelsin.
3) Büyük "%20" 0'dan 20'ye sayarak büyüsün, hafifçe zıplasın.
4) "31 Aralık'a kadar" belirsin.
Marka renkleri; üstten ve alttan 250 piksel boş.
"Video olarak indir" düğmesi ekle.`;

const ANIM_DUZELT = `Baloncukları biraz daha yavaşlat. Geri kalan her şey aynı kalsın.`;

const KLING_FOTO = `Kamera sabuna doğru çok yavaş yaklaşıyor. Sabunun yanındaki mumun alevi hafifçe titriyor; arkadaki pencerede kar taneleri yavaşça düşüyor; fincandan ince bir buhar yükseliyor. Sabunun şekli, rengi ve deseni hiç değişmiyor.`;

const KLING_FOTO_EN = `Very slow camera push-in towards the soap. The candle flame flickers gently; snowflakes fall slowly outside the window; a thin wisp of steam rises from the cup. The soap's shape, color and pattern stay exactly the same.`;

const KLING_NEGATIF = `shape change, deformed soap, extra objects, text, blur, fast camera movement`;

const BITIS_KARESI = `Bu görselin aynısını üret; aynı banyo, aynı ışık, aynı Baloncuk. Tek fark: Baloncuk sağ elini havaya kaldırmış, kameraya el sallıyor ve kocaman gülümsüyor. Dikey format.`;

const KLING_MASKOT = `Baloncuk köpüklerin arasında neşeyle sağ elini kaldırıp kameraya el sallıyor. Köpükler hafifçe kıpırdıyor. Kamera sabit. Yumuşak, sevimli 3B animasyon.`;

const KLING_DONGU = `Baloncuk köpüklerin arasında neşeyle el sallıyor, sonra elini indirip ilk pozuna geri dönüyor. Köpükler hafifçe kıpırdıyor. Kamera sabit. Yumuşak, sevimli 3B animasyon.`;

module.exports = {
  kod: 'm07',
  baslik: 'Animasyon: Görselleri Hareketlendirmek',
  ozet: `Durağan tasarımlar, logolar, ürün fotoğrafları ve maskot karakteri seçilen bir animasyon stiliyle hareketlendirilir: Claude ile hareketli yazı ve indirim afişi, Canva ile tasarım ve logo animasyonu, Kling ile canlanan ürün fotoğrafı, başlangıç ve bitiş karesiyle maskot animasyonu ve döngü video.`,
  araclar: 'Gemini, Claude, Canva, Kling',
  hazirlik: [
    `Masaüstünde şu dosyalar olsun: **logo.png** ve **baloncuk-karakter-sayfasi.png** (Modül 4), **kis-sahnesi.png** (Modül 5.2'deki kış sahnesi; fincanlı hâli), **baloncuk-banyo.png** (Modül 5.5'te Baloncuk'un küvette yüzdüğü görsel).`,
    `Canva'da Modül 6.3'te hazırladığın **lavanta gönderisi** tasarımı açılmaya hazır olsun.`,
    `Kling'de (kling.ai) giriş yapmış ol ve kalan krediyi kontrol et. Bu modülde üç video üreteceksin; her biri birkaç dakika sürebilir ve ücretsiz pakette sıra beklenebilir. Her video için çekimden önce aynı istekle bir **yedek** üret: **yedek-foto.mp4**, **yedek-maskot.mp4**, **yedek-dongu.mp4**. [KONTROL ET]`,
    `7.3'teki "Video olarak indir" düğmesini çekimden önce bir kez dene. İndirme çalışmazsa ekran kaydıyla göstereceksin: Windows'ta **Win + Alt + R** (Xbox Game Bar), Mac'te **Cmd + Shift + 5**. [KONTROL ET]`,
    `Video üretimlerini beklerken anlatacağın slaytlar kılavuzda sırasıyla var; bekleme süresini sunumla doldur.`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 7', baslik: 'Animasyon: Görselleri Hareketlendirmek', alt: 'Yazı, logo, ürün fotoğrafı ve maskot; hepsi hareket ediyor', bilgi: '6 ders · 49 dakika' },
    // 7.1
    { id: 'b71', tur: 'bolum', no: '7.1', baslik: 'Sosyal medyada çok izlenen animasyon türleri', sure: 6 },
    { id: 'hareket', tur: 'alinti', zemin: 'koyu', ust: 'Neden animasyon?', metin: 'Akışta kıpırdayan şey\n__önce fark edilir.__', alt: 'Hareket durdurur; iyi kurulmuş hareket sonuna kadar izletir.' },
    { id: 'turler', tur: 'kartlar', ust: 'Beş tür', baslik: 'En çok izlenen animasyonlar', sutun: 5, sik: true, kartlar: [
      { ikon: 'type', baslik: 'Hareketli yazı', metin: 'İndirim, duyuru, sayaç' },
      { ikon: 'sparkles', baslik: 'Logo animasyonu', metin: 'Videonun başı ve sonu' },
      { ikon: 'image', baslik: 'Canlanan fotoğraf', metin: 'Buhar, köpük, ışık' },
      { ikon: 'smile', baslik: 'Maskot', metin: 'El sallayan, ürünü gösteren karakter' },
      { ikon: 'repeat', baslik: 'Döngü (loop)', metin: 'Başa sarar, tekrar izlenir', vurgu: true },
    ] },
    { id: 'nerede', tur: 'tablo', ust: 'Hangisi, nerede?', baslik: 'Tür, yer ve araç', sik: true, basliklar: ['Tür', 'Nerede kullanılır?', 'Araç'], satirlar: [
      ['Hareketli yazı', 'Hikâye, Reels, kampanya duyurusu', 'Claude, Canva'],
      ['Logo animasyonu', 'Videonun başı ve sonu', 'Canva'],
      ['Canlanan fotoğraf', 'Gönderi, Reels, ürün sayfası', 'Kling'],
      ['Maskot', 'Reels, hikâye', 'Kling'],
      ['Döngü', 'Reels', 'Kling (başlangıç ve bitiş karesi)'],
    ] },
    { id: 'dongu', tur: 'canli', sahne: 'zaman', ust: 'Döngü video', baslik: 'Bitiş karesi = başlangıç karesi', toplam: 6, parcalar: [
      { bas: 0, son: 1, ad: 'Başlangıç', metin: 'Baloncuk duruyor' },
      { bas: 1, son: 5, ad: 'Hareket', metin: 'El sallıyor, köpükler kıpırdıyor' },
      { bas: 5, son: 6, ad: 'Bitiş = başlangıç', metin: 'Fark edilmeden başa döner', vurgu: true },
    ] },
    // 7.2
    { id: 'b72', tur: 'bolum', no: '7.2', baslik: 'Animasyon stili seçmek: 3D, 2D illüstrasyon ve stop-motion', sure: 8, araclar: 'Gemini' },
    { id: 'uc-stil', tur: 'kartlar', ust: 'Üç stil', baslik: 'Aynı karakter, üç farklı his', sutun: 3, kartlar: [
      { ikon: 'box', baslik: '3D (3B)', metin: 'Yumuşak hacim, parlak ışık. Sevimli, modern, aile dostu.' },
      { ikon: 'pencil-line', baslik: '2D illüstrasyon', metin: 'Düz renkler, belirgin çizgi. Sade, sıcak, kolay okunur.' },
      { ikon: 'hand', baslik: 'Stop-motion', metin: 'Kil, keçe, kâğıt; kare kare çekilmiş gibi. El emeği, samimi.' },
    ] },
    { id: 'stil-kelime', tur: 'tablo', ust: 'İstekte ne yazmalı?', baslik: 'Her stilin anahtar kelimeleri', sik: true, basliklar: ['Stil', 'İstek kelimeleri'], satirlar: [
      ['3D', 'sevimli 3B animasyon, yumuşak ışık, parlak yüzeyler, oyuncak gibi'],
      ['2D illüstrasyon', 'düz renkli 2B illüstrasyon, belirgin dış çizgi, sade arka plan, el çizimi doku'],
      ['Stop-motion', 'kil animasyon (claymation), keçe ve kâğıt dokusu, parmak izleri, kare kare hareket'],
    ] },
    { id: 'uc-stil-istek', tur: 'istek', ust: 'Üç stili yan yana gör', arac: 'Gemini', kucuk: true, metin: UC_STIL },
    { id: 'tek-stil', tur: 'alinti', zemin: 'kirmizi', ust: 'Marka kuralı', metin: 'Bir ana stil seç,\n__her yerde onu kullan.__', alt: 'Stil değiştikçe izleyici markanı tanımakta zorlanır.' },
    { id: 'stil-tarifi', tur: 'istek', ust: 'Stil tarifi: her animasyon isteğinin sonuna ekle', arac: 'Not dosyası ya da Claude projesi', kucuk: true, metin: STIL_TARIFI },
    // 7.3
    { id: 'b73', tur: 'bolum', no: '7.3', baslik: 'Claude ile hareketli yazı ve indirim afişi', sure: 9, araclar: 'Claude' },
    { id: 'artifact-akis', tur: 'akis', ust: 'Claude Artifacts', baslik: 'Tarif et, hareket etsin', adimlar: [
      { ikon: 'message-circle', baslik: 'Sahneleri tarif et', metin: 'Ne, hangi sırayla, kaç saniye?' },
      { ikon: 'play', baslik: 'Önizle', metin: 'Animasyon sohbetin yanında oynar' },
      { ikon: 'pencil-line', baslik: 'Düzelt', metin: 'Tek değişiklik iste' },
      { ikon: 'download', baslik: 'Video olarak indir', metin: 'Hikâyeye ve Reels\'e hazır' },
    ] },
    { id: 'anim-istek', tur: 'istek', ust: 'Hareketli indirim afişi (kısaltılmış; tamamı kılavuzda)', arac: 'Claude', kucuk: true, metin: ANIM_OZET },
    { id: 'yazi-kural', tur: 'madde', ust: 'Hareketli yazının kuralları', baslik: 'Okunmayan yazı, yazılmamış yazıdır', maddeler: [
      { ikon: 'type', metin: '**Az kelime, büyük yazı:** bir ekranda en fazla 5-6 kelime.' },
      { ikon: 'timer', metin: 'Her yazı ekranda **en az 2 saniye** kalsın.' },
      { ikon: 'square-dashed', metin: 'Üstten ve alttan **250 piksel** boş: güvenli alan (Modül 6).' },
      { ikon: 'move', metin: 'Hareket yazıyı **okutmalı**, yormamalı.' },
    ] },
    // 7.4
    { id: 'b74', tur: 'bolum', no: '7.4', baslik: 'Canva ile tasarımı ve logoyu hareketlendirmek', sure: 9, araclar: 'Canva' },
    { id: 'canva-anim', tur: 'akis', ust: 'Canva\'da animasyon', baslik: 'Tek tıkla hareket', adimlar: [
      { ikon: 'layout-template', baslik: 'Tasarımı aç', metin: 'Gönderi, hikâye ya da logo' },
      { ikon: 'sparkles', baslik: 'Animasyon', metin: 'Sayfaya ya da öğeye hareket ver' },
      { ikon: 'play', baslik: 'Önizle', metin: 'Süreyi ayarla' },
      { ikon: 'download', baslik: 'İndir', metin: 'MP4 video ya da GIF' },
    ], not: 'Ücretsiz Canva\'da MP4 en fazla 1080p iner; bu sosyal medya için yeterli.' },
    { id: 'logo-kural', tur: 'madde', ust: 'Logo animasyonu', baslik: 'Kısa, sade, akılda kalıcı', maddeler: [
      { ikon: 'timer', metin: '**2-3 saniye** yeter.' },
      { ikon: 'clapperboard', metin: 'Videonun **sonunda** kullan; başta izleyiciyi kaçırma.' },
      { ikon: 'sparkles', metin: '**Tek hareket:** belirme, büyüme ya da yerine oturma.' },
      { ikon: 'image', metin: 'Web sitesi için **GIF**, video için **MP4** indir.' },
    ] },
    // 7.5
    { id: 'b75', tur: 'bolum', no: '7.5', baslik: 'Fotoğrafı canlandırmak: Kling', sure: 8, araclar: 'Kling' },
    { id: 'hafif-hareket', tur: 'kartlar', ust: 'Küçük hareket, büyük etki', baslik: 'Ürün sabit, çevresi canlı', sutun: 4, sik: true, kartlar: [
      { ikon: 'wind', baslik: 'Buhar', metin: 'Fincandan yükselen ince buhar' },
      { ikon: 'droplets', baslik: 'Köpük ve su', metin: 'Sabunun üzerinde köpük, damla' },
      { ikon: 'sun', baslik: 'Işık', metin: 'Pencereden kayan güneş, titreyen mum' },
      { ikon: 'zoom-in', baslik: 'Kamera', metin: 'Ürüne çok yavaş yaklaşma' },
    ], not: 'Ürünü hareket ettirmek yerine çevresini canlandır: ürün bozulmaz, video yine canlı görünür.' },
    { id: 'kling-akis', tur: 'akis', ust: 'Kling', baslik: 'Fotoğraftan videoya dört adım', adimlar: [
      { ikon: 'upload', baslik: 'Fotoğrafı yükle', metin: 'Görselden video (Image to Video)' },
      { ikon: 'message-circle', baslik: 'Hareketi yaz', metin: 'Tek ana hareket' },
      { ikon: 'ban', baslik: 'Negatif istek', metin: 'İstemediklerin' },
      { ikon: 'clapperboard', baslik: 'Üret', metin: '5 saniye' },
    ] },
    { id: 'kling-istek', tur: 'istek', ust: 'Kış sahnesini canlandır', arac: 'Kling', kucuk: true, metin: KLING_FOTO },
    { id: 'video-kontrol', tur: 'madde', ust: 'Paylaşmadan önce', baslik: 'Videoyu kare kare kontrol et', maddeler: [
      { ikon: 'shield-check', metin: 'Ürün **baştan sona** aynı mı? Şekil, renk, desen.' },
      { ikon: 'type', metin: 'Etiket ya da yazı **bozuldu mu?**' },
      { ikon: 'hand', metin: 'Fazladan **el, nesne** ya da tuhaf bir şey çıktı mı?' },
      { ikon: 'eye', metin: 'Hareket **doğal** mı? Ücretsiz pakette **filigran** var mı?' },
    ] },
    // 7.6
    { id: 'b76', tur: 'bolum', no: '7.6', baslik: 'Maskotu hareket ettirmek: başlangıç ve bitiş karesi', sure: 9, araclar: 'Gemini, Kling' },
    { id: 'bas-bit', tur: 'karsilastir', ust: 'Başlangıç ve bitiş karesi', baslik: 'Hareketi sen yönet', orta: '→', sagVurgu: false,
      sol: { ikon: 'image', baslik: 'Başlangıç karesi', maddeler: ['Videonun ilk anı', 'Baloncuk küvette duruyor'] },
      sag: { ikon: 'image', baslik: 'Bitiş karesi', maddeler: ['Videonun son anı', 'Baloncuk el sallıyor', 'Aradaki hareketi Kling üretir'] },
      not: 'İki kare aynı ışıkta ve aynı stilde olmalı; çok farklı karelerde geçiş bozulur.' },
    { id: 'bitis-istek', tur: 'istek', ust: 'Bitiş karesini Gemini\'de hazırla', arac: 'Gemini', kucuk: true, metin: BITIS_KARESI },
    { id: 'maskot-istek', tur: 'istek', ust: 'Kling: iki kare arasındaki hareket', arac: 'Kling', kucuk: true, metin: KLING_MASKOT },
    { id: 'dongu-yol', tur: 'madde', ust: 'Döngü video', baslik: 'Aynı kare başta ve sonda', maddeler: [
      { ikon: 'image', metin: 'Başlangıç ve bitiş karesine **aynı görseli** koy.' },
      { ikon: 'message-circle', metin: 'İstekte söyle: **"sonra ilk pozuna geri dönüyor."**' },
      { ikon: 'repeat', metin: 'Video bitince **fark edilmeden** başa döner; izleyici bir kez daha izler.' },
    ] },
    { id: 'uygulama', tur: 'akis', ust: 'Uygulama', baslik: 'Kendi markan için dört animasyon', adimlar: [
      { ikon: 'type', baslik: 'Hareketli afiş', metin: 'Claude' },
      { ikon: 'sparkles', baslik: 'Logo animasyonu', metin: 'Canva' },
      { ikon: 'image', baslik: 'Canlanan fotoğraf', metin: 'Kling' },
      { ikon: 'repeat', baslik: 'Maskot döngüsü', metin: 'Kling' },
    ], not: 'Hepsinde aynı stil tarifini kullan. Bu dosyaları Modül 9\'da kurguda kullanacağız.' },
    { id: 'ozet', tur: 'madde', ust: 'Modül 7 özeti', baslik: 'Neler öğrendik?', kucuk: true, maddeler: [
      { ikon: 'repeat', metin: 'Beş tür: hareketli yazı, logo, canlanan fotoğraf, maskot ve **döngü**.' },
      { ikon: 'palette', metin: 'Bir ana stil seç (3D, 2D, stop-motion) ve **stil tarifiyle** her yerde koru.' },
      { ikon: 'type', metin: '**Claude** hareketli yazı ve afiş; **Canva** tasarım ve logo animasyonu.' },
      { ikon: 'image', metin: '**Kling** fotoğrafı canlandırır: ürün sabit, çevresi hareketli.' },
      { ikon: 'film', metin: '**Başlangıç ve bitiş karesi** hareketi yönetir; aynı kare = döngü.' },
    ] },
  ],
  dersler: [
    {
      no: '7.1', baslik: 'Sosyal medyada çok izlenen animasyon türleri', sure: 6, araclar: 'Sunum',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `Yedinci modüle hoş geldin. Şimdiye kadar durağan görseller ürettik. Bu modülde onları hareketlendireceğiz.`,
          `Yazılarımız kayacak, logomuz belirecek, ürün fotoğrafımızda buhar yükselecek ve Baloncuk kameraya el sallayacak.`,
        ]],
        ['goster', 'b71'],
        ['goster', 'hareket'],
        ['soyle', [
          `Neden animasyon? Çünkü akışta kıpırdayan şey, durgun olanlardan önce fark edilir. Göz hareketi yakalar; bu bizim doğamızda var.`,
          `Ama sadece durdurmak yetmez. İyi kurulmuş bir hareket, izleyiciyi videonun sonuna kadar tutar. İzlenme süresi de Instagram'ın en çok önem verdiği şeylerden biri.`,
        ]],
        ['goster', 'turler'],
        ['soyle', [
          `Sosyal medyada en çok izlenen beş animasyon türü var.`,
          `Bir: Hareketli yazı. İndirim duyuruları, kampanya afişleri, sayaçlar.`,
          `İki: Logo animasyonu. Videonun başında ya da sonunda beliren logo.`,
          `Üç: Canlanan fotoğraf. Ürün fotoğrafında yükselen buhar, oluşan köpük, kayan ışık.`,
          `Dört: Maskot. El sallayan, ürünü gösteren, konuşan bir karakter.`,
          `Beş: Döngü. Başa sardığında nerede bittiği anlaşılmayan video. İzleyici farkında olmadan bir kez daha izler.`,
        ]],
        ['goster', 'nerede'],
        ['soyle', [
          `Hangisini nerede kullanacağımız da belli.`,
          `Hareketli yazıyı hikâyelerde ve kampanya duyurularında; logo animasyonunu videoların sonunda; canlanan fotoğrafı gönderilerde, Reels'te ve ürün sayfasında; maskotu ve döngüyü de Reels'te kullanacağız.`,
          `Araçlar da belli: Yazı için Claude ve Canva, logo için Canva, fotoğraf ve maskot için Kling.`,
        ]],
        ['goster', 'dongu'],
        ['soyle', [
          `Döngünün sırrını şimdiden söyleyeyim; çünkü bu modülün en etkili tekniği bu.`,
          `[>] Video bir başlangıç karesiyle açılır: Baloncuk duruyor.`,
          `[>] Sonra hareket gelir: Baloncuk el sallıyor, köpükler kıpırdıyor.`,
          `[>] Ve video, başladığı karenin aynısıyla biter. Reels bittiğinde başa sardığı için izleyici geçişi fark etmez. Altı saniyelik videoyu on iki, on sekiz saniye izler. Bunu dersin sonunda birlikte yapacağız.`,
        ]],
      ],
    },
    {
      no: '7.2', baslik: 'Animasyon stili seçmek: 3D, 2D illüstrasyon ve stop-motion', sure: 8, araclar: 'Gemini',
      akis: [
        ['goster', 'b72'],
        ['goster', 'uc-stil'],
        ['soyle', [
          `Hareket vermeden önce bir karar vermemiz gerekiyor: Animasyonlarımız nasıl görünecek? En çok kullanılan üç stil var.`,
          `Bir: 3D, yani üç boyutlu animasyon. Yumuşak hacimler, parlak ışık. Sevimli, modern ve aile dostu bir his verir. Animasyon filmlerinden tanıdığın görünüm.`,
          `İki: 2D illüstrasyon. Düz renkler ve belirgin çizgiler. Sade, sıcak ve küçük ekranda bile kolay okunur.`,
          `Üç: Stop-motion. Kilden, keçeden ya da kâğıttan yapılmış maketler kare kare çekilmiş gibi görünür. El emeği ve samimi bir his verir; el yapımı ürünlerle çok iyi gider.`,
        ]],
        ['goster', 'stil-kelime'],
        ['soyle', [
          `Yapay zekâya hangi stili istediğini birkaç anahtar kelimeyle anlatırsın.`,
          `3D için: "sevimli 3B animasyon, yumuşak ışık, parlak yüzeyler, oyuncak gibi".`,
          `2D için: "düz renkli 2B illüstrasyon, belirgin dış çizgi, sade arka plan".`,
          `Stop-motion için: "kil animasyon, keçe ve kâğıt dokusu, parmak izleri, kare kare hareket". Parmak izi gibi küçük kusurlar, bu stile gerçeklik katar.`,
          `Şimdi Baloncuk'u üç stilde yan yana görelim.`,
        ]],
        ['goster', 'uc-stil-istek'],
        ['yap', { ekran: 'Gemini (gemini.google.com)', adimlar: [
          `Gemini'de **Yeni sohbet** aç; **+** ile **baloncuk-karakter-sayfasi.png** dosyasını yükle.`,
          `İsteği yapıştır, **Enter**.`,
          `Görsel gelince büyüt; üç kareyi sırayla göster.`,
        ], istek: UC_STIL }],
        ['dal', [
          { kosul: 'Üç stil de belirginse:', soyle: `Aynı Baloncuk, üç farklı his. Soldaki 3B hâli parlak ve oyuncak gibi. Ortadaki 2B illüstrasyon sade ve sıcak. Sağdaki kil hâli ise el yapımı bir maket gibi; parmak izlerini bile görebiliyorsun.` },
          { kosul: 'Kareler birbirine benziyorsa:', soyle: `Karelerden biri diğerlerine çok benzedi. Aynı sohbette tek bir düzeltme isteyeceğim: "Üçüncü kare daha belirgin bir kil animasyon olsun; kil dokusu ve parmak izleri görünsün."` },
        ]],
        ['goster', 'tek-stil'],
        ['soyle', [
          `Peki hangisini seçmeli? Burada en önemli kural şu: Bir ana stil seç ve her yerde onu kullan.`,
          `Bugün 3B, yarın 2B, ertesi gün kil animasyon paylaşırsan izleyici markanı tanımakta zorlanır. Her gönderi başka birinin hesabından gelmiş gibi durur.`,
          `Baloncuk'u Modül 4'te 3B tasarlamıştık; bu yüzden Köpük Atölyesi'nin ana stili 3B. Stop-motion'ı ise özel içerikler için saklayabiliriz; örneğin "sabunumuz nasıl yapılıyor" hikâyesi kil animasyonla çok sevimli olur.`,
        ]],
        ['goster', 'stil-tarifi'],
        ['soyle', [
          `Seçtiğin stili korumanın yolu, Modül 5'te gördüğümüz stil tarifi. Bu kez animasyon için yazıyoruz.`,
          `Stil, renkler, ışık, mekân ve hareket. Her animasyon isteğinin sonuna bu tarifi ekliyorum. Böylece Kling'de, Flow'da ya da OpenArt'ta, hangi araçta üretirsem üreteyim, sahneler aynı markaya ait gibi duruyor.`,
          `Bu tarifi Modül 4'te Claude'da açtığımız Köpük Atölyesi projesine ekle. Claude sana animasyon isteği yazarken tarifi kendiliğinden kullanır.`,
        ]],
        ['sonuc', `Baloncuk'un 3B, 2B illüstrasyon ve stop-motion stillerinde yan yana görseli; Köpük Atölyesi'nin animasyon stil tarifi.`],
      ],
    },
    {
      no: '7.3', baslik: 'Claude ile hareketli yazı ve indirim afişi', sure: 9, araclar: 'Claude', ortak: 'Benzer',
      akis: [
        ['goster', 'b73'],
        ['soyle', [
          `İlk animasyonumuzu Claude ile yapacağız. Modül 6'da Claude'un Artifacts özelliğiyle değiştirilebilir bir gönderi şablonu hazırlamıştık. Aynı özellik hareketli tasarımlar da hazırlayabiliyor.`,
        ]],
        ['goster', 'artifact-akis'],
        ['soyle', [
          `Yöntem dört adım.`,
          `Bir: Sahneleri tarif edersin. Ne görünecek, hangi sırayla, kaç saniyede?`,
          `İki: Claude animasyonu hazırlar ve sohbetin yanında oynatır.`,
          `Üç: Beğenmediğin yeri tek değişiklikle düzelttirirsin.`,
          `Dört: Video olarak indirir, hikâyede ya da Reels'te paylaşırsın.`,
        ]],
        ['goster', 'anim-istek'],
        ['soyle', [
          `İsteğe bak: Bir film yönetmeni gibi sahne sahne yazdım. Önce baloncuklar süzülüyor, sonra "İLK SİPARİŞE" yazısı geliyor, sonra büyük "%20" sıfırdan yirmiye sayarak büyüyor ve zıplıyor, en sonda tarih beliriyor. Renkler markamızın renkleri.`,
          `Sayarak büyüyen bir rakam, durağan bir rakamdan çok daha dikkat çekicidir. İzleyici sayının nerede duracağını merak eder.`,
          `En sonda bir de "Video olarak indir" düğmesi istedim.`,
        ]],
        ['yap', { ekran: 'Claude (claude.ai)', adimlar: [
          `Claude'da **Yeni sohbet** aç; isteği yapıştır, **Enter**.`,
          `Artifact açılınca animasyonu baştan sona oynat; "%20"nin sayarak büyüdüğü ana dikkat çek.`,
          `Düzeltme isteğini yaz, **Enter**; yeni sürümü oynat.`,
          `**Video olarak indir** düğmesine tıkla; inen dosyayı aç ve oynat. [KONTROL ET]`,
        ], istek: [
          { baslik: 'İstek', metin: ANIM_ISTEK },
          { baslik: 'Düzeltme', metin: ANIM_DUZELT },
        ] }],
        ['dal', [
          { kosul: 'Video indiyse:', soyle: `Animasyonumuz video dosyası olarak indi. Bunu doğrudan hikâyeye ya da Reels'e yükleyebilirim. Dosya WebM olarak indiyse Instagram kabul etmeyebilir; o zaman Modül 9'da CapCut'ta açıp MP4 olarak kaydedeceğiz.` },
          { kosul: 'İndirme çalışmadıysa:', soyle: `İndirme bu sefer çalışmadı. Sorun değil; en kolay yol ekran kaydı. Windows'ta Windows, Alt ve R tuşlarına birlikte basarak, Mac'te Command, Shift ve 5 ile animasyonu kaydedebilirsin. Sonra CapCut'ta kenarlarını kırparız.` },
        ]],
        ['goster', 'yazi-kural'],
        ['soyle', [
          `Hareketli yazı hazırlarken dört kurala dikkat et.`,
          `Bir: Az kelime, büyük yazı. Bir ekranda en fazla beş altı kelime.`,
          `İki: Her yazı ekranda en az iki saniye kalsın. Hızla gelip giden yazıyı kimse okuyamaz.`,
          `Üç: Üstten ve alttan iki yüz elli piksel boş bırak. Modül 6'da gördüğümüz güvenli alan; Instagram bu kısımları kendi düğmeleriyle kaplıyor.`,
          `Dört: Hareket yazıyı okutmak için var. Her şey aynı anda zıplıyorsa izleyici yorulur ve kaydırır.`,
        ]],
        ['sonuc', `Claude ile hazırlanmış, %20'nin sayarak büyüdüğü 6 saniyelik dikey indirim animasyonu ve video dosyası.`],
        ['dikkat', `ChatGPT'nin Canvas özelliği de benzer hareketli tasarımlar hazırlayabiliyor; ama önizleme ve indirme düğmeleri her zaman çalışmayabiliyor. Bu derste Claude'u göster.`],
      ],
    },
    {
      no: '7.4', baslik: 'Canva ile tasarımı ve logoyu hareketlendirmek', sure: 9, araclar: 'Canva',
      akis: [
        ['goster', 'b74'],
        ['goster', 'canva-anim'],
        ['soyle', [
          `Elinde hazır bir tasarım varsa onu hareketlendirmenin en kolay yolu Canva. Modül 6'da hazırladığımız lavanta gönderisini birkaç tıkla videoya çevireceğiz.`,
          `Adımlar basit: Tasarımı açarsın, animasyon verirsin, önizlersin ve MP4 video ya da GIF olarak indirirsin.`,
        ]],
        ['yap', { ekran: 'Canva (canva.com)', adimlar: [
          `Canva'da Modül 6.3'teki **lavanta gönderisi** tasarımını aç.`,
          `Boş bir alana tıkla (sayfa seçilsin); üstteki **Canlandır** (Animate) düğmesine tıkla. [KONTROL ET]`,
          `Soldaki listeden önce **Sihirli Animasyon**'u (Magic Animate) seç; sonra birkaç hazır stilin üzerine gelip önizlemesini göster. [KONTROL ET]`,
          `Başlığa tıkla; **Canlandır** menüsünden yazıya ayrı bir animasyon seç (örneğin **Yükselme** ya da **Daktilo**).`,
          `**Oynat** ile önizle.`,
          `**Paylaş → İndir → MP4 video** seç ve indir.`,
        ] }],
        ['soyle', [
          `Bak, gönderimiz artık bir video. Ürün fotoğrafı yavaşça beliriyor, başlık aşağıdan yükseliyor. Bu videoyu Instagram'da gönderi olarak paylaştığında akışta hareket ettiği için daha çok dikkat çeker.`,
          `Yazıya ayrı bir animasyon vermek önemli. Böylece göz önce ürüne, sonra başlığa gider. Yani izleyicinin neye bakacağını sen belirlersin.`,
        ]],
        ['goster', 'logo-kural'],
        ['soyle', [
          `Şimdi logo animasyonu. Dört kural var.`,
          `Bir: İki üç saniye yeter. Uzun logo animasyonunu kimse izlemez.`,
          `İki: Videonun sonunda kullan. Başta logo göstermek izleyiciyi kaçırır; ilk saniye içeriğe ait olmalı.`,
          `Üç: Tek hareket. Belirme, büyüme ya da yerine oturma.`,
          `Dört: Video için MP4, web sitesi için GIF indir.`,
        ]],
        ['yap', { ekran: 'Canva', adimlar: [
          `**Tasarım oluştur → Instagram Reels videosu** (1080×1920) aç. [KONTROL ET]`,
          `Zemin rengini krem **#F4EEE4** yap; **Yüklemeler**'den **logo.png** dosyasını yükle ve ortaya yerleştir.`,
          `Logoyu seç; **Canlandır** menüsünden **Öğe animasyonları** bölümünde **Patlama** (Pop) ya da **Yükselme**'yi seç. [KONTROL ET]`,
          `Zaman çizelgesinde sayfanın süresini **3 saniye** yap.`,
          `**Oynat** ile önizle; **Paylaş → İndir → MP4 video** seç ve **logo-animasyon.mp4** olarak kaydet.`,
          `Aynı tasarımı bir de **GIF** olarak indirmeyi göster (indirme menüsünde dosya türünü değiştir).`,
        ] }],
        ['soyle', [
          `Üç saniyelik logo animasyonumuz hazır. Krem zeminde logomuz pıt diye beliriyor ve yerine oturuyor. Bunu Modül 9'da bütün videolarımızın sonuna ekleyeceğiz.`,
          `Bir ipucu daha: Canva'da bir öğeyi fareyle sürükleyerek kendi hareket yolunu da çizebilirsin. Örneğin Baloncuk'u ekranın bir köşesinden diğerine uçurabilirsin. Menü adı "Animasyon oluştur" ya da "Hareketi kaydet" olabilir; denemekten çekinme.`,
        ]],
        ['sonuc', `Canva'da hareketlendirilmiş lavanta gönderisi (MP4) ve 3 saniyelik logo animasyonu (logo-animasyon.mp4 ve GIF).`],
        ['dikkat', [
          `Canva menü adları sık değişiyor: "Canlandır", "Animasyon", "Animate", "Sihirli Animasyon", "Magic Animate". Çekimden önce kendi hesabında kontrol et. [KONTROL ET]`,
          `Ücretsiz Canva'da MP4 en fazla 1080p, GIF en fazla 720p iner; şeffaf arka planlı GIF Pro özelliği. [KONTROL ET]`,
        ]],
      ],
    },
    {
      no: '7.5', baslik: 'Fotoğrafı canlandırmak: Kling', sure: 8, araclar: 'Kling',
      akis: [
        ['goster', 'b75'],
        ['soyle', `Şimdi yapay zekâ animasyonunun en çok beğenilen türüne geçiyoruz: durağan bir fotoğrafı canlı bir videoya çevirmek. Bunun için Kling'i kullanacağız.`],
        ['goster', 'hafif-hareket'],
        ['soyle', [
          `Ürün fotoğrafını canlandırırken bir sır var: Ürünü değil, çevresini hareket ettir.`,
          `Bir fincandan yükselen buhar, sabunun üzerinde oluşan köpük, titreyen bir mum alevi ya da ürüne çok yavaş yaklaşan bir kamera.`,
          `Ürün yerinde durduğu için bozulma riski azalır; ama video yine de canlı ve sıcak görünür.`,
        ]],
        ['goster', 'kling-akis'],
        ['soyle', [
          `Kling'de fotoğraftan video dört adım: Görselden video bölümünde fotoğrafı yüklersin, hareketi yazarsın, istemediğin şeyleri negatif istek kutusuna yazarsın ve üretirsin.`,
          `Modül 5'te ürettiğimiz kış sahnesini canlandıracağız.`,
        ]],
        ['goster', 'kling-istek'],
        ['yap', { ekran: 'Kling (kling.ai)', adimlar: [
          `Kling'de **Video** bölümünü aç; **Görselden video** (Image to Video) sekmesini seç. [KONTROL ET]`,
          `**kis-sahnesi.png** dosyasını yükle.`,
          `İstek kutusuna Türkçe isteği yapıştır.`,
          `**Negatif istek** (Negative Prompt) kutusunu aç ve negatif isteği yapıştır. [KONTROL ET]`,
          `Süreyi **5 saniye** seç; harcanacak krediyi göster; **Oluştur**'a tıkla.`,
          `Video üretilirken **video-kontrol** slaytına geç ve anlatmaya devam et.`,
        ], istek: [
          { baslik: 'İstek (Türkçe)', metin: KLING_FOTO },
          { baslik: 'Negatif istek', metin: KLING_NEGATIF },
          { baslik: 'Sonuç kötüyse: İngilizce istek', metin: KLING_FOTO_EN },
        ] }],
        ['goster', 'video-kontrol'],
        ['soyle', [
          `Video hazırlanırken paylaşmadan önce yapacağımız kontrole bakalım. Video, fotoğraftan daha çok kontrol ister; çünkü her karede bir şey değişebilir.`,
          `Bir: Ürün baştan sona aynı mı? Şekline, rengine, desenine bak.`,
          `İki: Üzerinde etiket ya da yazı varsa bozuldu mu?`,
          `Üç: Fazladan bir el, bir nesne ya da tuhaf bir şey çıktı mı?`,
          `Dört: Hareket doğal mı? Ve ücretsiz pakette videonun köşesinde Kling filigranı var mı?`,
          `Videoyu bir kez normal hızda, bir kez de durdura durdura izle.`,
        ]],
        ['soyle', `Videomuz geldi. Birlikte izleyelim.`],
        ['dal', [
          { kosul: 'Video başarılıysa:', soyle: `Mum alevi titriyor, pencerede kar yağıyor, fincandan buhar yükseliyor ve kamera sabunumuza yavaşça yaklaşıyor. Sabun ise baştan sona aynı. Durağan bir fotoğraf, beş saniyede sıcak bir kış akşamına dönüştü.` },
          { kosul: 'Sabun bozulduysa ya da tuhaf bir şey varsa:', soyle: `Şu anda sabunun şekli değişiyor. Bu videoyu kullanmayacağım. İki şey deneyeceğim: Önce isteği İngilizcesiyle değiştireceğim; olmazsa hareketi azaltıp sadece "kamera çok yavaş yaklaşıyor" diyeceğim. Hareket azaldıkça bozulma da azalır.` },
        ]],
        ['yap', { ekran: 'Kling', adimlar: [
          `Videoyu **İndir** ile kaydet: **kis-video.mp4**. Köşedeki filigranı göster.`,
          `Sağ üstte kalan krediyi göster.`,
        ] }],
        ['soyle', [
          `Ücretsiz pakette videonun köşesinde Kling filigranı var ve bu videoyu ticari amaçla kullanamıyoruz. Satış için kullanacaksan ücretli pakete geçmen gerekiyor.`,
          `Kredine de bak: Beş saniyelik tek bir video bile görsellere göre çok daha fazla kredi harcıyor. Bu yüzden isteği iyi yaz ve her denemede tek bir şeyi değiştir.`,
        ]],
        ['sonuc', `Kling ile canlandırılmış kış sahnesi: titreyen mum, yağan kar, yükselen buhar ve yavaşça yaklaşan kamera (kis-video.mp4).`],
        ['dikkat', `Ücretsiz pakette videolar sıraya girebilir ve dakikalar sürebilir. Video geç gelirse önceden ürettiğin **yedek-foto.mp4** dosyasını oynat ve "Ben bu videoyu az önce aynı istekle ürettim" de.`],
      ],
    },
    {
      no: '7.6', baslik: 'Maskotu hareket ettirmek: başlangıç ve bitiş karesi', sure: 9, araclar: 'Gemini, Kling',
      akis: [
        ['goster', 'b76'],
        ['goster', 'bas-bit'],
        ['soyle', [
          `Maskotu hareket ettirirken sadece "el sallasın" demek yerine, hareketin nereden başlayıp nerede biteceğini de gösterebiliriz.`,
          `Soldaki başlangıç karesi videonun ilk anı: Baloncuk küvette duruyor. Sağdaki bitiş karesi videonun son anı: Baloncuk el sallıyor. Aradaki hareketi Kling üretiyor.`,
          `Böylece hareketin sonucu tahmin olmaktan çıkar; sen yönetirsin. Tek şart: İki kare aynı ışıkta ve aynı stilde olmalı.`,
          `Bitiş karesini Gemini'de, başlangıç karesini değiştirerek hazırlayacağız.`,
        ]],
        ['goster', 'bitis-istek'],
        ['yap', { ekran: 'Gemini', adimlar: [
          `Gemini'de **Yeni sohbet** aç; **baloncuk-banyo.png** dosyasını yükle.`,
          `Bitiş karesi isteğini yapıştır, **Enter**.`,
          `Sonucu başlangıç karesiyle yan yana göster; indir: **baloncuk-el.png**.`,
        ], istek: BITIS_KARESI }],
        ['soyle', `Aynı banyo, aynı ışık, aynı Baloncuk; tek fark eli havada. Şimdi Kling'e geçelim.`],
        ['goster', 'maskot-istek'],
        ['yap', { ekran: 'Kling', adimlar: [
          `**Görselden video** ekranında **Başlangıç ve bitiş karesi** (Start & End Frame) seçeneğini aç. [KONTROL ET]`,
          `Başlangıç karesine **baloncuk-banyo.png**, bitiş karesine **baloncuk-el.png** dosyasını yükle.`,
          `İsteği yapıştır; süreyi **5 saniye** seç; **Oluştur**.`,
          `Video gelince oynat; ilk ve son kareyi durdurarak göster.`,
        ], istek: KLING_MASKOT }],
        ['dal', [
          { kosul: 'Hareket akıcıysa:', soyle: `Baloncuk küvette duruyor, sonra neşeyle elini kaldırıp bize el sallıyor. Video tam istediğim karede başlıyor ve tam istediğim karede bitiyor. Hareketi ben yönettim, aradaki boşluğu Kling doldurdu.` },
          { kosul: 'Geçiş tuhafsa:', soyle: `Ortada bir yerde Baloncuk'un şekli bozuluyor. Bu genellikle iki kare birbirinden çok farklı olduğunda olur. Bitiş karesinde sadece eli değiştirip geri kalan her şeyi aynı bırakırsak geçiş düzelir.` },
        ]],
        ['goster', 'dongu-yol'],
        ['soyle', [
          `Şimdi derse başlarken söz verdiğim döngüyü yapalım.`,
          `Yöntem çok basit: Başlangıç ve bitiş karesine aynı görseli koyuyoruz. İstekte de hareketin sonunda ilk poza dönüleceğini söylüyoruz.`,
          `Video bittiğinde başa sardığında izleyici geçişi fark etmiyor ve bir kez daha izliyor.`,
        ]],
        ['yap', { ekran: 'Kling', adimlar: [
          `Aynı ekranda başlangıç karesine de bitiş karesine de **baloncuk-banyo.png** dosyasını yükle.`,
          `Döngü isteğini yapıştır; **Oluştur**.`,
          `Video gelince oynatıcıda **tekrar** (loop) ayarını aç ve iki üç kez arka arkaya oynat; geçiş anını göster. [KONTROL ET]`,
          `İki videoyu indir: **baloncuk-el-salla.mp4** ve **baloncuk-dongu.mp4**.`,
        ], istek: KLING_DONGU }],
        ['soyle', [
          `Bak, video bitiyor ve başa dönüyor; ama nerede bittiğini anlamak çok zor. İşte döngü bu. Reels'te paylaştığında izleyici bu beş saniyeyi farkında olmadan birkaç kez izleyecek.`,
          `Bir not: Kling'e Modül 5'te Baloncuk'u element olarak kaydetmiştik. Yeni sahnelerde başlangıç karesi yerine o elementi seçip Baloncuk'u farklı yerlerde hareket ettirebilirsin. Bunu Modül 8'de video sahnelerinde yapacağız.`,
        ]],
        ['goster', 'uygulama'],
        ['soyle', [
          `Şimdi sıra sende. Kendi markan için dört animasyon hazırla.`,
          `Claude ile hareketli bir kampanya afişi, Canva ile üç saniyelik logo animasyonu, Kling ile canlanan bir ürün fotoğrafı ve maskotun için bir döngü video.`,
          `Hepsinde aynı stil tarifini kullan ve dosyaları sakla; Modül 9'da bunları kurguda birleştireceğiz.`,
        ]],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. Sosyal medyada beş animasyon türü çok izleniyor: hareketli yazı, logo animasyonu, canlanan fotoğraf, maskot ve döngü. Bir ana stil seçiyor, stil tarifiyle her yerde koruyoruz.`,
          `Hareketli yazı için Claude, tasarım ve logo için Canva, fotoğraf ve maskot için Kling. Fotoğrafı canlandırırken ürünü değil çevresini hareket ettiriyoruz. Başlangıç ve bitiş karesiyle hareketi biz yönetiyoruz; aynı kare başta ve sonda olunca döngü oluyor.`,
          `Bir sonraki modülde kısa animasyonlardan hikâyesi olan videolara geçiyoruz: senaryo, storyboard ve video modelleri.`,
        ]],
        ['sonuc', `Başlangıç ve bitiş karesiyle el sallayan Baloncuk videosu ve aynı görselle üretilmiş döngü video (baloncuk-el-salla.mp4, baloncuk-dongu.mp4).`],
        ['dikkat', `Başlangıç ve bitiş karesi özelliği her modelde ve her pakette açık olmayabilir; Kling'de model seçiciyi değiştirmen gerekebilir. Ücretsiz pakette yoksa yedek videoları oynat ve özelliği ekranda göster. [KONTROL ET]`],
      ],
    },
  ],
  kaynaklar: [
    `Kling görselden video, negatif istek ve başlangıç–bitiş karesi: [[Kling O1 kullanım kılavuzu|https://kling.ai/quickstart/klingai-video-o1-user-guide]]; aynı kareyi başta ve sonda kullanarak döngü: [[Higgsfield: Kling başlangıç ve bitiş kareleri|https://higgsfield.ai/blog/Kling-Start-End-Frames]], [[ImagineArt: Kling 2.1 başlangıç–bitiş karesi|https://www.imagine.art/blogs/kling-2-1-start-end-frame-overview]]. Ücretsiz paket koşulları sık değişiyor; çekim günü [[Kling üyelik sayfası|https://kling.ai/app/membership/membership-plan]]. [KONTROL ET]`,
    `Canva'da video ve GIF indirme sınırları (ücretsiz: MP4 en fazla 1080p, GIF en fazla 720p): [[Canva Yardım: Video olarak indirme|https://www.canva.com/help/download-as-video/]]. Sihirli Animasyon: [[Canva Magic Animate|https://www.canva.com/pro/animator/]].`,
    `Claude Artifacts ile tarayıcıda çalışan animasyonlar; tarayıcıda video kaydı (MediaRecorder, Chrome'da MP4 desteği) tarayıcıya göre değişir. İndirme çalışmazsa ekran kaydı kullanılır. [KONTROL ET]`,
    `Instagram'da izlenme süresinin önemi: Adam Mosseri'nin 2025 açıklamaları; ayrıntı Modül 8.1'de.`,
  ],
};
