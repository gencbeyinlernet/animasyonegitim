// Modül 4 — Marka Kimliği: Logo, Renk ve Maskot (50 dk)
const LOGO_ISTEK = `Köpük Atölyesi adlı, el yapımı doğal sabunlar satan bir marka için logo tasarla.
Simge: Bir sabun köpüğü ve küçük bir yaprak.
Yazı: Simgenin altında "Köpük Atölyesi" yazsın; sade ve okunaklı bir yazı tipi.
Stil: Düz (flat), sade, en fazla 2 renk; lavanta moru ve adaçayı yeşili.
Beyaz arka plan. 4 farklı seçeneği tek görselde, 2x2 ızgara hâlinde göster.`;

const LOGO_SEC = `Sağ üstteki seçeneği beğendim. Sadece bu logoyu tek başına, büyük ve şeffaf arka planla yeniden çiz. Yazıyı harf harf aynen koru: "Köpük Atölyesi".`;

const PALET_ISTEK = `Bu logo, el yapımı doğal sabun markam Köpük Atölyesi'ne ait. Markam için 3 renkli bir renk paleti öner: 1 ana renk, 1 yardımcı renk, 1 açık zemin rengi. Logodaki renklerle uyumlu olsun.
Her renk için HEX kodunu, kısa bir adını ve neden seçildiğini bir cümleyle yaz.
Sonra başlıklar ve metinler için Canva'da bulunan, Türkçe karakterleri (ç, ğ, ı, İ, ö, ş, ü) eksiksiz destekleyen iki yazı tipi öner. Cevabı tablo olarak ver.`;

const MASKOT_ISTEK = `Köpük Atölyesi markası için sevimli bir maskot karakter tasarla.
Adı: Baloncuk.
Görünüş: Yuvarlak, yarı saydam, üzerinde gökkuşağı yansımaları olan bir sabun köpüğü. Büyük, parlak, sevimli gözleri ve küçük bir gülümsemesi var. Küçük, yuvarlak kolları ve elleri var. Başının üstünde küçük bir lavanta dalı duruyor.
Stil: Sevimli 3B çizgi film tarzı, yumuşak renkler, sade.
Beyaz arka plan, karakter tam boy ve önden görünsün.`;

const KARAKTER_SAYFASI = `Bu karakterin tasarımını hiç değiştirmeden bir karakter sayfası hazırla: Önden, yandan ve arkadan görünüşü; altında üç yüz ifadesi: mutlu, şaşkın, göz kırpan. Beyaz arka plan, yatay format. Sayfanın üstünde "BALONCUK" yazsın.`;

const GEMINI_POZ = `Bu karakter sayfasındaki karakteri hiç değiştirmeden yeni bir sahnede göster: Beyaz mermer bir banyo tezgâhında, mor bir lavanta sabununun yanında duruyor ve kameraya el sallıyor. Yumuşak sabah ışığı. Karakterin şekli, renkleri, gözleri ve başındaki lavanta dalı aynı kalsın. Dikey format.`;

const MARKA_DOSYASI = `KÖPÜK ATÖLYESİ — MARKA DOSYASI

Ne satıyoruz: El yapımı, doğal sabunlar. Soğuk işlem yöntemiyle küçük partiler hâlinde üretiyoruz.
Ürünler: Lavanta Sabunu (100 g, 149 TL), Defne Sabunu (100 g, 149 TL), Zeytinyağlı Sabun (100 g, 129 TL), Üçlü Hediye Kutusu (399 TL).
Hikâyemiz: Köpük Atölyesi 2022'de bir ev mutfağında başladı. Kurucumuz Deniz, ailesinin zeytinyağlı sabun tarifini bugünün doğal malzemeleriyle yeniden yorumladı.
Hedef kitle: 25-40 yaş arası, doğal ürünleri seven, cildine özen gösteren ve küçük üreticiyi desteklemeyi önemseyen kişiler.
Satış kanalları: Instagram, bir pazaryeri mağazası ve kendi web sitemiz.
Konuşma dili: Samimi ve sıcak. Okura "sen" diye hitap ederiz. En fazla 1-2 emoji kullanırız. Abartılı vaat ve sağlık iddiası ("tedavi eder", "iyileştirir") asla kullanmayız.
Renkler: Lavanta moru, adaçayı yeşili, krem zemin (HEX kodları marka kitinde).
Maskot: Baloncuk. Yarı saydam, gökkuşağı yansımalı, sevimli bir sabun köpüğü. Neşeli, meraklı ve biraz sakar.
Sabit hashtag'lerimiz: #köpükatölyesi #doğalsabun #elyapımısabun`;

const PROJE_TALIMAT = `Sen Köpük Atölyesi markasının sosyal medya sorumlususun. Her cevabında proje dosyalarındaki marka dosyasına uy: ürün bilgileri, hikâye, hedef kitle ve konuşma dili oradan gelir. Dosyada olmayan bir bilgiyi uydurma; bilmiyorsan bana sor.`;

const BECERI_ISTEK = `Köpük Atölyesi için "gönderi metni" adında bir beceri oluşturmak istiyorum. Bu beceri her kullanıldığında:
- Ürün için 3 farklı Instagram gönderi metni yazsın; her birinin ilk cümlesi farklı bir yolla dikkat çeksin.
- Her metin en fazla 4 cümle olsun ve sonunda okura gerçek bir soru sorsun.
- Sonuna sabit hashtag'lerimiz dahil toplam 5 hashtag eklesin.
- Samimi dil, "sen" hitabı, en fazla 2 emoji; sağlık iddiası olmasın.
Beceriyi oluşturmadan önce eksik bir bilgi varsa bana sor.`;

module.exports = {
  kod: 'm04',
  baslik: 'Marka Kimliği: Logo, Renk ve Maskot',
  ozet: `Markanın logosu, renkleri, yazı tipleri ve sosyal medyada markayı temsil edecek maskot karakteri yapay zekâ ile oluşturulur; marka bilgileri ChatGPT ve Claude projeleriyle yapay zekâya kalıcı olarak öğretilir.`,
  araclar: 'ChatGPT, Gemini, Canva, Claude',
  hazirlik: [
    `ChatGPT, Gemini, Canva ve Claude sekmeleri açık olsun.`,
    `4.2'deki logo ve 4.5'teki maskot üretimi bir dakika kadar sürebilir. Logo, yazı ve maskot sonuçlarını **çekimden önce bir kez dene**; sonuç kötü çıkarsa isteği kılavuzdaki düzeltmelerle iyileştir. Videoda canlı üret, ama yedek olarak beğendiğin sonuçları masaüstünde tut (**logo.png**, **baloncuk.png**, **baloncuk-karakter-sayfasi.png**).`,
    `4.4 için Canva'da daha önce oluşturulmuş bir marka kiti varsa sil (ücretsiz pakette tek marka kiti hakkı var).`,
    `4.6 için kılavuzdaki **marka dosyası** metnini bir Word belgesine yapıştır ve masaüstüne **marka-dosyasi.docx** olarak kaydet.`,
    `4.6'da ChatGPT ve Claude'da **Köpük Atölyesi** adlı bir proje olmasın; canlı oluşturacaksın.`,
    `Claude'da beceri oluşturmak için **Ayarlar → Yetenekler** bölümünde **Kod çalıştırma ve dosya oluşturma** açık olmalı. [KONTROL ET]`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 4', baslik: 'Marka Kimliği: Logo, Renk ve Maskot', alt: 'Markanın yüzünü, rengini ve sesini yapay zekâyla oluşturmak', bilgi: '6 ders · 50 dakika' },
    // 4.1
    { id: 'b41', tur: 'bolum', no: '4.1', baslik: 'Marka kimliği nedir?', sure: 7 },
    { id: 'tanim', tur: 'alinti', zemin: 'koyu', ust: 'Marka kimliği', metin: 'Logoyu görmeden\n__"Bu onların paylaşımı"__ dedirten şey.', alt: 'Akışta tanınmak, takip edilmenin ilk adımı.' },
    { id: 'dort-parca', tur: 'kartlar', ust: 'Dört parça', baslik: 'Marka kimliğinin parçaları', sutun: 4, kartlar: [
      { ikon: 'sparkles', baslik: 'Logo', metin: 'Markanın imzası' },
      { ikon: 'palette', baslik: 'Renkler', metin: 'Akışta ilk fark edilen şey' },
      { ikon: 'type', baslik: 'Yazı tipi', metin: 'Markanın el yazısı' },
      { ikon: 'message-circle', baslik: 'Konuşma dili', metin: 'Markanın sesi' },
    ], not: 'Bir de beşinci parça ekleyeceğiz: maskot.' },
    { id: 'tutarli', tur: 'karsilastir', ust: 'Fark nerede?', baslik: 'Dağınık hesap, tutarlı hesap', orta: 'vs',
      sol: { ikon: 'frown', baslik: 'Dağınık', isaret: 'x', maddeler: ['Her gönderi farklı renkte', 'Her seferinde farklı yazı tipi', 'Bir gün resmî, bir gün esprili'], ornek: 'Takipçi markayı akışta tanımaz.' },
      sag: { ikon: 'smile', baslik: 'Tutarlı', maddeler: ['Aynı renkler, aynı yazı tipleri', 'Aynı konuşma dili', 'Tanıdık bir maskot'], ornek: 'Akışta görür görmez tanınır.' } },
    { id: 'bu-modul', tur: 'akis', ust: 'Bu modülde', baslik: 'Köpük Atölyesi\'nin kimliğini kuruyoruz', adimlar: [
      { ikon: 'sparkles', baslik: 'Logo', metin: 'ChatGPT' },
      { ikon: 'palette', baslik: 'Renk ve yazı', metin: 'ChatGPT' },
      { ikon: 'layout-template', baslik: 'Marka kiti', metin: 'Canva' },
      { ikon: 'smile', baslik: 'Maskot', metin: 'ChatGPT, Gemini' },
      { ikon: 'folder', baslik: 'Proje', metin: 'ChatGPT, Claude' },
    ] },
    // 4.2
    { id: 'b42', tur: 'bolum', no: '4.2', baslik: 'ChatGPT ile logo tasarlamak', sure: 10, araclar: 'ChatGPT, Canva' },
    { id: 'logo-kural', tur: 'kartlar', ust: 'İyi logonun kuralları', baslik: 'Sade logo, akılda kalan logo', sutun: 4, kartlar: [
      { ikon: 'shapes', baslik: 'Sade', metin: 'Tek bir simge, az ayrıntı' },
      { ikon: 'palette', baslik: 'En fazla 2 renk', metin: 'Her zeminde çalışır' },
      { ikon: 'search', baslik: 'Küçükken okunur', metin: 'Profil fotoğrafı çok küçük görünür' },
      { ikon: 'type', baslik: 'Okunaklı yazı', metin: 'Süslü yazı tipinden kaçın' },
    ], not: 'Instagram profil fotoğrafı yuvarlak kesilir. Simge yuvarlağın içine sığmalı.' },
    { id: 'logo-istek', tur: 'istek', ust: 'Logo isteği', arac: 'ChatGPT', kucuk: true, metin: LOGO_ISTEK },
    { id: 'logo-kontrol', tur: 'madde', ust: 'Logoyu seçerken', baslik: 'Üç kontrol', maddeler: [
      { ikon: 'search', metin: 'Yazı **harf harf** doğru mu? "Köpük Atölyesi"nde Ö ve ü var.' },
      { ikon: 'scan', metin: 'Telefonda küçültünce simge hâlâ anlaşılıyor mu?' },
      { ikon: 'copyright', metin: 'Bilinen bir markanın logosuna benziyor mu?' },
    ] },
    { id: 'seffaf', tur: 'karsilastir', ust: 'Arka planı silmek', baslik: 'Logoyu her zemine koyabilmek için', orta: '/', sagVurgu: false,
      sol: { ikon: 'wand-sparkles', baslik: 'ChatGPT\'den iste', maddeler: ['"Şeffaf arka planla yeniden çiz"', 'Ücretsiz'] },
      sag: { ikon: 'eraser', baslik: 'Canva\'da sil', maddeler: ['Düzenle → Arka plan sökücü', 'Canva Pro özelliği'] } },
    // 4.3
    { id: 'b43', tur: 'bolum', no: '4.3', baslik: 'Renk paleti ve yazı tipi seçtirmek', sure: 6, araclar: 'ChatGPT' },
    { id: 'renk-anlam', tur: 'kartlar', ust: 'Renklerin dili', baslik: 'Her rengin bir duygusu var', sutun: 3, sik: true, kartlar: [
      { ikon: 'flower-2', baslik: 'Mor', metin: 'Sakinlik, özen, lüks', renk: '#7B5EA7' },
      { ikon: 'leaf', baslik: 'Yeşil', metin: 'Doğa, tazelik, sağlık', renk: '#5E8B6A' },
      { ikon: 'droplets', baslik: 'Mavi', metin: 'Güven, temizlik, ferahlık', renk: '#3A78B5' },
      { ikon: 'percent', baslik: 'Kırmızı', metin: 'Enerji, indirim, acele', renk: '#E5322D' },
      { ikon: 'sun', baslik: 'Sarı ve turuncu', metin: 'Neşe, samimiyet', renk: '#E59A1A' },
      { ikon: 'star', baslik: 'Siyah', metin: 'Şıklık, premium', renk: '#1D1D1B' },
    ], not: 'Bunlar çoğu insanda uyanan genel çağrışımlar; kesin kurallar değil.' },
    { id: 'palet', tur: 'kartlar', ust: 'Basit palet', baslik: 'Üç renk yeter', sutun: 3, kartlar: [
      { ikon: 'palette', baslik: 'Ana renk', metin: 'Logoda ve başlıklarda. Markanın rengi.' },
      { ikon: 'paintbrush', baslik: 'Yardımcı renk', metin: 'Düğmeler, vurgular, ikinci başlıklar.' },
      { ikon: 'layers', baslik: 'Zemin rengi', metin: 'Açık, sakin bir arka plan.' },
    ], not: 'Renkleri HEX koduyla kaydet. Örnek: #7B5EA7. Bu kod, rengin her araçta aynı çıkmasını sağlar.' },
    { id: 'yazi-tipi', tur: 'madde', ust: 'Yazı tipi seçerken', baslik: 'İki yazı tipi, bir kural', maddeler: [
      { ikon: 'type', metin: '**Başlık** için karakterli, **metin** için sade bir yazı tipi.' },
      { ikon: 'triangle-alert', metin: 'Türkçe karakterleri test et: **ç ğ ı İ ö ş ü**. Desteklemeyen yazı tipi harfleri bozar.' },
      { ikon: 'check', metin: 'Canva\'da bulunan yazı tiplerini seç; böylece her tasarımda kullanabilirsin.' },
    ] },
    { id: 'palet-istek', tur: 'istek', ust: 'Renk ve yazı tipi isteği', arac: 'ChatGPT', kucuk: true, metin: PALET_ISTEK },
    // 4.4
    { id: 'b44', tur: 'bolum', no: '4.4', baslik: 'Canva\'da marka kiti oluşturmak', sure: 7, araclar: 'Canva' },
    { id: 'kit-nedir', tur: 'akis', ust: 'Marka kiti', baslik: 'Bir kez kaydet, her tasarımda kullan', adimlar: [
      { ikon: 'upload', baslik: 'Kaydet', metin: 'Renkler, logo, yazı tipleri' },
      { ikon: 'layout-template', baslik: 'Tasarım aç', metin: 'Herhangi bir şablon' },
      { ikon: 'mouse-pointer-click', baslik: 'Tek tıkla uygula', metin: 'Marka renkleri hep el altında' },
    ] },
    { id: 'kit-paket', tur: 'tablo', ust: 'Ücretsiz mi?', baslik: 'Marka kitinde paket farkı', basliklar: ['', 'Ücretsiz Canva', 'Canva Pro'], satirlar: [
      ['Marka kiti sayısı', '1', 'Birden fazla'],
      ['Renk', 'En fazla 3', 'Daha fazla'],
      ['Logo ve yazı tipi', 'Logoyu "Yüklenenler"e koy', 'Marka kitine kaydedilir'],
    ], not: 'Canva, Ocak 2026\'da ücretsiz marka kitini 3 renkle sınırladı. Çekim günü kontrol et.' },
    // 4.5
    { id: 'b45', tur: 'bolum', no: '4.5', baslik: 'Marka maskotu (karakter) tasarlamak', sure: 10, araclar: 'ChatGPT, Gemini' },
    { id: 'neden-maskot', tur: 'kartlar', ust: 'Neden maskot?', baslik: 'Sosyal medyada karakterler kazanır', sutun: 3, kartlar: [
      { ikon: 'heart', baslik: 'Sevilir', metin: 'İnsanlar ürünü değil, karakteri takip eder.' },
      { ikon: 'eye', baslik: 'Tanınır', metin: 'Akışta görür görmez markanı hatırlatır.' },
      { ikon: 'clapperboard', baslik: 'Hikâye anlatır', metin: 'Konuşur, şaşırır, dans eder: dizi gibi içerik çıkar.' },
    ], not: 'Yüzünü göstermek istemeyen küçük işletmeler için en iyi çözüm.' },
    { id: 'baloncuk', tur: 'istek', ust: 'Maskotumuz: Baloncuk', arac: 'ChatGPT', kucuk: true, metin: MASKOT_ISTEK },
    { id: 'tutarlilik', tur: 'karsilastir', ust: 'En büyük sorun', baslik: 'Her görselde aynı karakter', ortaIkon: 'arrow-right', sagVurgu: true,
      sol: { ikon: 'triangle-alert', baslik: 'Sorun', isaret: 'x', maddeler: ['Her üretimde karakter biraz değişir', 'Gözler, renkler, oranlar kayar'] },
      sag: { ikon: 'file-text', baslik: 'Çözüm: Karakter sayfası', maddeler: ['Önden, yandan, arkadan', 'Farklı yüz ifadeleri', 'Her yeni görselde bu sayfayı yükle'] } },
    { id: 'sayfa-istek', tur: 'istek', ust: 'Karakter sayfası isteği', arac: 'ChatGPT', kucuk: true, metin: KARAKTER_SAYFASI },
    { id: 'gemini-poz', tur: 'istek', ust: 'Yeni poz: karakter sayfasını yükle', arac: 'Gemini', kucuk: true, metin: GEMINI_POZ },
    // 4.6
    { id: 'b46', tur: 'bolum', no: '4.6', baslik: 'Markanı yapay zekâya tanıtmak: Projeler', sure: 10, araclar: 'ChatGPT, Claude' },
    { id: 'her-sefer', tur: 'alinti', zemin: 'koyu', ust: 'Sorun', metin: 'Her sohbette markanı\n__baştan mı anlatacaksın?__', alt: 'Hayır. Bir kez anlat, proje hatırlasın.' },
    { id: 'proje-ne', tur: 'kartlar', ust: 'Proje nedir?', baslik: 'Markana özel bir çalışma odası', sutun: 3, kartlar: [
      { ikon: 'file-text', baslik: 'Talimat', metin: 'Her sohbette geçerli kurallar: rolü, dili, sınırları' },
      { ikon: 'folder', baslik: 'Dosyalar', metin: 'Marka dosyası, ürün listesi, logo' },
      { ikon: 'message-circle', baslik: 'Sohbetler', metin: 'Projedeki her sohbet bu bilgileri bilir' },
    ] },
    { id: 'marka-dosyasi', tur: 'madde', ust: 'Marka dosyasında ne olmalı?', baslik: 'Tek sayfalık marka dosyası', kucuk: true, maddeler: [
      { ikon: 'shopping-bag', metin: '**Ürünler:** ad, gramaj, fiyat' },
      { ikon: 'book-open', metin: '**Hikâye:** ne zaman, nasıl başladı' },
      { ikon: 'users', metin: '**Hedef kitle:** kime satıyoruz' },
      { ikon: 'message-circle', metin: '**Konuşma dili:** hitap, emoji, asla kullanmadıklarımız' },
      { ikon: 'palette', metin: '**Renkler ve maskot:** HEX kodları, Baloncuk\'un kişiliği' },
      { ikon: 'hash', metin: '**Sabit hashtag\'ler**' },
    ] },
    { id: 'proje-paket', tur: 'tablo', ust: 'Ücretsiz pakette', baslik: 'Projeler ücretsiz de kullanılabiliyor', basliklar: ['', 'ChatGPT', 'Claude'], satirlar: [
      ['Adı', 'Projeler', 'Projeler (Projects)'],
      ['Ücretsiz pakette', 'Var; proje başına 5 dosya', 'Var; sınırlar pakete göre değişir'],
      ['Talimat', 'Proje talimatları', 'Proje talimatları'],
    ], not: 'Sınırlar sık değişir; çekim günü kontrol et.' },
    { id: 'beceri', tur: 'karsilastir', ust: 'Claude\'a özel', baslik: 'Proje ve beceri farkı', orta: '+', sagVurgu: true,
      sol: { ikon: 'folder', baslik: 'Proje', alt: 'Markayı bilir', maddeler: ['Ürünler, hikâye, dil', 'Sadece o projenin sohbetlerinde'] },
      sag: { ikon: 'zap', baslik: 'Beceri (Skill)', alt: 'İşi nasıl yapacağını bilir', maddeler: ['Tekrar eden bir işin tarifi', 'Gerektiğinde her sohbette kendiliğinden devreye girer'] } },
    { id: 'uygulama', tur: 'akis', ust: 'Uygulama', baslik: 'Kendi markanın kimliği', adimlar: [
      { ikon: 'sparkles', baslik: 'Logo', metin: '4 seçenek, birini seç' },
      { ikon: 'palette', baslik: 'Renk ve yazı', metin: '3 renk, 2 yazı tipi' },
      { ikon: 'layout-template', baslik: 'Marka kiti', metin: 'Canva\'ya kaydet' },
      { ikon: 'smile', baslik: 'Maskot', metin: 'Karakter sayfasıyla' },
      { ikon: 'folder', baslik: 'Proje', metin: 'Marka dosyasıyla' },
    ] },
    { id: 'ozet', tur: 'madde', ust: 'Modül 4 özeti', baslik: 'Neler öğrendik?', maddeler: [
      { ikon: 'sparkles', metin: 'Logo **sade** olur, küçükken okunur; yazısı harf harf kontrol edilir.' },
      { ikon: 'palette', metin: '**3 renk** ve **2 yazı tipi** yeter; Türkçe karakterleri test et.' },
      { ikon: 'smile', metin: 'Maskotun tutarlı kalması için **karakter sayfası** kullan.' },
      { ikon: 'folder', metin: 'Markanı bir kez **projeye** anlat; tekrar eden işleri **beceri** yap.' },
    ] },
  ],
  dersler: [
    {
      no: '4.1', baslik: 'Marka kimliği nedir?', sure: 7, araclar: 'Sunum',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `Dördüncü modüle hoş geldin. Artık yapay zekâyla nasıl konuşacağımızı biliyoruz. Bu modülde o bilgiyle markamıza bir kimlik kazandıracağız.`,
          `Modülün sonunda Köpük Atölyesi'nin bir logosu, renkleri, yazı tipleri ve sosyal medyada markamızı temsil edecek bir maskotu olacak. Ayrıca bütün bunları yapay zekâya bir kez öğreteceğiz, böylece her seferinde baştan anlatmayacağız.`,
        ]],
        ['goster', 'b41'],
        ['goster', 'tanim'],
        ['soyle', [
          `Marka kimliği nedir? En basit tanımı şu: Logoyu görmeden "Bu onların paylaşımı" dedirten şey.`,
          `Instagram'da akışı hızla kaydırırken bazı paylaşımları adını okumadan tanırsın. Renklerinden, yazılarından, üslubundan... İşte bu marka kimliği.`,
          `Bu neden önemli? Çünkü akışta tanınan marka hatırlanır, hatırlanan marka takip edilir, takip edilen marka satar.`,
        ]],
        ['goster', 'dort-parca'],
        ['soyle', [
          `Marka kimliğinin dört temel parçası var.`,
          `Logo, markanın imzası. Renkler, akışta ilk fark edilen şey. Yazı tipi, markanın el yazısı. Konuşma dili de markanın sesi: Müşterine "sen" mi diyorsun, "siz" mi? Esprili mi konuşuyorsun, ciddi mi?`,
          `Biz bunlara beşinci bir parça ekleyeceğiz: maskot. Sosyal medyada çok etkileşim alan içeriklerin önemli bir kısmı karakterlerle yapılıyor; bunu birazdan konuşacağız.`,
        ]],
        ['goster', 'tutarli'],
        ['soyle', [
          `Küçük işletmelerin en sık yaptığı hata dağınıklık. Her gönderi başka renkte, her seferinde başka bir yazı tipi; bir gün çok resmî, ertesi gün çok esprili bir dil.`,
          `Böyle olunca takipçi markayı akışta tanımaz. Sağdaki gibi tutarlı bir hesapta ise renkler, yazı tipleri ve dil hep aynıdır. Gönderiyi görür görmez kimin olduğunu anlarsın.`,
          `Eskiden bu tutarlılığı sağlamak için bir tasarım ajansına para ödemek gerekiyordu. Şimdi yapay zekâyla bir öğleden sonrada yapabiliyoruz.`,
        ]],
        ['goster', 'bu-modul'],
        ['soyle', `Bu modülün planı şöyle: Önce ChatGPT ile logomuzu tasarlayacağız. Sonra renklerimizi ve yazı tiplerimizi seçtireceğiz. Bunları Canva'da marka kitine kaydedeceğiz. Ardından maskotumuz Baloncuk'u tasarlayacağız. En sonda da bütün bu bilgileri ChatGPT ve Claude'daki projelere yükleyeceğiz.`],
      ],
    },
    {
      no: '4.2', baslik: 'ChatGPT ile logo tasarlamak', sure: 10, araclar: 'ChatGPT, Canva',
      akis: [
        ['goster', 'b42'],
        ['goster', 'logo-kural'],
        ['soyle', [
          `Logo tasarlamadan önce iyi bir logonun dört kuralını bilelim.`,
          `Bir: Sade olsun. Tek bir simge ve az ayrıntı. Karmaşık logolar akılda kalmaz.`,
          `İki: En fazla iki renk. Böylece hem açık hem koyu zeminde çalışır.`,
          `Üç: Küçükken okunsun. Logonun en çok görüneceği yer Instagram profil fotoğrafı ve orada çok küçük görünür. Ayrıca profil fotoğrafı yuvarlak kesilir; simgen o yuvarlağın içine sığmalı.`,
          `Dört: Yazısı okunaklı olsun. Çok süslü yazı tiplerinden kaçın.`,
        ]],
        ['goster', 'logo-istek'],
        ['soyle', [
          `Bu kuralları bir isteğe dönüştürdüm. Simgeyi, yazıyı, stili ve renkleri tarif ettim. Bir de önemli bir şey yaptım: Tek logo yerine dört seçenek istedim. Böylece aralarından seçim yapabileceğim.`,
        ]],
        ['yap', { ekran: 'ChatGPT', adimlar: [
          `ChatGPT'de **Yeni sohbet** aç, logo isteğini yapıştır, **Enter**.`,
          `Görsel gelince tıklayıp büyüt; dört seçeneği tek tek göster.`,
        ], istek: LOGO_ISTEK }],
        ['soyle', `Görsel hazırlanırken şunu söyleyeyim: Yapay zekâ logoyu bir görsel olarak üretir. Bu görsel sosyal medya ve web sitesi için yeterli. Ama logoyu tabelaya ya da büyük bir baskıya basacaksan, bir tasarımcıdan logoyu vektör formatına çevirmesini isteyebilirsin.`],
        ['goster', 'logo-kontrol'],
        ['soyle', [
          `Dört seçeneğimiz geldi. Seçmeden önce üç kontrol yapıyoruz.`,
          `Bir: Yazı harf harf doğru mu? "Köpük Atölyesi"nde büyük Ö ve küçük ü harfleri var. Yapay zekâ Türkçe harflerde bazen hata yapar.`,
          `İki: Telefonda küçülttüğümde simge hâlâ anlaşılıyor mu?`,
          `Üç: Bilinen bir markanın logosuna benziyor mu? Yapay zekâ gördüğü örneklerden öğrendiği için bazen var olan bir logoya benzeyen bir şey üretebilir. Logoyu kullanmadan önce bunu kontrol et. Telif ve marka konusunu Modül 13'te ayrıca konuşacağız.`,
        ]],
        ['dal', [
          { kosul: 'Seçeneklerden birinde yazı doğruysa:', soyle: `Sağ üstteki seçeneği beğendim; yazısı da doğru. Şimdi bu logoyu tek başına ve şeffaf arka planla isteyeceğim.` },
          { kosul: 'Hiçbirinde yazı doğru değilse:', soyle: `Yazılarda hata var. Bu yüzden beğendiğim simgeyi seçip yazıyı düzeltmesini isteyeceğim. Düzeltme isteğinde yazılacak kelimeyi tırnak içinde, harf harf veriyorum.` },
        ]],
        ['yap', { ekran: 'ChatGPT, aynı sohbet', adimlar: [
          `Beğendiğin seçeneğe göre isteği düzenle ("sağ üstteki" yerine doğru konumu yaz), **Enter**.`,
          `Logo gelince görselin üzerine gel, **İndir** simgesine tıkla ve masaüstüne **logo.png** olarak kaydet. [KONTROL ET]`,
        ], istek: LOGO_SEC }],
        ['goster', 'seffaf'],
        ['soyle', [
          `Neden şeffaf arka plan istedim? Çünkü logoyu farklı renkteki zeminlere, fotoğrafların üzerine koyacağız. Arka planı beyaz kalırsa logonun etrafında beyaz bir kutu görünür.`,
          `Bunun iki yolu var. Birincisi az önce yaptığımız gibi ChatGPT'den doğrudan şeffaf arka planlı logo istemek; bu ücretsiz.`,
          `İkincisi Canva'nın arka plan sökücüsünü kullanmak. Bu bir Canva Pro özelliği. Göstereyim.`,
        ]],
        ['yap', { ekran: 'Canva (canva.com)', adimlar: [
          `Canva ana sayfasında **Tasarım oluştur**'a tıkla ve **Instagram gönderisi**'ni seç. [KONTROL ET]`,
          `Masaüstündeki **logo.png** dosyasını sürükleyip tasarımın üzerine bırak.`,
          `Logoya tıkla, üstteki **Düzenle** düğmesine tıkla, **Arka plan sökücü**'yü seç. [KONTROL ET]`,
          `Sol menüdeki arka plan rengini koyu bir renk yap; logonun etrafında beyaz kutu kalmadığını göster.`,
        ] }],
        ['sonuc', `Köpük Atölyesi için seçilmiş, şeffaf arka planlı bir logo (logo.png) ve Canva'da koyu zemin üzerinde gösterimi.`],
        ['dikkat', [
          `ChatGPT'nin şeffaf arka plan isteğini her seferinde uygulamadığı olabilir. Görseli indirip koyu bir zemine koyarak kontrol et. [KONTROL ET]`,
          `Canva Pro yoksa Canva arka plan sökücüyü göstermeden sadece anlat; ChatGPT yolunu kullan.`,
        ]],
      ],
    },
    {
      no: '4.3', baslik: 'Renk paleti ve yazı tipi seçtirmek', sure: 6, araclar: 'ChatGPT',
      akis: [
        ['goster', 'b43'],
        ['goster', 'renk-anlam'],
        ['soyle', [
          `Renkler insanlarda duygu uyandırır. Bunlar kesin kurallar değil ama çoğu insanda uyanan genel çağrışımlar var.`,
          `Mor sakinlik, özen ve lüks hissi verir; lavanta sabunumuz için çok uygun. Yeşil doğayı ve tazeliği anlatır. Mavi güven ve temizlik hissi verir.`,
          `Kırmızı enerjiktir; indirim ve acele duygusu için kullanılır. Sarı ve turuncu neşe ve samimiyet anlatır. Siyah ise şık ve premium bir his verir.`,
        ]],
        ['goster', 'palet'],
        ['soyle', [
          `Bir marka için üç renk yeter. Ana renk, markanın rengidir; logoda ve başlıklarda kullanılır. Yardımcı renk vurgular ve düğmeler için. Zemin rengi de açık ve sakin bir arka plan rengi.`,
          `Renkleri her zaman HEX koduyla kaydet. HEX kodu, başında diyez işareti olan altı haneli bir koddur. Bu kod, rengin Canva'da, web sitende, her yerde birebir aynı çıkmasını sağlar.`,
        ]],
        ['goster', 'yazi-tipi'],
        ['soyle', [
          `Yazı tipinde de kural basit: Başlıklar için karakterli bir yazı tipi, metinler için sade ve kolay okunan bir yazı tipi.`,
          `Ama Türkçede çok önemli bir tuzak var: Her yazı tipi Türkçe karakterleri desteklemez. Beğendiğin bir yazı tipinde "ğ" ya da büyük "İ" harfi bozuk çıkabilir. Seçmeden önce mutlaka "ç, ğ, ı, İ, ö, ş, ü" harflerini yazıp test et.`,
        ]],
        ['goster', 'palet-istek'],
        ['yap', { ekran: 'ChatGPT, 4.2\'deki sohbet', adimlar: [
          `4.2'de logoyu ürettiğin sohbete devam et; logo zaten sohbette olduğu için yeniden yüklemene gerek yok.`,
          `Renk ve yazı tipi isteğini yapıştır, **Enter**.`,
          `Gelen tabloyu göster; HEX kodlarını bir not dosyasına kopyala (4.4'te kullanacaksın).`,
        ], istek: PALET_ISTEK }],
        ['soyle', [
          `İsteğimde logoyu referans verdim ve "logodaki renklerle uyumlu olsun" dedim. Yazı tipi için de iki şart koydum: Canva'da bulunsun ve Türkçe karakterleri eksiksiz desteklesin.`,
          `Bak, ChatGPT her rengin HEX kodunu, adını ve neden seçtiğini yazdı. Yazı tiplerini de önerdi. Önerdiği yazı tiplerini Canva'da Türkçe harflerle ben ayrıca test edeceğim; yapay zekânın bu konuda yanılabileceğini artık biliyoruz.`,
        ]],
        ['sonuc', `ChatGPT'de 3 renkli palet (HEX kodları, adları, gerekçeleri) ve 2 yazı tipi önerisi; HEX kodları bir not dosyasında.`],
      ],
    },
    {
      no: '4.4', baslik: 'Canva\'da marka kiti oluşturmak', sure: 7, araclar: 'Canva',
      akis: [
        ['goster', 'b44'],
        ['goster', 'kit-nedir'],
        ['soyle', [
          `Logomuz, renklerimiz ve yazı tiplerimiz hazır. Şimdi onları Canva'da tek bir yere kaydedeceğiz: marka kiti.`,
          `Marka kitine bir kez kaydedersin; sonra hangi tasarımı açarsan aç, marka renklerin ve yazı tiplerin hep el altında olur. Her seferinde HEX kodu aramazsın.`,
        ]],
        ['goster', 'kit-paket'],
        ['soyle', [
          `Burada paket farkını bilmen lazım. Ücretsiz Canva'da bir marka kiti oluşturabiliyorsun, ama en fazla üç renk kaydedebiliyorsun. Neyse ki biz de üç renkli bir palet seçtik.`,
          `Logo ve yazı tiplerini marka kitine kaydetmek Canva Pro'da. Pro'n yoksa logoyu "Yüklenenler" bölümüne yükle; yazı tipi adlarını da bir kenara not et.`,
        ]],
        ['yap', { ekran: 'Canva (canva.com)', adimlar: [
          `Canva ana sayfasında sol menüden **Marka**'ya tıkla. [KONTROL ET]`,
          `**Marka kiti ekle** (ya da **Yeni ekle**) düğmesine tıkla; adını **Köpük Atölyesi** yaz. [KONTROL ET]`,
          `**Renkler** bölümünde **+** simgesine tıkla; not dosyasındaki HEX kodlarını tek tek yapıştır.`,
          `Pro hesabın varsa **Logolar** bölümüne **logo.png** dosyasını, **Yazı tipleri** bölümüne başlık ve metin yazı tiplerini ekle. Pro yoksa logoyu **Yüklenenler**'e yükle.`,
          `Ana sayfaya dön, **Tasarım oluştur → Instagram gönderisi** aç. Bir yazı ekle; yazı rengine tıkla ve renk panelinin en üstünde marka renklerini göster.`,
          `Yazıya **çğıİöşü** yaz ve başlık yazı tipini seç; harflerin doğru göründüğünü göster.`,
        ] }],
        ['soyle', [
          `Bak, renk panelinin en üstünde artık markamızın renkleri duruyor. Hangi tasarımı açarsam açayım, tek tıkla marka rengimi seçebilirim.`,
          `Yazı tipi testini de yapıyorum: "ç, ğ, ı, büyük İ, ö, ş, ü"... Hepsi düzgün görünüyor. Bir harf bozuk çıksaydı bu yazı tipini kullanmayacaktım.`,
        ]],
        ['sonuc', `Canva'da Köpük Atölyesi marka kiti: 3 renk (Pro ise logo ve yazı tipleri); yeni bir tasarımda marka renklerinin görünmesi ve Türkçe karakter testi.`],
        ['dikkat', `Canva'nın ücretsiz marka kiti koşulları Ocak 2026'da değişti. Çekim günü Canva'nın fiyat sayfasında "Brand Kit" satırını kontrol et ve videoda o günkü durumu söyle. [KONTROL ET]`],
      ],
    },
    {
      no: '4.5', baslik: 'Marka maskotu (karakter) tasarlamak', sure: 10, araclar: 'ChatGPT, Gemini',
      akis: [
        ['goster', 'b45'],
        ['goster', 'neden-maskot'],
        ['soyle', [
          `Şimdi modülün en eğlenceli kısmına geldik: maskot.`,
          `Sosyal medyada karakterler çok güçlüdür. İnsanlar bir ürünü değil, bir karakteri takip eder, onu sever ve paylaşır. Duolingo'nun yeşil baykuşunu düşün; o baykuş, markanın sosyal medyadaki en büyük yıldızı.`,
          `Maskot akışta görür görmez markanı hatırlatır. En önemlisi de hikâye anlatır: Konuşur, şaşırır, dans eder. Böylece dizi gibi devam eden içerikler üretebilirsin.`,
          `Bir de şu var: Birçok küçük işletme sahibi kameraya çıkmak istemiyor. Maskot, yüzünü göstermeden markana bir yüz kazandırmanın en iyi yolu.`,
        ]],
        ['goster', 'baloncuk'],
        ['soyle', [
          `Bizim maskotumuzun adı Baloncuk. Sabun markası olduğumuz için bir sabun köpüğü olsun istedim.`,
          `İstekte adını, görünüşünü ve stilini tarif ettim. Dikkat et, küçük kolları ve elleri olsun dedim; çünkü ileride Baloncuk'u el sallatacağız, ürün tutturacağız, konuşturacağız. Bir de başının üstüne küçük bir lavanta dalı koydum; markamızla bağı kurulsun diye.`,
        ]],
        ['yap', { ekran: 'ChatGPT', adimlar: [
          `ChatGPT'de **Yeni sohbet** aç, maskot isteğini yapıştır, **Enter**.`,
          `Görsel gelince büyüt.`,
        ], istek: MASKOT_ISTEK }],
        ['dal', [
          { kosul: 'Karakter beğenildiyse:', soyle: `İşte Baloncuk! Yarı saydam, gökkuşağı yansımalı, sevimli gözleri ve başında lavanta dalı var. Tam istediğim gibi.` },
          { kosul: 'Bir ayrıntı beğenilmediyse:', soyle: `Baloncuk'u genel olarak beğendim ama şu ayrıntı olmadı. Önceki modülde öğrendiğimiz gibi tek bir düzeltme isteyeceğim ve "geri kalan her şey aynı kalsın" diyeceğim.` },
        ]],
        ['goster', 'tutarlilik'],
        ['soyle', [
          `Maskotlarda en büyük sorun tutarlılık. Baloncuk'u her yeni görselde ürettiğimizde biraz değişir: Gözleri farklı olur, renkleri kayar, oranları değişir. Takipçi bunu fark eder ve karakter güvenilirliğini kaybeder.`,
          `Çözüm, animasyon stüdyolarının da kullandığı bir yöntem: karakter sayfası. Karakterin önden, yandan, arkadan görünüşünü ve farklı yüz ifadelerini tek bir sayfada toplarız. Sonra her yeni görselde bu sayfayı referans olarak yükleriz.`,
        ]],
        ['goster', 'sayfa-istek'],
        ['yap', { ekran: 'ChatGPT, aynı sohbet', adimlar: [
          `Karakter sayfası isteğini yapıştır, **Enter**.`,
          `Sayfa gelince büyüt; önden, yandan, arkadan görünüşü ve ifadeleri tek tek göster.`,
          `Görseli indir ve masaüstüne **baloncuk-karakter-sayfasi.png** olarak kaydet.`,
        ], istek: KARAKTER_SAYFASI }],
        ['soyle', `Karakter sayfamız hazır. Bu sayfa Baloncuk'un kimlik kartı. Bundan sonra Baloncuk'lu her görselde ve videoda bu sayfayı kullanacağız. Şimdi Gemini'de deneyelim; Gemini, yüklenen bir karakteri koruyarak yeni sahneler üretmekte çok başarılı.`],
        ['goster', 'gemini-poz'],
        ['yap', { ekran: 'Gemini (gemini.google.com)', adimlar: [
          `Gemini'de **Yeni sohbet** aç.`,
          `**+** simgesine tıkla, **Dosya yükle**'yi seç, **baloncuk-karakter-sayfasi.png** dosyasını seç. [KONTROL ET]`,
          `İsteği yapıştır, **Enter**.`,
          `Sonucu karakter sayfasının yanında göster: gözler, renkler, lavanta dalı aynı mı?`,
        ], istek: GEMINI_POZ }],
        ['dal', [
          { kosul: 'Karakter korunduysa:', soyle: `Bak, Baloncuk yepyeni bir sahnede ama aynı Baloncuk: Aynı gözler, aynı yansımalar, başında aynı lavanta dalı. Üstelik sabunumuzun yanında el sallıyor. Bu görsel tek başına paylaşılabilir bir gönderi.` },
          { kosul: 'Karakter değiştiyse:', soyle: `Baloncuk biraz değişti; şu ayrıntıya bak. Böyle olduğunda aynı sohbette "Karakter sayfasındaki gibi olsun; gözleri ve renkleri sayfadakiyle aynı yap" diye düzeltme isteyebilirsin.` },
        ]],
        ['sonuc', `Baloncuk'un ilk görseli, karakter sayfası (baloncuk-karakter-sayfasi.png) ve Gemini'de sabunun yanında el sallayan Baloncuk.`],
      ],
    },
    {
      no: '4.6', baslik: 'Markanı yapay zekâya tanıtmak: Projeler', sure: 10, araclar: 'ChatGPT, Claude', ortak: 'Benzer',
      akis: [
        ['goster', 'b46'],
        ['goster', 'her-sefer'],
        ['soyle', [
          `Modül 3'te iyi bir istek yazmayı öğrendik. Ama dürüst olalım: Her seferinde ürünleri, hedef kitleyi, konuşma dilini baştan yazmak yorucu.`,
          `Bunun çözümü projeler. Markanı bir kez anlatırsın, proje hatırlar.`,
        ]],
        ['goster', 'proje-ne'],
        ['soyle', [
          `Proje, markana özel bir çalışma odası gibidir. Üç parçası var.`,
          `Talimat: Projedeki her sohbette geçerli olan kurallar. Örneğin yapay zekânın rolü, konuşma dili ve sınırları.`,
          `Dosyalar: Marka dosyası, ürün listesi, logo gibi bilgiler.`,
          `Sohbetler: Proje içinde açtığın her sohbet bu talimatı ve dosyaları bilir.`,
        ]],
        ['goster', 'marka-dosyasi'],
        ['soyle', [
          `Projenin kalbi marka dosyası. Tek sayfalık bir belge yeter. İçinde ürünlerin adı, gramajı ve fiyatı; markanın hikâyesi; hedef kitle; konuşma dili; renkler ve maskot; bir de sabit hashtag'lerin olsun.`,
          `Konuşma dilinde "asla kullanmadıklarımızı" da yaz. Örneğin biz kozmetik ürün sattığımız için "tedavi eder", "iyileştirir" gibi sağlık iddialarını asla kullanmıyoruz.`,
          `Modül 1'deki deneyi hatırla: Yapay zekâya markamızın kuruluş hikâyesini sorduğumuzda hikâye uydurmuştu. Şimdi gerçek hikâyeyi dosyaya yazıyoruz; artık uydurmasına gerek kalmayacak.`,
        ]],
        ['goster', 'proje-paket'],
        ['soyle', `İyi haber: Hem ChatGPT'de hem Claude'da projeler ücretsiz pakette de var. ChatGPT'nin ücretsiz paketinde bir projeye beş dosya ekleyebiliyorsun; bizim için fazlasıyla yeterli.`],
        ['yap', { ekran: 'ChatGPT', adimlar: [
          `ChatGPT'de sol menüde **Projeler**'in yanındaki **Yeni proje**'ye tıkla. [KONTROL ET]`,
          `Proje adını **Köpük Atölyesi** yaz, **Proje oluştur**'a tıkla.`,
          `Proje sayfasında **Dosya ekle**'ye tıkla; **marka-dosyasi.docx** ve **logo.png** dosyalarını seç. [KONTROL ET]`,
          `Sağ üstteki üç noktaya tıkla, **Talimatlar**'ı seç; proje talimatını yapıştır, **Kaydet**. [KONTROL ET]`,
          `Proje içinde yeni bir sohbet başlat; ilk deneme isteğini yaz, **Enter**.`,
          `Cevap gelince ikinci deneme isteğini yaz, **Enter**.`,
        ], istek: [
          { baslik: 'Marka dosyası (marka-dosyasi.docx içeriği)', metin: MARKA_DOSYASI },
          { baslik: 'Proje talimatı', metin: PROJE_TALIMAT },
          { baslik: 'Deneme 1', metin: `Lavanta sabunu için bir gönderi metni yaz.` },
          { baslik: 'Deneme 2', metin: `Markamızın kuruluş hikâyesini 3 cümleyle anlat.` },
        ] }],
        ['soyle', [
          `Bak, isteğim tek bir cümleydi: "Lavanta sabunu için bir gönderi metni yaz." Hedef kitleyi, dili, hashtag'leri hiç söylemedim. Ama metin samimi, "sen" diye hitap ediyor ve sonunda bizim sabit hashtag'lerimiz var. Çünkü proje bunları biliyor.`,
          `İkinci denemede kuruluş hikâyesini sordum. Bu sefer uydurmadı: 2022, ev mutfağı, kurucumuz Deniz ve aile tarifi. Hepsi marka dosyasından.`,
        ]],
        ['goster', 'beceri'],
        ['soyle', [
          `Şimdi Claude'a geçiyoruz. Claude'da da proje aynı şekilde kuruluyor. Ama Claude'un bir özelliği daha var: beceriler.`,
          `Farkı şöyle düşün: Proje markanı bilir. Beceri ise bir işi nasıl yapacağını bilir. Örneğin "gönderi metni yazma" bir beceri olabilir: Hep üç seçenek, ilk cümleler farklı, sonda gerçek bir soru, beş hashtag.`,
          `Beceriyi bir kez oluşturursun; sonra Claude, o işe ihtiyaç duyduğunda beceriyi kendiliğinden kullanır. Hangi sohbette olursan ol.`,
        ]],
        ['yap', { ekran: 'Claude (claude.ai)', adimlar: [
          `Claude'da sol menüden **Projeler**'e tıkla, **Yeni proje**'ye tıkla; adını **Köpük Atölyesi** yaz, **Proje oluştur**. [KONTROL ET]`,
          `Proje sayfasında sağdaki **Dosyalar** bölümündeki **+** simgesine tıkla, **marka-dosyasi.docx** dosyasını yükle. [KONTROL ET]`,
          `**Talimatlar** bölümüne tıkla; aynı proje talimatını yapıştır, **Kaydet**.`,
          `Sol menüden **Yeni sohbet** aç (proje dışında). Beceri isteğini yapıştır, **Enter**.`,
          `Claude soru sorarsa cevapla. Beceri hazırlanınca cevaptaki **Beceriyi kaydet** düğmesine tıkla. [KONTROL ET]`,
          `**Ayarlar → Yetenekler → Beceriler** bölümünü açıp yeni becerinin listede olduğunu göster. [KONTROL ET]`,
        ], istek: BECERI_ISTEK }],
        ['soyle', [
          `Claude becerimizi oluşturdu ve kaydettik. Artık Claude'a "defne sabunu için gönderi yaz" dediğimde bu tarifi kendiliğinden uygulayacak.`,
          `Projeler ve beceriler birlikte çalışır: Proje markayı, beceri işin tarifini bilir. Modül 11'de otomasyon kurarken ikisini de çok kullanacağız.`,
        ]],
        ['goster', 'uygulama'],
        ['soyle', `Şimdi sıra sende. Kendi markan için bir logo, üç renk, iki yazı tipi, bir marka kiti ve bir maskot oluştur. Sonra tek sayfalık marka dosyanı yaz ve ChatGPT'de ya da Claude'da bir proje kur.`],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. Logo sade olur, küçükken de okunur ve yazısı harf harf kontrol edilir. Üç renk ve iki yazı tipi yeter; Türkçe karakterleri mutlaka test et. Maskotun tutarlı kalması için karakter sayfası kullan. Markanı bir kez projeye anlat; tekrar eden işleri de beceriye dönüştür.`,
          `Bir sonraki modülde görsel üretmeye geçiyoruz: ürün fotoğraflarını profesyonelleştireceğiz ve aynı stilde seri görseller üreteceğiz.`,
        ]],
        ['sonuc', `ChatGPT'de dosyalı ve talimatlı Köpük Atölyesi projesi; tek cümlelik istekle markaya uygun gönderi ve doğru kuruluş hikâyesi. Claude'da proje ve kaydedilmiş "gönderi metni" becerisi.`],
        ['dikkat', [
          `Marka dosyasındaki kurucu adı (Deniz), tarih ve fiyatlar hayalidir. Videoda bunu bir kez söyle: "Köpük Atölyesi hayali bir marka; bilgileri örnek olsun diye yazdım."`,
          `Claude'da beceri kaydetme düğmesinin adı ve yeri değişebilir. Düğme çıkmazsa Claude'dan "Bu beceriyi bir dosya olarak hazırla" iste, dosyayı indir ve **Ayarlar → Yetenekler → Beceriler → Beceri yükle** ile yükle. [KONTROL ET]`,
        ]],
      ],
    },
  ],
  kaynaklar: [
    `Canva ücretsiz marka kiti (1 kit, en fazla 3 renk; Ocak 2026 değişikliği): [[Canva fiyatlandırma|https://www.canva.com/pricing/]], [[PricingSaaS değişiklik kaydı|https://pricingsaas.com/companies/canva/diffs/2026W04]].`,
    `ChatGPT projeleri ücretsiz pakette (proje başına 5 dosya): [[OpenAI Yardım: Projects in ChatGPT|https://help.openai.com/en/articles/10169521-projects-in-chatgpt]], [[Engadget|https://engadget.com/ai/openai-rolls-out-chatgpt-projects-to-free-users-215027802.html]].`,
    `Claude ücretsiz pakette dosya oluşturma, bağlayıcılar ve beceriler (Şubat 2026): [[MacRumors|https://www.macrumors.com/2026/02/11/anthropic-claude-more-free-features/]], [[Claude Yardım: Beceriler nedir?|https://support.claude.com/en/articles/12512176-what-are-skills]].`,
    `Claude projelerinin ücretsiz pakette sınırları kaynaklarda tutarsız; çekim günü Claude fiyat sayfasından kontrol et.`,
  ],
};
