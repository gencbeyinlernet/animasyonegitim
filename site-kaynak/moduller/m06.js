// Modül 6 — Sosyal Medya Tasarımı (55 dk)
const CANVA_CHATGPT = `Canva ile Köpük Atölyesi için bir Instagram gönderisi tasarla.
Ölçü: 1080×1350 (dikey).
Konu: Yeni lavanta sabunumuz.
Başlık: "Banyon küçük bir spa'ya dönüşsün"
Alt yazı: "El yapımı, doğal lavanta sabunu"
Stil: Sade ve ferah; lavanta moru ve krem tonları; büyük ve okunaklı başlık; ürün fotoğrafı için ortada geniş bir alan.
Marka kitimdeki renkleri kullan. 3 farklı seçenek göster.`;

const CANVA_CLAUDE = `Canva'da Köpük Atölyesi için bir Instagram gönderisi tasarla.
Ölçü: 1080×1350.
Başlık: "Sabunun ömrünü uzatmanın 3 yolu"
İçerik: 1) Suyun değmediği bir sabunluk kullan. 2) Kullandıktan sonra kurumaya bırak. 3) Yeni sabunu açmadan önce birkaç hafta havalandır.
Stil: Bilgi kartı gibi; numaralar büyük; adaçayı yeşili ve krem tonları; en altta küçük harflerle "kaydet, sonra lazım olur".`;

const HIKAYE = `Canva'da Köpük Atölyesi için bir Instagram hikâyesi tasarla.
Ölçü: 1080×1920.
Kampanya: İlk siparişe %20 indirim. Son gün: 31 Aralık.
Yazılar: Üstte "İLK SİPARİŞE", ortada çok büyük "%20", altında "31 Aralık'a kadar".
Stil: Lavanta moru zemin, krem renkli yazılar, neşeli ve sade.
Ekranın üstten ve alttan yaklaşık 250 pikselini boş bırak; alt kısma Instagram'da geri sayım çıkartması ekleyeceğim.`;

const CAROUSEL_METIN = `Köpük Atölyesi için 7 sayfalık bir Instagram kaydırmalı gönderisi (carousel) metni yaz. Konu: "Doğal sabunu 5 adımda tanı".
1. sayfa: Merak uyandıran kısa bir başlık; kaydırmaya davet etsin.
2-6. sayfalar: Her sayfada tek bir ipucu; en fazla 12 kelime.
7. sayfa: Kısa bir özet ve "Kaydet, alışverişte lazım olur" cümlesi.
Her sayfanın metnini ayrı ayrı yaz. Sonra bu metinlerle Canva'da 1080×1350 ölçüsünde, sayfaları aynı tasarımda olan bir kaydırmalı gönderi oluştur.`;

const ARTIFACT_SABLON = `Köpük Atölyesi için tarayıcıda çalışan bir Instagram gönderi şablonu hazırla.
- Ölçü 1080×1350; ekranda küçültülmüş önizleme görünsün.
- Başlık ve alt yazıyı ben yazayım; yazdıkça tasarım değişsin.
- Bilgisayarımdan bir ürün fotoğrafı yükleyebileyim.
- Zemin rengini şu üç renk arasından seçebileyim: lavanta moru #7B5EA7, adaçayı yeşili #8DA88B, krem #F4EEE4.
- Sol altta küçük "Köpük Atölyesi" yazısı olsun.
- "PNG olarak indir" düğmesi tam 1080×1350 ölçüsünde görsel indirsin.
Türkçe karakterler (ç, ğ, ı, İ, ö, ş, ü) doğru görünsün.`;

const DESIGN_ISTEK = `Köpük Atölyesi için Instagram gönderi tasarımları hazırla. Marka bilgileri ve logo ekte.
Ölçü: 1080×1350.
3 farklı tasarım yönü göster: 1) minimalist ve ferah, 2) sıcak ve el yapımı hissi veren, 3) cesur ve renkli.
Her birinde başlık: "Defne sabunu geri döndü"`;

const HAFTALIK = `Bu proje dosyalarındaki marka bilgilerine göre bu hafta için bir Instagram içerik seti hazırla: 3 gönderi, 3 hikâye ve 1 kaydırmalı gönderi.
Önce bir tablo ver: gün, içerik türü, konu, görseldeki başlık, gönderi metni.
Konular birbirinden farklı olsun: biri ürün tanıtımı, biri faydalı bilgi, biri Baloncuk'lu eğlenceli bir içerik.
Tabloyu onaylarsam tasarımları Canva'da oluşturacaksın.`;

module.exports = {
  kod: 'm06',
  baslik: 'Sosyal Medya Tasarımı',
  ozet: `Gönderi, hikâye, kampanya afişi ve kaydırmalı gönderiler, tasarım programı bilgisi gerekmeden ChatGPT ve Claude'a Canva üzerinden ürettirilir; Claude ile değiştirilebilir şablon ve Claude Design ile marka uyumlu tasarım seçenekleri hazırlanır.`,
  araclar: 'ChatGPT, Claude, Canva, Claude Design',
  hazirlik: [
    `ChatGPT'de Canva uygulaması bağlı olsun: **Ayarlar → Uygulamalar ve bağlayıcılar → Canva**. Claude'da Canva bağlayıcısı Modül 2.5'te bağlanmıştı; hâlâ bağlı mı kontrol et. [KONTROL ET]`,
    `Canva marka kitin (Modül 4) hazır olsun. Canva, Şubat 2026'dan beri marka kitini ChatGPT ve Claude'daki tasarımlarda kullanabiliyor.`,
    `Masaüstünde **urun-stüdyo.png** (Modül 5'te Gemini ile üretilmiş stüdyo fotoğrafı) ve **baloncuk.png** (Modül 4) olsun.`,
    `6.6'daki **Claude Design** ücretli Claude paketlerinde (Pro ve üstü) var ve deneme aşamasında. Çekim günü **claude.ai/design** adresinden erişimini kontrol et. [KONTROL ET]`,
    `6.7 için Claude'daki **Köpük Atölyesi** projesi (Modül 4.6) hazır olsun.`,
    `Instagram telefon uygulamasını açık tut; 6.4'te hikâyeye geri sayım çıkartması eklemeyi telefondan göstereceksin (ekran kaydıyla).`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 6', baslik: 'Sosyal Medya Tasarımı', alt: 'Gönderi, hikâye, kampanya afişi ve kaydırmalı gönderi', bilgi: '7 ders · 55 dakika' },
    // 6.1
    { id: 'b61', tur: 'bolum', no: '6.1', baslik: 'Çok beğeni alan görselin kuralları', sure: 7 },
    { id: 'saniye', tur: 'canli', sahne: 'akis', zemin: 'koyu', ust: 'Akışta', metin: 'Görselin __bir saniyesi__ var.', alt: 'Ya durdurur ya da kaydırılır.' },
    { id: 'durdur-kural', tur: 'kartlar', ust: 'Durdurmak için', baslik: 'Kaydırmayı durduran görselin dört kuralı', sutun: 4, kartlar: [
      { ikon: 'target', baslik: 'Tek ana fikir', metin: 'Bir görsel, bir mesaj' },
      { ikon: 'palette', baslik: 'Güçlü zıtlık', metin: 'Açık zeminde koyu yazı ya da tersi' },
      { ikon: 'type', baslik: 'Az ve büyük yazı', metin: 'Telefonda kolayca okunur' },
      { ikon: 'circle-help', baslik: 'Merak', metin: 'Başlık soru sordurur' },
    ] },
    { id: 'sinyaller', tur: 'kartlar', ust: 'Instagram neye bakıyor?', baslik: 'Beğeni yetmez: kaydetme ve gönderme', sutun: 3, kartlar: [
      { ikon: 'heart', baslik: 'Beğeni', metin: 'Takipçilerinin içeriği sevdiğini gösterir' },
      { ikon: 'bookmark', baslik: 'Kaydetme', metin: 'Faydalı bilgi kaydedilir: ipuçları, listeler' },
      { ikon: 'send', baslik: 'Gönderme', metin: 'Yeni kişilere ulaşmada en önemli sinyal', vurgu: true },
    ], not: 'Instagram\'ın başı Adam Mosseri: Yeni kişilere ulaşmada en önemli sinyal, gönderinin kaç kişiye gönderildiği.' },
    { id: 'sebep', tur: 'karsilastir', ust: 'İçeriğe bir sebep koy', baslik: 'Neden kaydetsin, neden göndersin?', orta: '+', sagVurgu: false,
      sol: { ikon: 'bookmark', baslik: 'Kaydetme sebebi', maddeler: ['"Sabunun ömrünü uzatmanın 3 yolu"', '"Doğal sabunu 5 adımda tanı"', 'Liste, ipucu, rehber'] },
      sag: { ikon: 'send', baslik: 'Gönderme sebebi', maddeler: ['Komik ve tanıdık bir an', '"Bu tam sen" dedirten içerik', 'Şaşırtıcı bir görüntü'] } },
    { id: 'iyi-kotu', tur: 'karsilastir', ust: 'Karşılaştır', baslik: 'Kaydırılan görsel, durduran görsel', orta: 'vs',
      sol: { ikon: 'frown', baslik: 'Kaydırılır', isaret: 'x', maddeler: ['Beş farklı bilgi', 'Küçük, kalabalık yazılar', 'Soluk renkler', 'Başlık: "Yeni ürünümüz"'] },
      sag: { ikon: 'smile', baslik: 'Durdurur', maddeler: ['Tek mesaj', 'Az ve büyük yazı', 'Güçlü zıtlık', 'Başlık: "Banyon küçük bir spa\'ya dönüşsün"'] } },
    // 6.2
    { id: 'b62', tur: 'bolum', no: '6.2', baslik: 'Doğru ölçüler', sure: 5 },
    { id: 'olculer', tur: 'canli', sahne: 'oranlar', ust: 'Ölçüler', baslik: 'Genişlik hep 1080, yükseklik değişir', ogeler: [
      { oran: '4:5', w: 1080, h: 1350, ad: 'Gönderi (önerilen)', vurgu: true },
      { oran: '3:4', w: 1080, h: 1440, ad: 'Gönderi (profil ızgarasına tam oturur)' },
      { oran: '1:1', w: 1080, h: 1080, ad: 'Kare gönderi' },
      { oran: '9:16', w: 1080, h: 1920, ad: 'Hikâye, Reels, TikTok, Shorts' },
    ] },
    { id: 'izgara', tur: 'canli', sahne: 'izgara', ust: 'Profilde nasıl görünür?', baslik: 'Profil ızgarası 3:4 gösterir', ogeler: [
      { oran: '4:5 gönderi', w: 1080, h: 1350, ad: 'Kenarlardan çok az kırpılır' },
      { oran: '1:1 gönderi', w: 1080, h: 1080, ad: 'Kenarlardan daha çok kırpılır' },
    ] },
    { id: 'guvenli', tur: 'canli', sahne: 'guvenli', ust: 'Hikâye ve Reels', baslik: 'Güvenli alanı boş bırak', etiketler: [
      { ikon: 'panels-top-left', baslik: 'Üst ≈250 piksel', metin: 'Profil adı ve süre çubuğu çıkar' },
      { ikon: 'message-circle', baslik: 'Alt ≈250 piksel', metin: 'Mesaj kutusu, açıklama ve düğmeler çıkar' },
      { ikon: 'target', baslik: 'Orta: güvenli alan', metin: 'Yazı ve ürün burada' },
    ] },
    // 6.3
    { id: 'b63', tur: 'bolum', no: '6.3', baslik: 'ChatGPT ve Claude ile Canva\'da gönderi tasarlatmak', sure: 10, araclar: 'ChatGPT, Claude, Canva' },
    { id: 'canva-akis', tur: 'akis', ust: 'Nasıl çalışır?', baslik: 'Tarif et, Canva\'da açılsın', adimlar: [
      { ikon: 'message-circle', baslik: 'Tasarımı tarif et', metin: 'ChatGPT ya da Claude\'a' },
      { ikon: 'layout-template', baslik: 'Seçenekler gelir', metin: 'Canva tasarım olarak' },
      { ikon: 'pencil-line', baslik: 'Düzeltme iste', metin: 'Sohbetten ya da Canva\'da' },
      { ikon: 'download', baslik: 'İndir', metin: 'PNG ya da JPG' },
    ], not: 'Canva bağlantısı ücretsiz Canva hesabıyla da çalışır. Tasarımlar Canva hesabına kaydedilir.' },
    { id: 'canva-istek', tur: 'istek', ust: 'ChatGPT\'de Canva isteği', arac: 'ChatGPT', kucuk: true, metin: CANVA_CHATGPT },
    { id: 'canva-claude', tur: 'istek', ust: 'Claude\'da Canva isteği: kaydedilecek bir gönderi', arac: 'Claude', kucuk: true, metin: CANVA_CLAUDE },
    // 6.4
    { id: 'b64', tur: 'bolum', no: '6.4', baslik: 'Hikâye ve kampanya afişi', sure: 7, araclar: 'Claude, Canva, Instagram' },
    { id: 'hikaye-fark', tur: 'kartlar', ust: 'Hikâye neden farklı?', baslik: 'Hikâye takipçinle konuşma yeri', sutun: 3, kartlar: [
      { ikon: 'clock', baslik: '24 saat', metin: 'Kısa süreli, samimi içerik' },
      { ikon: 'users', baslik: 'Takipçiye görünür', metin: 'Sadık müşterini yakalar' },
      { ikon: 'list-checks', baslik: 'Çıkartmalar', metin: 'Anket, soru, geri sayım, bağlantı', vurgu: true },
    ], not: 'Çıkartmaları tasarımda değil, Instagram\'da eklersin. Tasarımda onlara yer bırak.' },
    { id: 'kampanya', tur: 'madde', ust: 'Kampanya afişinin kuralları', baslik: 'Bir bakışta anlaşılmalı', maddeler: [
      { ikon: 'percent', metin: '**Rakam en büyük yazı** olsun: %20' },
      { ikon: 'calendar', metin: '**Son tarih** yaz; acele duygusu yaratır.' },
      { ikon: 'target', metin: '**Tek çağrı:** "Profildeki bağlantıdan sipariş ver"' },
      { ikon: 'palette', metin: 'Marka renklerinden çıkma; kampanya da markanın parçası.' },
    ] },
    { id: 'hikaye-istek', tur: 'istek', ust: 'Kampanya hikâyesi isteği', arac: 'Claude', kucuk: true, metin: HIKAYE },
    // 6.5
    { id: 'b65', tur: 'bolum', no: '6.5', baslik: 'Kaydırmalı gönderi (carousel)', sure: 8, araclar: 'Claude, Canva' },
    { id: 'carousel-neden', tur: 'kartlar', ust: 'Neden kaydırmalı gönderi?', baslik: 'Kaydırdıkça bağlanır', sutun: 3, kartlar: [
      { ikon: 'timer', baslik: 'Uzun inceleme', metin: 'Her kaydırma gönderide geçen süreyi artırır' },
      { ikon: 'bookmark', baslik: 'Çok kaydedilir', metin: 'Rehber ve listeler için ideal' },
      { ikon: 'images', baslik: '20 sayfaya kadar', metin: 'Bizim için 5-7 sayfa yeterli' },
    ] },
    { id: 'carousel-kurgu', tur: 'akis', ust: 'Kurgu', baslik: '7 sayfalık kaydırmalı gönderi', adimlar: [
      { ikon: 'hand', baslik: '1. sayfa: Kanca', metin: 'Merak uyandıran başlık' },
      { ikon: 'list-ordered', baslik: '2-6: İçerik', metin: 'Her sayfada tek fikir' },
      { ikon: 'bookmark', baslik: '7. sayfa: Kapanış', metin: 'Özet ve "kaydet"' },
    ], not: 'Bütün sayfalar aynı ölçüde ve aynı tasarımda olmalı.' },
    { id: 'carousel-istek', tur: 'istek', ust: 'Metin ve tasarım tek istekte', arac: 'Claude', kucuk: true, metin: CAROUSEL_METIN },
    // 6.6
    { id: 'b66', tur: 'bolum', no: '6.6', baslik: 'Claude ile şablon ve tasarım (Artifacts ve Claude Design)', sure: 10, araclar: 'Claude, Claude Design' },
    { id: 'artifact-ne', tur: 'karsilastir', ust: 'Claude\'un iki tasarım yolu', baslik: 'Artifacts ve Claude Design', orta: '+', sagVurgu: true,
      sol: { ikon: 'app-window', baslik: 'Artifacts', alt: 'Sohbetin yanında açılan küçük uygulama', maddeler: ['Kendi şablonunu yaptırırsın', 'Yazıyı ve fotoğrafı sen değiştirirsin', 'Ücretsiz pakette de var'] },
      sag: { ikon: 'palette', baslik: 'Claude Design', alt: 'Claude\'un tasarım stüdyosu', maddeler: ['Markanı tanır', 'Aynı anda birkaç tasarım yönü önerir', 'Ücretli paketlerde, deneme aşamasında'] } },
    { id: 'artifact-istek', tur: 'istek', ust: 'Kendi gönderi şablonun', arac: 'Claude', kucuk: true, metin: ARTIFACT_SABLON },
    { id: 'design-istek', tur: 'istek', ust: 'Claude Design: üç tasarım yönü', arac: 'Claude Design', kucuk: true, metin: DESIGN_ISTEK },
    // 6.7
    { id: 'b67', tur: 'bolum', no: '6.7', baslik: 'Uygulama: 1 haftalık gönderi seti', sure: 8, araclar: 'Claude, Canva' },
    { id: 'hafta', tur: 'kartlar', ust: 'Bir hafta', baslik: '3 gönderi, 3 hikâye, 1 kaydırmalı gönderi', sutun: 3, kartlar: [
      { ikon: 'shopping-bag', baslik: 'Ürün', metin: 'Durdurur: ürünü güzel gösterir' },
      { ikon: 'bookmark', baslik: 'Faydalı bilgi', metin: 'Kaydettirir: ipucu, rehber' },
      { ikon: 'smile', baslik: 'Eğlence', metin: 'Gönderttirir: Baloncuk\'lu komik an' },
    ], not: 'Üç farklı amaç: durdurmak, kaydettirmek, göndertmek.' },
    { id: 'hafta-istek', tur: 'istek', ust: 'Claude projesinde haftalık set', arac: 'Claude · Köpük Atölyesi projesi', kucuk: true, metin: HAFTALIK },
    { id: 'uygulama', tur: 'akis', ust: 'Uygulama', baslik: 'Kendi markan için bir haftalık set', adimlar: [
      { ikon: 'table-2', baslik: 'Plan', metin: 'Tabloyu yaptır, onayla' },
      { ikon: 'layout-template', baslik: 'Tasarım', metin: 'Canva\'da ürettir' },
      { ikon: 'pencil-line', baslik: 'Kontrol', metin: 'Yazı, renk, ölçü' },
      { ikon: 'download', baslik: 'İndir', metin: 'Paylaşıma hazır' },
    ] },
    { id: 'ozet', tur: 'madde', ust: 'Modül 6 özeti', baslik: 'Neler öğrendik?', maddeler: [
      { ikon: 'hand', metin: 'Tek fikir, güçlü zıtlık, az ve büyük yazı, merak; içeriğe **kaydetme ve gönderme sebebi** koy.' },
      { ikon: 'ratio', metin: 'Gönderi **1080×1350**, hikâye ve Reels **1080×1920**; önemli şeyleri ortada tut.' },
      { ikon: 'layout-template', metin: 'Tasarımı ChatGPT ya da Claude\'a tarif et, **Canva**\'da hazır al.' },
      { ikon: 'app-window', metin: 'Claude ile kendi **şablonunu** yap; Claude Design ile tasarım yönleri iste.' },
    ] },
  ],
  dersler: [
    {
      no: '6.1', baslik: 'Çok beğeni alan görselin kuralları', sure: 7, araclar: 'Sunum',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `Altıncı modüle hoş geldin. Elimizde logo, renkler, maskot ve görseller var. Şimdi bunları paylaşıma hazır sosyal medya tasarımlarına dönüştüreceğiz.`,
          `Ama önce bir soru: Bir görseli beğenilen ve paylaşılan bir görsel yapan ne?`,
        ]],
        ['goster', 'b61'],
        ['goster', 'saniye'],
        ['soyle', [
          `İnsanlar Instagram'da akışı çok hızlı kaydırıyor; tıpkı ekrandaki gibi. Gönderiler gelip geçiyor, çoğu fark edilmiyor bile.`,
          `[>] Ama bazı gönderiler parmağı durdurur. İşte böyle. Senin görselinin bir saniyesi var: O bir saniyede ya durdurur ya da kaydırılır.`,
          `Durdurmazsa ne kadar güzel olduğunun bir önemi kalmaz; çünkü kimse görmez.`,
        ]],
        ['goster', 'durdur-kural'],
        ['soyle', [
          `Kaydırmayı durduran görselin dört kuralı var.`,
          `Bir: Tek ana fikir. Bir görselde tek bir mesaj ver. Yeni ürünü, indirimi, kargo bilgisini ve adresi aynı görsele koyarsan hiçbiri okunmaz.`,
          `İki: Güçlü zıtlık. Açık zeminde koyu yazı ya da koyu zeminde açık yazı. Görsel akışta öne çıkmalı.`,
          `Üç: Az ve büyük yazı. Görselin telefonda, küçük bir ekranda görüleceğini unutma. Yazı uzaktan okunacak kadar büyük olsun.`,
          `Dört: Merak. Başlık bir soru sordursun. "Yeni ürünümüz" merak uyandırmaz; "Banyon küçük bir spa'ya dönüşsün" uyandırır.`,
        ]],
        ['goster', 'sinyaller'],
        ['soyle', [
          `Durdurduktan sonra ne olacak? Instagram bir gönderinin ne kadar sevildiğini anlamak için birkaç şeye bakıyor.`,
          `Beğeni bunlardan biri; ama tek başına yetmez. Kaydetme de çok önemli: Bir gönderiyi kaydeden kişi ona tekrar dönmek istiyor demektir.`,
          `Bir de gönderme var: Gönderiyi mesajla bir arkadaşına göndermek. Instagram'ın başı Adam Mosseri, gönderinin seni takip etmeyen yeni kişilere ulaşmasında en önemli sinyalin bu olduğunu söylüyor.`,
        ]],
        ['goster', 'sebep'],
        ['soyle', [
          `O zaman tasarlarken kendimize şunu soracağız: İnsanlar bunu neden kaydetsin, neden arkadaşına göndersin?`,
          `Kaydetme sebebi faydalı bilgidir. "Sabunun ömrünü uzatmanın 3 yolu" gibi ipuçları, listeler, rehberler kaydedilir.`,
          `Gönderme sebebi ise duygudur. Komik ve tanıdık bir an, "Bu tam sen" dedirten bir içerik ya da şaşırtıcı bir görüntü. Modül 5'teki minyatür dünya görseli buna iyi bir örnek.`,
        ]],
        ['goster', 'iyi-kotu'],
        ['soyle', [
          `Şimdi iki tasarımı karşılaştıralım. Soldaki görselde beş farklı bilgi var, yazılar küçük ve kalabalık, renkler soluk, başlık da "Yeni ürünümüz". Bu görsel kaydırılır.`,
          `Sağdaki görselde tek bir mesaj var, yazı az ve büyük, zıtlık güçlü, başlık merak uyandırıyor. Bu görsel durdurur.`,
          `Bu modülde ürettireceğimiz her tasarımı bu kurallarla kontrol edeceğiz.`,
        ]],
      ],
    },
    {
      no: '6.2', baslik: 'Doğru ölçüler', sure: 5, araclar: 'Sunum',
      akis: [
        ['goster', 'b62'],
        ['goster', 'olculer'],
        ['soyle', [
          `Tasarıma başlamadan önce ölçüleri doğru bilmemiz gerekiyor. Yanlış ölçüde bir görsel kırpılır ya da kenarlarında boşluk kalır.`,
          `[>] Instagram gönderisi için önerilen ölçü 1080'e 1350 piksel; yani 4'e 5 oranında, dikey bir görsel. Akışta en çok yer kaplayan ölçü bu olduğu için en çok bunu kullanacağız.`,
          `[>] Bir de 1080'e 1440, yani 3'e 4 oranı var. Bu ölçü profil ızgarasına tam oturur.`,
          `[>>] Kare gönderi 1080'e 1080. Hikâye, Reels, TikTok ve YouTube Shorts için ise 1080'e 1920; yani telefon ekranını tamamen dolduran dikey ölçü.`,
          `Dikkat edersen hepsinin genişliği aynı: 1080 piksel. Değişen sadece yükseklik.`,
        ]],
        ['goster', 'izgara'],
        ['soyle', [
          `[>] Profil ızgarası konusunda bir ayrıntı var. Instagram, profil sayfasında gönderileri 3'e 4 oranında, dikey dikdörtgenler olarak gösteriyor.`,
          `[>] 4'e 5 bir gönderi profilde sağdan ve soldan çok az kırpılır. Yazıyı ve ürünü kenara dayamazsan sorun olmaz.`,
          `[>] Kare gönderide kırpma daha fazladır. Bu yüzden önemli yazıyı ve ürünü her zaman ortada tut.`,
          `Kaydırmalı gönderilerde de profilde sadece ilk sayfa görünür.`,
        ]],
        ['goster', 'guvenli'],
        ['soyle', [
          `Hikâye ve Reels'te başka bir tuzak var: ekran üzerindeki öğeler.`,
          `[>] Üstte profil adın ve süre çubuğu çıkar.`,
          `[>] Altta mesaj kutusu, açıklama ve düğmeler çıkar. Bu alanlara yazı koyarsan üstü kapanır.`,
          `[>] Basit kural: Üstten ve alttan yaklaşık 250 piksellik alana önemli bir şey koyma. Yazıyı ve ürünü ortada tut. Tasarım isterken bunu yapay zekâya da söyleyeceğiz.`,
        ]],
        ['dikkat', `Instagram ölçüleri sık değişir. Çekim günü Instagram Yardım Merkezi'nden gönderi oranlarını kontrol et; özellikle 3:4 ızgara ve kenar kırpma bilgisini. [KONTROL ET]`],
      ],
    },
    {
      no: '6.3', baslik: 'ChatGPT ve Claude ile Canva\'da gönderi tasarlatmak', sure: 10, araclar: 'ChatGPT, Claude, Canva',
      akis: [
        ['goster', 'b63'],
        ['goster', 'canva-akis'],
        ['soyle', [
          `Şimdi eğitimin en pratik yöntemlerinden birine geldik: Tasarımı tarif etmek ve Canva'da hazır hâlde almak.`,
          `Modül 2'de Canva'yı ChatGPT'ye ve Claude'a bağlamıştık. Artık tasarımı yazıyla tarif ediyoruz; ChatGPT ya da Claude, Canva'da düzenlenebilir bir tasarım oluşturuyor. Beğenmediğimiz yeri sohbetten ya da Canva'da düzeltiyor ve indiriyoruz.`,
          `Bu bağlantı ücretsiz Canva hesabıyla da çalışıyor. Ayrıca Canva artık marka kitini de bu tasarımlarda kullanabiliyor; yani renklerimiz kendiliğinden geliyor.`,
        ]],
        ['goster', 'canva-istek'],
        ['soyle', `İsteğe dikkat et: Başta "Canva ile" diyorum ki ChatGPT, Canva uygulamasını kullanması gerektiğini anlasın. Sonra ölçüyü, başlığı, alt yazıyı ve stili yazıyorum. Üç seçenek istiyorum.`],
        ['yap', { ekran: 'ChatGPT', adimlar: [
          `ChatGPT'de **Yeni sohbet** aç, isteği yapıştır, **Enter**.`,
          `ChatGPT Canva'yı kullanmak için izin isterse **İzin ver**'e tıkla. [KONTROL ET]`,
          `Gelen seçenekleri göster; birini seç ve **Canva'da aç**'a tıkla. [KONTROL ET]`,
          `Canva'da ortadaki boş alana **urun-stüdyo.png** dosyasını sürükle; fotoğrafı yerine oturt.`,
          `Sağ üstte **Paylaş → İndir**'e tıkla, dosya türü **PNG**, **İndir**. [KONTROL ET]`,
        ], istek: CANVA_CHATGPT }],
        ['soyle', [
          `Bak, birkaç saniyede üç farklı tasarım geldi ve hepsinde marka renklerimiz var. Birini seçip Canva'da açtım.`,
          `Ürün fotoğrafımızı yerine bıraktım. Tasarım program bilgisi gerekmedi. Şimdi indirip paylaşabilirim.`,
        ]],
        ['goster', 'canva-claude'],
        ['soyle', [
          `Aynı şeyi Claude ile yapalım. Bu sefer kaydedilecek bir gönderi tasarlayacağım: "Sabunun ömrünü uzatmanın 3 yolu". Az önce konuştuğumuz kaydetme sebebi.`,
          `Altına da küçük bir "kaydet, sonra lazım olur" notu koyuyorum. Bu bir dilenme değil, içeriğin işine yarayacağını hatırlatan bir not.`,
        ]],
        ['yap', { ekran: 'Claude (claude.ai)', adimlar: [
          `Claude'da **Yeni sohbet** aç, isteği yapıştır, **Enter**.`,
          `Claude Canva aracını kullanmak için izin isterse **İzin ver**'e tıkla.`,
          `Tasarım bağlantısı gelince tıkla, Canva'da aç.`,
          `Sohbete dön ve düzeltme isteğini yaz, **Enter**.`,
        ], istek: [
          { baslik: 'İstek', metin: CANVA_CLAUDE },
          { baslik: 'Düzeltme', metin: `Numaraları daha da büyüt. Geri kalan her şey aynı kalsın.` },
        ] }],
        ['dal', [
          { kosul: 'Düzeltme Claude üzerinden yapıldıysa:', soyle: `Claude düzeltmeyi yaptı ve tasarımı güncelledi. Numaralar artık çok daha belirgin.` },
          { kosul: 'Claude düzeltmeyi yapamadıysa:', soyle: `Bu düzeltmeyi Canva'da kendim yapmak daha hızlı: Numaraya tıklıyorum ve yazı boyutunu büyütüyorum. Küçük düzeltmeler için Canva'yı kullanmak çoğu zaman daha pratik.` },
        ]],
        ['sonuc', `ChatGPT'de Canva ile üretilmiş, ürün fotoğrafı eklenmiş ve indirilmiş bir gönderi; Claude'da Canva ile üretilmiş "Sabunun ömrünü uzatmanın 3 yolu" bilgi kartı.`],
        ['dikkat', [
          `ChatGPT'de Canva uygulaması AB ülkelerinde kullanılamıyor; Türkiye'de çalışıyor olmalı. Çekim öncesi dene. [KONTROL ET]`,
          `Canva'ya göre sadece ChatGPT'de seçtiğin tasarımlar Canva hesabına kaydediliyor. Tasarımı Canva'da bulamazsan ChatGPT'deki önizlemeden aç.`,
        ]],
      ],
    },
    {
      no: '6.4', baslik: 'Hikâye ve kampanya afişi', sure: 7, araclar: 'Claude, Canva, Instagram',
      akis: [
        ['goster', 'b64'],
        ['goster', 'hikaye-fark'],
        ['soyle', [
          `Hikâye, gönderiden farklı bir yer. Yirmi dört saat sonra kaybolur, daha samimidir ve çoğunlukla seni zaten takip eden kişiler görür. Yani sadık müşterinle konuştuğun yer.`,
          `Hikâyenin en güçlü yanı çıkartmalar: anket, soru kutusu, geri sayım, bağlantı. Takipçin bunlara dokunarak seninle konuşur.`,
          `Önemli bir nokta: Çıkartmaları tasarımda yapmıyorsun; Instagram'da hikâyeyi paylaşırken ekliyorsun. Tasarımda onlara yer bırakman yeterli.`,
        ]],
        ['goster', 'kampanya'],
        ['soyle', [
          `Bugün bir kampanya hikâyesi tasarlayacağız. Kampanya afişinin kuralları basit: Bir bakışta anlaşılmalı.`,
          `Rakam en büyük yazı olsun. Son tarih yaz; son tarih acele duygusu yaratır. Tek bir çağrı olsun: "Profildeki bağlantıdan sipariş ver" gibi. Ve marka renklerinden çıkma; kampanya da markanın bir parçası.`,
        ]],
        ['goster', 'hikaye-istek'],
        ['soyle', `İstekte üst ve alt kısımda 250 piksel boşluk istediğime dikkat et. Alt kısma Instagram'da geri sayım çıkartması koyacağım.`],
        ['yap', { ekran: 'Claude, sonra Canva', adimlar: [
          `Claude'da **Yeni sohbet** aç, isteği yapıştır, **Enter**.`,
          `Tasarımı Canva'da aç.`,
          `Sol menüden **Yüklenenler**'e tıkla, **baloncuk.png** dosyasını yükle ve tasarımın sağ alt köşesine, "%20" yazısının yanına yerleştir.`,
          `**Paylaş → İndir → PNG** ile indir ve telefonuna gönder.`,
          `Telefonda Instagram'da hikâye oluştur, görseli seç; üstteki çıkartma simgesine dokun, **Geri sayım**'ı seç, adını "İndirim bitiyor" yaz, tarihi 31 Aralık yap ve alt boşluğa yerleştir. [KONTROL ET]`,
        ], istek: HIKAYE }],
        ['soyle', [
          `İşte kampanya hikâyemiz. Rakam büyük, son tarih belli, renkler markamızın renkleri. Baloncuk'u da köşeye koydum; takipçilerimiz onu artık tanıyor.`,
          `Telefonda geri sayım çıkartmasını ekledim. Takipçi bu çıkartmaya dokunursa, indirim bitmeden Instagram ona hatırlatma gönderir.`,
        ]],
        ['sonuc', `Baloncuk'lu, %20 indirimli kampanya hikâyesi ve Instagram'da üzerine eklenmiş geri sayım çıkartması.`],
        ['dikkat', `Hikâyeyi gerçekten paylaşma; çıkartmayı ekledikten sonra paylaşmadan çık ya da eğitim için açtığın deneme hesabını kullan.`],
      ],
    },
    {
      no: '6.5', baslik: 'Kaydırmalı gönderi (carousel)', sure: 8, araclar: 'Claude, Canva',
      akis: [
        ['goster', 'b65'],
        ['goster', 'carousel-neden'],
        ['soyle', [
          `Kaydırmalı gönderi, İngilizcesiyle "carousel", birden fazla sayfadan oluşan gönderidir. Takipçi sağa kaydırdıkça yeni sayfalar görür.`,
          `Neden güçlü? Çünkü her kaydırma gönderide geçen süreyi uzatır. Rehber ve listeler için ideal olduğu için çok kaydedilir. Instagram 20 sayfaya kadar izin veriyor ama bizim için beş ile yedi sayfa yeterli.`,
        ]],
        ['goster', 'carousel-kurgu'],
        ['soyle', [
          `İyi bir kaydırmalı gönderinin kurgusu üç bölümden oluşur.`,
          `Birinci sayfa kancadır. Tek işi merak uyandırıp kaydırmaya davet etmek. "Doğal sabunu 5 adımda tanı" gibi.`,
          `İkinci ile altıncı sayfa arası içeriktir. Her sayfada tek bir fikir olsun ve yazı kısa olsun.`,
          `Son sayfa kapanıştır: kısa bir özet ve kaydetme hatırlatması.`,
          `Bir kural daha: Bütün sayfalar aynı ölçüde ve aynı tasarımda olmalı. Yoksa kaydırırken dağınık görünür.`,
        ]],
        ['goster', 'carousel-istek'],
        ['soyle', `Bu sefer hem metni hem tasarımı tek istekte istiyorum. Claude önce yedi sayfanın metnini yazacak, sonra bu metinlerle Canva'da tasarımı oluşturacak.`],
        ['yap', { ekran: 'Claude, sonra Canva', adimlar: [
          `Claude'da **Yeni sohbet** aç, isteği yapıştır, **Enter**.`,
          `Önce sayfa metinlerini göster ve yüksek sesle oku.`,
          `Tasarım bağlantısı gelince Canva'da aç; sayfaları alttaki sayfa şeridinden tek tek göster.`,
          `**Paylaş → İndir**; dosya türü **PNG**, **Tüm sayfalar** seçili olsun, **İndir**. [KONTROL ET]`,
        ], istek: CAROUSEL_METIN }],
        ['dal', [
          { kosul: 'Canva yedi sayfalık tasarımı oluşturduysa:', soyle: `Yedi sayfa, aynı tasarımda. İlk sayfa merak uyandırıyor, ortadaki sayfalarda tek bir ipucu var, son sayfa kaydetmeye davet ediyor. İndirdiğimde her sayfa ayrı bir görsel olarak inecek; Instagram'da hepsini sırayla seçeceğim.` },
          { kosul: 'Canva tek sayfa oluşturduysa:', soyle: `Canva tek sayfa oluşturdu. Sorun değil: Bu sayfayı sağ üstten altı kez çoğaltıyorum ve Claude'un yazdığı metinleri sırayla her sayfaya yapıştırıyorum. Tasarım aynı kaldığı için seri yine düzenli görünecek.` },
        ]],
        ['sonuc', `"Doğal sabunu 5 adımda tanı" konulu, 7 sayfalık, aynı tasarımda kaydırmalı gönderi ve indirilmiş sayfa görselleri.`],
        ['dikkat', `Claude'daki Canva aracının çok sayfalı tasarım oluşturup oluşturmadığını çekim öncesi dene; dal'daki iki durumdan hangisinin yaşandığını videoda doğal anlat. [KONTROL ET]`],
      ],
    },
    {
      no: '6.6', baslik: 'Claude ile şablon ve tasarım (Artifacts ve Claude Design)', sure: 10, araclar: 'Claude, Claude Design', ortak: 'Benzer',
      akis: [
        ['goster', 'b66'],
        ['goster', 'artifact-ne'],
        ['soyle', [
          `Şimdiye kadar tasarımlarımızı Canva'ya yaptırdık. Claude'un bir de kendi tasarım yolları var. İki tanesine bakacağız.`,
          `Birincisi Artifacts. Claude'a bir şey yaptırdığında sohbetin yanında bir pencere açılır; buna Artifact denir. Bu pencerede çalışan küçük bir uygulama olabilir. Biz bununla kendi gönderi şablonumuzu yaptıracağız: Başlığı yazacağız, fotoğrafı yükleyeceğiz, rengi seçeceğiz ve indireceğiz. Bu özellik ücretsiz pakette de var.`,
          `İkincisi Claude Design. Bu, Claude'un tasarım stüdyosu. Markanı tanır ve aynı anda birkaç farklı tasarım yönü önerir. Ücretli Claude paketlerinde var ve şu an deneme aşamasında.`,
        ]],
        ['goster', 'artifact-istek'],
        ['yap', { ekran: 'Claude', adimlar: [
          `Claude'da **Yeni sohbet** aç, isteği yapıştır, **Enter**.`,
          `Sağda açılan Artifact penceresini göster.`,
          `Başlık kutusuna **Defne sabunu geri döndü** yaz; yazdıkça önizlemenin değiştiğini göster.`,
          `**urun-stüdyo.png** dosyasını yükle; zemin rengini adaçayı yeşili yap.`,
          `**PNG olarak indir**'e tıkla ve indirilen dosyayı açıp ölçüsünü göster.`,
        ], istek: ARTIFACT_SABLON }],
        ['dal', [
          { kosul: 'Şablon çalıştıysa:', soyle: `İşte kendi gönderi şablonumuz. Başlığı yazıyorum, tasarım anında değişiyor. Fotoğrafımı yükledim, zemin rengini seçtim ve indirdim. Artık her hafta bu şablonla saniyeler içinde yeni gönderi hazırlayabilirim.` },
          { kosul: 'Bir şey çalışmadıysa (örneğin indirme):', soyle: `İndirme düğmesi çalışmadı. Claude'a aynen bunu söylüyorum: "İndirme düğmesi çalışmıyor, düzelt." Claude hatayı düzeltip şablonu yeniden hazırlıyor.` },
        ]],
        ['soyle', `Bu şablonu bir kez yaptırdın mı, Artifact'i yayınlayıp bir bağlantıyla istediğin zaman açabilirsin. Kod bilmene hiç gerek yok.`],
        ['goster', 'design-istek'],
        ['soyle', `Şimdi Claude Design'a geçelim. Burada markamızın logosunu ve marka dosyasını ekleyip üç farklı tasarım yönü isteyeceğim: minimalist, sıcak ve cesur.`],
        ['yap', { ekran: 'Claude Design (claude.ai/design)', adimlar: [
          `Claude Design'ı aç ve yeni bir tasarım başlat. [KONTROL ET]`,
          `**logo.png** ve **marka-dosyasi.docx** dosyalarını ekle.`,
          `İsteği yapıştır, **Enter**.`,
          `Üç tasarım yönünü sırayla göster; birini seç.`,
          `Seçtiğin tasarımda başlığın üzerine yorum bırak: "Başlığı biraz daha büyüt." [KONTROL ET]`,
          `Dışa aktarma seçeneklerini göster (PDF, görsel ya da Canva). [KONTROL ET]`,
        ], istek: DESIGN_ISTEK }],
        ['soyle', [
          `Claude Design üç farklı yön önerdi. Hangisinin markamıza daha uygun olduğuna ben karar veriyorum. Beğendiğim tasarımda değişmesini istediğim yere doğrudan yorum bırakabiliyorum.`,
          `Claude Design yeni bir ürün ve sürekli gelişiyor. Ücretsiz paketteysen Canva bağlantısı ve Artifacts sana fazlasıyla yetecek.`,
        ]],
        ['sonuc', `Claude'da başlık, fotoğraf ve renk değiştirilebilen, PNG indiren gönderi şablonu; Claude Design'da üç tasarım yönü ve seçilen tasarım.`],
        ['dikkat', `Claude Design'ın adresi, menüleri ve dışa aktarma seçenekleri değişmiş olabilir. Erişimin yoksa bu bölümü slayt üzerinden anlat ve "Claude Design ücretli paketlerde" diyerek geç. [KONTROL ET]`],
      ],
    },
    {
      no: '6.7', baslik: 'Uygulama: 1 haftalık gönderi seti', sure: 8, araclar: 'Claude, Canva',
      akis: [
        ['goster', 'b67'],
        ['goster', 'hafta'],
        ['soyle', [
          `Modülün son dersinde öğrendiğimiz her şeyi birleştirip bir haftalık içerik seti hazırlayacağız: üç gönderi, üç hikâye ve bir kaydırmalı gönderi.`,
          `Üç gönderinin üç farklı amacı olacak. Ürün gönderisi durdurur; ürünü güzel gösterir. Faydalı bilgi gönderisi kaydettirir. Baloncuk'lu eğlenceli gönderi göndertir. Böylece hafta boyunca hem beğeni, hem kaydetme, hem de gönderme alırız.`,
        ]],
        ['goster', 'hafta-istek'],
        ['soyle', `Bu işi Claude'daki Köpük Atölyesi projesinde yapıyorum; böylece Claude markamızı, ürünlerimizi ve konuşma dilimizi zaten biliyor. Önce bir plan tablosu istiyorum, onaylarsam tasarımlara geçecek.`],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `Claude'da sol menüden **Projeler → Köpük Atölyesi**'ni aç, proje içinde yeni sohbet başlat.`,
          `İsteği yapıştır, **Enter**.`,
          `Gelen tabloyu göster; bir satırda değişiklik iste ya da onay mesajını yaz, **Enter**.`,
          `Tasarımlar oluştukça bağlantılarını Canva'da aç; en az iki gönderiyi ve bir hikâyeyi göster.`,
        ], istek: [
          { baslik: 'İstek', metin: HAFTALIK },
          { baslik: 'Onay', metin: `Tablo güzel. Şimdi bu tablodaki bütün tasarımları Canva'da oluştur. Gönderiler 1080×1350, hikâyeler 1080×1920 olsun.` },
        ] }],
        ['soyle', [
          `Claude bir haftalık planı tablo hâlinde hazırladı: hangi gün, hangi içerik, başlık ve gönderi metni. Onayladım ve tasarımlara geçti.`,
          `Her tasarımı açıp bu modülün kurallarıyla kontrol ediyorum: Tek fikir var mı? Yazı büyük mü? Ölçü doğru mu? Hikâyelerde üst ve alt boş mu?`,
          `Bir haftalık içerik birkaç dakikada hazır. Eskiden bu iş günlerimi alırdı.`,
        ]],
        ['goster', 'uygulama'],
        ['soyle', `Şimdi sıra sende. Kendi markan için bir haftalık seti hazırla: Önce planı yaptır, onayla, tasarımları Canva'da ürettir, bu modülün kurallarıyla kontrol et ve indir.`],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. Görselde tek fikir, güçlü zıtlık, az ve büyük yazı ve merak olmalı; içeriğe bir kaydetme ya da gönderme sebebi koymalısın. Gönderi 1080'e 1350, hikâye ve Reels 1080'e 1920; önemli şeyler ortada. Tasarımı ChatGPT'ye ya da Claude'a tarif edip Canva'da hazır alabilirsin. Claude ile kendi şablonunu yapabilir, Claude Design ile tasarım yönleri isteyebilirsin.`,
          `Bir sonraki modülde bu tasarımları hareketlendireceğiz. Animasyona geçiyoruz.`,
        ]],
        ['sonuc', `Claude projesinde bir haftalık içerik planı tablosu ve Canva'da oluşturulmuş gönderi ve hikâye tasarımları.`],
      ],
    },
  ],
  kaynaklar: [
    `Instagram'da yeni kişilere ulaşmada "gönderme" sinyalinin önemi: Adam Mosseri'nin 2025 açıklamaları (ayrıntı Modül 8.1).`,
    `Instagram ölçüleri ve 3:4 profil ızgarası: [[Buffer|https://buffer.com/resources/instagram-image-size/]], [[Kapwing|https://www.kapwing.com/resources/instagrams-new-grid-layout-size-and-dimensions-2025/]].`,
    `ChatGPT'de Canva (ücretsiz hesaplarla, AB dışında): [[Canva Yardım: ChatGPT'yi Canva'ya bağlama|https://www.canva.com/help/connect-chatgpt-to-canva/]]. Marka kitinin ChatGPT ve Claude'da kullanılması (Şubat 2026): [[Manila Bulletin|https://mb.com.ph/2026/02/10/canva-integrates-brand-kits-into-chatgpt-and-claude-to-solve-ais-off-brand-problem]].`,
    `Claude Design (Nisan 2026, deneme aşaması, Pro ve üstü): [[Anthropic duyurusu|https://www.anthropic.com/news/claude-design-anthropic-labs]], [[TechCrunch|https://techcrunch.com/2026/04/17/anthropic-launches-claude-design-a-new-product-for-creating-quick-visuals/]].`,
  ],
};
