// Modül 12 — Web Sitesi Kurmak ve Yayınlamak (42 dk)
const KAMPANYA_SAYFA = `Köpük Atölyesi'nin Anneler Günü kampanyası için tek sayfalık, önce telefonda kusursuz görünen bir web sayfası yap.
Renkler: lavanta moru #7B5EA7, adaçayı yeşili #9CAF88, krem #F7F2EA. Sıcak ve sade.
Sırayla:
1) Başlık: "Anneler Günü'ne doğal bir dokunuş" ve bir cümlelik alt başlık.
2) Yüklediğim kampanya görseli.
3) Üçlü Hediye Kutusu (lavanta, defne, zeytinyağlı): 399 TL yerine 339,15 TL (%15 indirim); 1-10 Mayıs, ücretsiz kargo.
4) Üç kısa fayda; sağlık iddiası yok.
5) Büyük "WhatsApp'tan sipariş ver" düğmesi. Numara 905XXXXXXXXX; WhatsApp şu mesajla açılsın: "Merhaba, Anneler Günü Hediye Kutusu sipariş etmek istiyorum."
6) En altta: Instagram @kopukatolyesi, kargo ve iade bilgisi.`;

const LOVABLE_ISTEK = `Köpük Atölyesi için Türkçe bir marka sitesi yap. Önce telefonda kusursuz görünsün.
Marka: El yapımı, doğal sabunlar. Ses: sıcak, samimi, sade. Renkler: lavanta moru #7B5EA7, adaçayı yeşili #9CAF88, krem #F7F2EA.
Sayfalar:
1) Ana sayfa: büyük başlık "Banyona küçük bir spa", kısa giriş, öne çıkan üç ürün, maskotumuz Baloncuk'un olduğu bir bölüm ve Instagram'a davet.
2) Ürünler: Lavanta Sabunu 149 TL, Defne Sabunu 149 TL, Zeytinyağlı Sabun 129 TL, Üçlü Hediye Kutusu 399 TL. Her ürüne fotoğraf, iki cümlelik açıklama ve WhatsApp sipariş düğmesi (905XXXXXXXXX).
3) Hakkımızda: atölyenin kısa ve samimi hikâyesi.
4) İletişim: WhatsApp, Instagram (@kopukatolyesi) ve e-posta bağlantıları.
Yüklediğim görselleri kullan. Sağlık iddiası yazma; müşteri yorumu uydurma.`;

const LOVABLE_DUZELT = `Üç değişiklik:
1) Ürün kartlarındaki düğmeleri lavanta moru yap; üzerine gelince biraz koyulaşsın.
2) Hakkımızda metnini en fazla 60 kelimeye indir.
3) Ana sayfadaki Baloncuk bölümüne yüklediğim videoyu ekle; sessiz ve döngüde oynasın.`;

const SEO_ISTEK = `Sitenin <head> bölümüne şu Google doğrulama etiketini ekle:
[Search Console'dan kopyaladığın etiket]
Ayrıca:
1) Bütün sayfaları içeren bir sitemap.xml ve bir robots.txt oluştur.
2) Her sayfaya Türkçe bir sayfa başlığı ve 150 karakterlik açıklama (meta description) yaz.
3) Bütün görsellere Türkçe alternatif metin ekle.`;

module.exports = {
  kod: 'm12',
  baslik: 'Web Sitesi Kurmak ve Yayınlamak',
  ozet: `Bir web sitesinin nasıl açıldığı (alan adı, barındırma, SSL) sade biçimde anlatılır; ihtiyaca göre doğru site kurma yolu seçilir. Claude ile WhatsApp sipariş düğmeli bir kampanya sayfası, Lovable ile dört sayfalık bir marka sitesi kod yazmadan yaptırılır. Alan adı seçilip siteye bağlanır; site yayınlanır, Google Search Console ile Google'a tanıtılır ve Instagram biyografisine eklenir.`,
  araclar: 'Claude, Lovable, Canva, Google Search Console, Instagram',
  hazirlik: [
    `**Claude Pro** hesabı (kampanya sayfasını "bağlantıya sahip herkes" ile paylaşmak için). Ücretsiz pakette web sayfası türündeki içerikler herkese açık paylaşılamayabilir. [KONTROL ET]`,
    `**Lovable** hesabı (lovable.dev). Ücretsiz paket günde 5 kredi verir; dersteki site 3-4 istek tutar. Alan adı bağlamayı göstermek için **Pro** paket gerekir. [KONTROL ET]`,
    `Görseller tek klasörde: **anneler-gunu.png** (Modül 10), **urun-fotograflari/instagram** klasöründeki dört ürün fotoğrafı (Modül 11), **baloncuk-portre.png** ve **kopuk-reels-9x16.mp4** (Modül 9).`,
    `WhatsApp numarası: İsteklerdeki **905XXXXXXXXX** yerine işletmenin WhatsApp numarasını yaz (ülke kodu 90, başında 0 yok). Çekimde gerçek numara görünmesin istiyorsan sahte numarayla çek; düğmeye tıklamayı ayrı bir test numarasıyla göster.`,
    `Alan adı: Çekimden önce **kopukatolyesi.com** ve **kopukatolyesi.com.tr** adreslerinin boş olup olmadığına bak. Satın alma adımını çekeceksen ödeme bilgilerini ekranda gösterme.`,
    `Google hesabıyla **search.google.com/search-console** adresine bir kez giriş yap.`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 12', baslik: 'Web Sitesi Kurmak ve Yayınlamak', alt: 'Kampanya sayfası, marka sitesi, alan adı ve Google', bilgi: '6 ders · 42 dakika' },
    // 12.1
    { id: 'b121', tur: 'bolum', no: '12.1', baslik: 'Web sitesi nasıl çalışır?', sure: 6 },
    { id: 'kiralik', tur: 'alinti', zemin: 'koyu', ust: 'Neden site?', metin: 'Sosyal medya kiralık ev;\n__web sitesi senin evin.__', alt: 'Algoritma değişse de, hesabın kapansa da müşterin seni adresinden bulur.' },
    { id: 'site-yolu', tur: 'canli', sahne: 'siteyolu', ust: 'Bir site nasıl açılır?', baslik: 'Adresten sayfaya dört adım', adres: 'kopukatolyesi.com', dugumler: [
      { ikon: 'book-open', ad: 'Alan adı ve DNS', metin: 'İnternetin adres defteri: Site hangi sunucuda?' },
      { ikon: 'server', ad: 'Barındırma (hosting)', metin: 'Sitenin dosyalarını saklar ve gönderir.' },
      { ikon: 'lock', ad: 'SSL kilidi', metin: 'Bağlantı şifreli: adres https ile başlar.' },
    ] },
    { id: 'uc-kavram', tur: 'tablo', ust: 'Üç kavram', baslik: 'Ev benzetmesiyle site', basliklar: ['Kavram', 'Benzetme', 'Ücret'], satirlar: [
      ['Alan adı', 'Evin adresi', 'Yıllık ödenir'],
      ['Barındırma', 'Evin kendisi', 'Site aracının paketine dahil'],
      ['SSL', 'Kapı kilidi', 'Genelde ücretsiz ve otomatik'],
    ], not: 'Lovable ve Canva barındırmayı ve SSL\'i kendisi yapar; sen sadece alan adını bağlarsın.' },
    // 12.2
    { id: 'b122', tur: 'bolum', no: '12.2', baslik: 'Hangi yolla site kurmalı?', sure: 5 },
    { id: 'yollar', tur: 'tablo', ust: 'Dört yol', baslik: 'İhtiyacına göre seç', sik: true, basliklar: ['Yol', 'Araç', 'Ne için?', 'Ücret'], satirlar: [
      ['Tek sayfa', 'Claude', 'Kampanya, hızlı bağlantı', 'Claude Pro'],
      ['Yapay zekâ ile site', 'Lovable', 'Marka sitesi, özel tasarım', 'Ücretsiz başla; alan adı Pro'],
      ['Tasarım aracıyla site', 'Canva', 'Basit tanıtım sayfası', 'Ücretsiz 5 site; alan adı Pro'],
      ['Hazır e-ticaret', 'ikas, Shopify', 'Sepet, kartla ödeme, kargo, fatura', 'Aylık abonelik'],
    ], not: 'Koşullar Aralık 2026.' },
    { id: 'siparis', tur: 'karsilastir', ust: 'Asıl soru', baslik: 'Siparişi nereden alacaksın?', orta: 'ya da', sagVurgu: false,
      sol: { ikon: 'message-circle', baslik: 'WhatsApp ve Instagram\'dan', maddeler: ['Site vitrin olur', 'Claude, Lovable ya da Canva yeter', 'Hızlı ve ucuz başlangıç'] },
      sag: { ikon: 'credit-card', baslik: 'Sitede sepet ve kartla ödeme', maddeler: ['Site mağaza olur', 'ikas ya da Shopify gibi hazır altyapı', 'Ödeme, kargo, fatura hazır'] } },
    { id: 'yasal', tur: 'madde', ust: 'İnternetten satış yapıyorsan', baslik: 'Sitede bulunması gerekenler', maddeler: [
      { ikon: 'file-text', metin: '**Mesafeli satış sözleşmesi** ve ön bilgilendirme formu.' },
      { ikon: 'shield-check', metin: '**KVKK aydınlatma metni;** çerez kullanıyorsan çerez bildirimi.' },
      { ikon: 'badge-check', metin: '**ETBİS kaydı:** Elektronik Ticaret Bilgi Sistemi.' },
      { ikon: 'info', metin: '**İletişim, iade ve kargo** bilgileri açıkça yazılı.' },
    ], not: 'Ayrıntılar için mali müşavirine danış; KVKK Modül 13\'te.' },
    // 12.3
    { id: 'b123', tur: 'bolum', no: '12.3', baslik: 'Claude ile tek sayfalık kampanya sayfası', sure: 8, araclar: 'Claude' },
    { id: 'kampanya-akis', tur: 'akis', ust: 'Kampanya sayfası', baslik: 'İstekten paylaşılan bağlantıya', adimlar: [
      { ikon: 'pencil', baslik: 'İste', metin: 'Bölümleri sırayla yaz' },
      { ikon: 'smartphone', baslik: 'Önizle', metin: 'Telefon görünümünde' },
      { ikon: 'refresh-cw', baslik: 'Düzelt', metin: 'Tek tek değişiklik' },
      { ikon: 'share-2', baslik: 'Paylaş', metin: 'Bağlantıya sahip herkes' },
    ] },
    { id: 'kampanya-istek', tur: 'istek', ust: 'Anneler Günü sayfası', arac: 'Claude · Köpük Atölyesi projesi', kucuk: true, metin: KAMPANYA_SAYFA },
    { id: 'wa-link', tur: 'akis', ust: 'WhatsApp sipariş bağlantısı', baslik: 'Üç parçalı bağlantı', numarali: false, adimlar: [
      { ikon: 'link', baslik: 'wa.me/', metin: 'WhatsApp\'ın kısa adresi' },
      { ikon: 'smartphone', baslik: '905XXXXXXXXX', metin: 'Ülke kodu 90; başında 0, boşluk yok' },
      { ikon: 'message-circle', baslik: '?text=', metin: 'Ardından hazır mesaj; müşteri sadece gönderir' },
    ] },
    { id: 'paylas', tur: 'madde', ust: 'Paylaşmak', baslik: 'Bağlantı nerelere gider?', maddeler: [
      { ikon: 'share-2', metin: '**Paylaş → Bağlantıya sahip herkes** → bağlantıyı kopyala.' },
      { ikon: 'instagram', metin: '**Instagram hikâyesi:** bağlantı çıkartmasıyla.' },
      { ikon: 'message-circle', metin: '**WhatsApp:** durum ve müşteri mesajları.' },
      { ikon: 'calendar-x', metin: '**Kampanya bitince** paylaşımı kapat ya da sayfayı güncelle.' },
    ] },
    // 12.4
    { id: 'b124', tur: 'bolum', no: '12.4', baslik: 'Yapay zekâ ile marka sitesi oluşturmak: Lovable', sure: 10, araclar: 'Lovable' },
    { id: 'lovable-akis', tur: 'akis', ust: 'Lovable', baslik: 'Sohbetle site', adimlar: [
      { ikon: 'pencil', baslik: 'Tarif et', metin: 'Sayfalar, renkler, ürünler' },
      { ikon: 'image', baslik: 'Görselleri ekle', metin: 'İstekle birlikte yükle' },
      { ikon: 'refresh-cw', baslik: 'Sohbetle düzelt', metin: 'Ya da tıklayıp kendin değiştir' },
      { ikon: 'rocket', baslik: 'Yayınla', metin: 'lovable.app adresinde' },
    ] },
    { id: 'lovable-istek', tur: 'istek', ust: 'Marka sitesi', arac: 'Lovable', kucuk: true, metin: LOVABLE_ISTEK },
    { id: 'lovable-duzelt', tur: 'istek', ust: 'Sohbetle düzelt', arac: 'Lovable', kucuk: true, metin: LOVABLE_DUZELT },
    { id: 'lovable-kosul', tur: 'tablo', ust: 'Lovable paketleri', baslik: 'Ne zaman ücretli?', sik: true, basliklar: ['', 'Ücretsiz', 'Pro'], satirlar: [
      ['Kredi', 'Günde 5, ayda en fazla 30', 'Ayda 100 ve üzeri'],
      ['Adres', 'siteadi.lovable.app', 'Kendi alan adın'],
      ['Lovable rozeti', 'Var', 'Kaldırılabilir'],
      ['Tıklayıp düzenleme', 'Günde 100 ücretsiz', 'Günde 100 ücretsiz'],
    ], not: 'Pro yaklaşık 25 $/ay (Aralık 2026). Benzer küçük değişiklikleri tek istekte topla.' },
    // 12.5
    { id: 'b125', tur: 'bolum', no: '12.5', baslik: 'Alan adı almak ve siteye bağlamak', sure: 7, araclar: 'Lovable' },
    { id: 'ad-sec', tur: 'madde', ust: 'İyi alan adı', baslik: 'Beş kural', maddeler: [
      { ikon: 'tag', metin: '**Marka adıyla aynı;** mümkünse Instagram adınla da.' },
      { ikon: 'message-circle', metin: '**Söylenince yazılabilsin:** kısa ve kolay.' },
      { ikon: 'type', metin: '**Türkçe karakter yok:** kopukatolyesi.com' },
      { ikon: 'ban', metin: '**Tire ve rakamdan kaçın.**' },
      { ikon: 'globe', metin: '**.com ya da .com.tr;** ikisini birden alabilirsin.' },
    ] },
    { id: 'uzanti', tur: 'tablo', ust: 'Uzantılar', baslik: '.com mu, .com.tr mi?', basliklar: ['', '.com', '.com.tr'], satirlar: [
      ['Algı', 'Dünyada tanınır', 'Türkiye\'de güven verir'],
      ['Nereden?', 'Lovable, Canva ya da alan adı firması', 'Türk alan adı firmaları'],
      ['Koşul', 'Yok', 'Belge yok; kimlik doğrulanır'],
      ['Ücret', 'Yılda yaklaşık 10-20 $', 'Yılda birkaç yüz TL'],
    ], not: 'Yenileme ücreti ilk yıldan yüksek olabilir; otomatik yenilemeyi aç.' },
    { id: 'bagla-yol', tur: 'karsilastir', ust: 'Siteye bağlamak', baslik: 'İki yol', orta: 'ya da', sagVurgu: false,
      sol: { ikon: 'rocket', baslik: 'Lovable\'dan satın al', maddeler: ['Ayarlar → Alan adları', 'Kayıtlar otomatik', 'En kolay yol'] },
      sag: { ikon: 'globe', baslik: 'Başka firmadan al, bağla', maddeler: ['.com.tr için bu yol', 'Lovable\'ın verdiği kaydı firmaya gir', 'Birkaç saat bekle'] } },
    { id: 'dns-akis', tur: 'akis', ust: 'Başka firmadan aldıysan', baslik: 'Alan adını bağlamak', adimlar: [
      { ikon: 'settings', baslik: 'Lovable', metin: 'Ayarlar → Alan adları → Bağlan' },
      { ikon: 'copy', baslik: 'Kaydı kopyala', metin: 'Lovable\'ın gösterdiği DNS kaydı' },
      { ikon: 'globe', baslik: 'Firmaya gir', metin: 'Alan adı firmasında DNS ayarları' },
      { ikon: 'lock', baslik: 'Bekle', metin: 'Bağlanınca SSL otomatik' },
    ], not: 'DNS değişikliği birkaç dakikadan 48 saate kadar sürebilir.' },
    // 12.6
    { id: 'b126', tur: 'bolum', no: '12.6', baslik: 'Siteyi yayınlamak, güncellemek ve Google\'da görünmek', sure: 6, araclar: 'Lovable, Google Search Console' },
    { id: 'guncelle', tur: 'alinti', zemin: 'koyu', ust: 'Unutma', metin: 'Değişiklik yaptın mı?\n__Yayınla → Güncelle.__', alt: 'Sohbette yaptığın değişiklik, güncelleyene kadar yayındaki siteye geçmez.' },
    { id: 'gsc-akis', tur: 'akis', ust: 'Google Search Console', baslik: 'Siteni Google\'a tanıt', adimlar: [
      { ikon: 'globe', baslik: 'Mülk ekle', metin: 'URL öneki: site adresin' },
      { ikon: 'badge-check', baslik: 'Doğrula', metin: 'HTML etiketi, Lovable ekler' },
      { ikon: 'list', baslik: 'Site haritası', metin: 'sitemap.xml gönder' },
      { ikon: 'search', baslik: 'Dizine ekle', metin: 'Ana sayfa için iste' },
    ], not: 'Google\'da görünmek günler, bazen haftalar sürebilir.' },
    { id: 'seo-istek', tur: 'istek', ust: 'Google için hazırlık', arac: 'Lovable', kucuk: true, metin: SEO_ISTEK },
    { id: 'yayin-kontrol', tur: 'madde', ust: 'Yayından sonra', baslik: 'Telefonda beş kontrol', maddeler: [
      { ikon: 'lock', metin: '**Kilit** var mı; adres https ile mi başlıyor?' },
      { ikon: 'mouse-pointer-click', metin: '**Her düğmeye bas:** WhatsApp doğru numarayla açılıyor mu?' },
      { ikon: 'tag', metin: '**Fiyatlar** ve ürün adları doğru mu?' },
      { ikon: 'spell-check', metin: '**Yazım hatası** var mı?' },
      { ikon: 'image', metin: '**Görseller** hızlı açılıyor mu?' },
    ] },
    { id: 'bio', tur: 'akis', ust: 'Instagram', baslik: 'Siteyi biyografiye ekle', adimlar: [
      { ikon: 'pencil', baslik: 'Profili düzenle', metin: 'Profil sayfanda' },
      { ikon: 'link', baslik: 'Bağlantılar', metin: 'Harici bağlantı ekle' },
      { ikon: 'globe', baslik: 'Adres ve başlık', metin: 'kopukatolyesi.com · Web sitemiz' },
    ] },
    { id: 'uygulama', tur: 'kartlar', ust: 'Uygulama', baslik: 'Markanı internete taşı', sutun: 3, kartlar: [
      { ikon: 'megaphone', baslik: 'Kampanya sayfası', metin: 'Claude ile, WhatsApp düğmeli' },
      { ikon: 'globe', baslik: 'Marka sitesi', metin: 'Lovable ile dört sayfa' },
      { ikon: 'search', baslik: 'Yayın ve Google', metin: 'Alan adı, Search Console, biyografi' },
    ] },
    { id: 'ozet', tur: 'madde', ust: 'Modül 12 özeti', baslik: 'Neler öğrendik?', kucuk: true, maddeler: [
      { ikon: 'book-open', metin: '**Alan adı adres, barındırma ev, SSL kilit.**' },
      { ikon: 'message-circle', metin: '**Yol seçimi:** WhatsApp siparişi için vitrin; sepet için hazır e-ticaret.' },
      { ikon: 'megaphone', metin: '**Claude:** WhatsApp düğmeli kampanya sayfası, tek bağlantı.' },
      { ikon: 'rocket', metin: '**Lovable:** Sohbetle dört sayfalık marka sitesi.' },
      { ikon: 'globe', metin: '**Alan adı:** Kısa, Türkçe karaktersiz; bağlayınca SSL otomatik.' },
      { ikon: 'search', metin: '**Yayın:** Güncelle, Search Console, Instagram biyografisi.' },
    ] },
  ],
  dersler: [
    {
      no: '12.1', baslik: 'Web sitesi nasıl çalışır?', sure: 6, araclar: 'Sunum',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `On ikinci modüle hoş geldin. Şimdiye kadar ürettiğimiz her şey; görseller, videolar, metinler sosyal medyada ve pazaryerlerinde yaşadı. Bu modülde markamıza kendi evini yapıyoruz: bir web sitesi.`,
          `Ve tek satır kod yazmayacağız. Siteyi yapay zekâya sohbet ederek yaptıracağız.`,
        ]],
        ['goster', 'b121'],
        ['goster', 'kiralik'],
        ['soyle', [
          `Önce neden site gerektiğini konuşalım. Sosyal medya kiralık ev gibidir. Kuralları ev sahibi koyar: Algoritma değişir, erişimin düşer; bir gün hesabın kapanabilir.`,
          `Web sitesi ise senin evin. Adresi senin, kuralları senin. Müşterin seni Google'da arar ve adresinden bulur.`,
        ]],
        ['goster', 'site-yolu'],
        ['soyle', [
          `Peki bir site nasıl açılır? Telefonuna bir adres yazdığında arka planda dört şey olur.`,
          `[>] Bir: Adresi yazarsın: kopukatolyesi.com. Bu, alan adı.`,
          `[>] İki: Telefonun internetin adres defterine sorar: "Bu site hangi bilgisayarda duruyor?" Bu adres defterine DNS deniyor.`,
          `[>] Üç: Adres defteri cevap verir ve telefonun o bilgisayara gider. Sitenin dosyalarını saklayan bu bilgisayara sunucu, bu hizmete de barındırma, yani hosting deniyor.`,
          `[>] Dört: Sunucu sayfayı gönderir ve sayfa açılır. Adres çubuğundaki küçük kilit, bağlantının şifreli olduğunu gösterir. Buna SSL deniyor; adres https ile başlar. Müşteri kilidi görmezse güvenmez.`,
        ]],
        ['goster', 'uc-kavram'],
        ['soyle', [
          `Bunu bir ev benzetmesiyle aklında tut.`,
          `[>] Alan adı evin adresi; her yıl ödenir.`,
          `[>] Barındırma evin kendisi; Lovable ve Canva gibi araçlarda pakete dahil.`,
          `[>] SSL kapının kilidi; bugün genellikle ücretsiz ve otomatik.`,
          `Güzel haber şu: Bu modülde kullanacağımız araçlar barındırmayı ve SSL'i kendisi yapıyor. Senin işin sadece siteyi yaptırmak ve adresi bağlamak.`,
        ]],
      ],
    },
    {
      no: '12.2', baslik: 'Hangi yolla site kurmalı?', sure: 5, araclar: 'Sunum',
      akis: [
        ['goster', 'b122'],
        ['goster', 'yollar'],
        ['soyle', [
          `Site kurmanın dört yolu var; hangisini seçeceğin ihtiyacına bağlı.`,
          `Bir: Tek sayfa. Bir kampanya ya da yeni ürün için hızlı bir sayfa. Claude ile dakikalar içinde yaparsın.`,
          `İki: Yapay zekâ ile site. Birkaç sayfalı, markana özel bir site. Lovable'a tarif edersin, o yapar.`,
          `Üç: Tasarım aracıyla site. Canva'da bir tasarımı web sitesi olarak yayınlarsın; basit bir tanıtım sayfası için yeterli.`,
          `Dört: Hazır e-ticaret altyapısı. ikas ya da Shopify gibi. Sepet, kartla ödeme, kargo ve fatura hazır gelir; karşılığında aylık abonelik ödersin.`,
        ]],
        ['goster', 'siparis'],
        ['soyle', [
          `Karar vermek için tek bir soru sor: Siparişi nereden alacaksın?`,
          `Soldaki durumda siparişleri WhatsApp'tan ve Instagram'dan alıyorsun. O zaman site senin vitrinin olur; Claude, Lovable ya da Canva yeter. Hızlı ve ucuz bir başlangıç.`,
          `Sağdaki durumda müşteri sitede ürünü sepete atıp kartla ödesin istiyorsun. O zaman site bir mağazadır ve hazır bir e-ticaret altyapısı gerekir. Ödemeyi, kargoyu ve faturayı kendin kurmaya çalışma.`,
          `Bu modülde soldaki yolu yapacağız: WhatsApp'tan sipariş alan bir kampanya sayfası ve bir marka sitesi.`,
        ]],
        ['goster', 'yasal'],
        ['soyle', [
          `İnternetten satış yapıyorsan, siparişi WhatsApp'tan alsan bile, bazı yasal yükümlülüklerin var.`,
          `Bir: Mesafeli satış sözleşmesi ve ön bilgilendirme formu.`,
          `İki: KVKK aydınlatma metni; site çerez kullanıyorsa çerez bildirimi.`,
          `Üç: ETBİS kaydı, yani Elektronik Ticaret Bilgi Sistemi'ne kayıt.`,
          `Dört: İletişim, iade ve kargo bilgilerinin açıkça yazılı olması.`,
          `Hazır e-ticaret altyapıları bu sayfalar için şablon sunuyor. Ayrıntılar için mali müşavirine danış; KVKK'yı Modül 13'te konuşacağız.`,
        ]],
        ['dikkat', `Yasal yükümlülükler işletmenin türüne göre değişir; bu slayt hukuki danışmanlık değildir. ETBİS ve mesafeli satış kuralları çekim günü kontrol edilmeli. [KONTROL ET]`],
      ],
    },
    {
      no: '12.3', baslik: 'Claude ile tek sayfalık kampanya sayfası', sure: 8, araclar: 'Claude',
      akis: [
        ['goster', 'b123'],
        ['goster', 'kampanya-akis'],
        ['soyle', [
          `Modül 10'da Anneler Günü kampanyası hazırlamıştık: Üçlü Hediye Kutusu, yüzde on beş indirim, ücretsiz kargo. Şimdi bu kampanyaya bir sayfa yapacağız. Müşteri sayfayı açacak, tek düğmeyle WhatsApp'tan sipariş verecek.`,
          `Bir: İste. Sayfanın bölümlerini sırayla yazıyoruz.`,
          `İki: Önizle. Sayfayı telefon görünümünde kontrol ediyoruz; müşterilerin çoğu telefondan girecek.`,
          `Üç: Düzelt. Beğenmediğimizi tek tek değiştiriyoruz.`,
          `Dört: Paylaş. "Bağlantıya sahip herkes" ile bir link alıyoruz.`,
        ]],
        ['goster', 'kampanya-istek'],
        ['soyle', [
          `İsteğimde sayfanın bölümlerini yukarıdan aşağıya sırayla yazdım: başlık, kampanya görseli, ürün ve fiyat, faydalar, WhatsApp düğmesi ve en altta iletişim.`,
          `Fiyatı da açıkça yazdım: üç yüz doksan dokuz lira yerine üç yüz otuz dokuz lira on beş kuruş. Yapay zekâya fiyatı hesaplatma; doğru fiyatı sen ver.`,
        ]],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `Projede **Yeni sohbet** aç; **anneler-gunu.png** görselini yükle.`,
          `İsteği yapıştır (905XXXXXXXXX yerine işletme numarası), **Enter**.`,
          `Sayfa sağda açılınca yukarıdan aşağıya kaydırarak göster.`,
          `Tarayıcı penceresini daralt ya da telefon önizlemesine geç; sayfanın telefonda nasıl göründüğünü göster. [KONTROL ET]`,
          `**WhatsApp'tan sipariş ver** düğmesine bas; WhatsApp'ın hazır mesajla açıldığını göster.`,
        ], istek: KAMPANYA_SAYFA }],
        ['dal', [
          { kosul: 'Sayfa iyi geldiyse:', soyle: `İşte kampanya sayfamız. Lavanta tonlarında, sade ve sıcak. Kampanya görseli, fiyat, faydalar ve kocaman bir WhatsApp düğmesi. Düğmeye bastığımda WhatsApp, "Merhaba, Anneler Günü Hediye Kutusu sipariş etmek istiyorum" mesajı yazılı olarak açılıyor. Müşteri sadece gönder'e basıyor.` },
          { kosul: 'Görsel görünmüyorsa:', soyle: `Kampanya görseli sayfaya gelmemiş. Claude'a "yüklediğim görseli üçüncü bölümün üstüne yerleştir" diyorum. Olmazsa görsel yerine marka renklerinde basit bir hediye kutusu çizimi isterim; sayfanın işini o da görür.` },
        ]],
        ['goster', 'wa-link'],
        ['soyle', [
          `Bu WhatsApp bağlantısı her yerde işine yarar; Instagram biyografisinde, e-postada, QR kodda. Üç parçadan oluşur.`,
          `[>] Birinci parça: wa.me ve bir eğik çizgi. WhatsApp'ın kısa adresi.`,
          `[>] İkinci parça: numaran. Başına ülke kodu doksan gelir; sıfır, boşluk ya da tire yazılmaz.`,
          `[>] Üçüncü parça: soru işareti, text, eşittir ve hazır mesaj. Müşteri sohbeti açtığında mesaj yazılı gelir. Türkçe karakterleri ve boşlukları Claude bağlantıya uygun hâle getirir.`,
        ]],
        ['goster', 'paylas'],
        ['yap', { ekran: 'Claude', adimlar: [
          `Sayfanın sağ üstünde **Paylaş**'a (Share) bas; **Bağlantıya sahip herkes**'i (Anyone with the link) seç; **Bağlantıyı kopyala**. [KONTROL ET]`,
          `Bağlantıyı tarayıcıda gizli pencerede aç; Claude hesabı olmadan sayfanın açıldığını göster.`,
        ] }],
        ['soyle', [
          `Paylaşmak için dört şey.`,
          `Bir: Paylaş'a basıyor, "Bağlantıya sahip herkes"i seçiyor ve bağlantıyı kopyalıyorum. Gizli pencerede açtım; Claude hesabı olmayan biri de sayfayı görebiliyor.`,
          `İki: Instagram hikâyesinde bağlantı çıkartmasıyla paylaş.`,
          `Üç: WhatsApp durumunda ve müşterilerine gönderdiğin mesajlarda kullan.`,
          `Dört: Kampanya bitince paylaşımı kapat ya da sayfayı güncelle. On bir mayısta hâlâ indirim yazan bir sayfa, güven kaybettirir.`,
        ]],
        ['sonuc', `Claude'da yapılmış, WhatsApp sipariş düğmeli Anneler Günü kampanya sayfası ve herkese açık paylaşım bağlantısı.`],
        ['dikkat', [
          `Claude'da paylaşım menüsü ve kimlerin hesapsız açabileceği pakete göre değişiyor: Herkese açık bağlantı için Pro önerilir. Çekim günü gizli pencerede test et. [KONTROL ET]`,
          `Kampanya sayfası bir vitrindir; ödeme almaz. Sipariş ve ödeme WhatsApp'ta konuşulur.`,
        ]],
      ],
    },
    {
      no: '12.4', baslik: 'Yapay zekâ ile marka sitesi oluşturmak: Lovable', sure: 10, araclar: 'Lovable',
      akis: [
        ['goster', 'b124'],
        ['goster', 'lovable-akis'],
        ['soyle', [
          `Kampanya sayfası tek sayfaydı. Şimdi markamız için birkaç sayfalı, kalıcı bir site yapacağız. Bunun için Lovable'ı kullanıyoruz. Lovable'a siteyi Türkçe tarif ediyorsun, o yapıyor.`,
          `Bir: Tarif et. Hangi sayfalar olacak, renkler, ürünler, fiyatlar.`,
          `İki: Görselleri ekle. Eğitim boyunca ürettiğimiz fotoğrafları istekle birlikte yüklüyoruz.`,
          `Üç: Sohbetle düzelt. Beğenmediğini yazarak değiştiriyorsun; küçük şeyleri tıklayıp kendin de değiştirebilirsin.`,
          `Dört: Yayınla. Site birkaç saniyede internette.`,
        ]],
        ['goster', 'lovable-istek'],
        ['soyle', [
          `İsteğimde dört sayfayı tek tek tarif ettim: ana sayfa, ürünler, hakkımızda ve iletişim. Renk kodlarını, ürünleri ve fiyatları yazdım; her ürüne bir WhatsApp düğmesi istedim.`,
          `Son satıra dikkat: "Sağlık iddiası yazma; müşteri yorumu uydurma." Yapay zekâ siteyi doldurmak için "cildi tedavi eder" gibi cümleler ya da sahte yorumlar yazabilir. İkisi de yasak; Modül 10'da konuşmuştuk.`,
        ]],
        ['yap', { ekran: 'Lovable (lovable.dev)', adimlar: [
          `Lovable'a giriş yap; ana sayfadaki istek kutusunun **ataş** simgesiyle dört ürün fotoğrafını ve **baloncuk-portre.png**'yi ekle. [KONTROL ET]`,
          `İsteği yapıştır (905XXXXXXXXX yerine işletme numarası), **Enter**.`,
          `Lovable çalışırken soldaki sohbette yaptıklarını anlattığını göster; site sağdaki önizlemede belirir.`,
          `Önizlemede menüden dört sayfayı tek tek aç; önizlemenin üstündeki telefon simgesiyle telefon görünümüne geç. [KONTROL ET]`,
        ], istek: LOVABLE_ISTEK }],
        ['dal', [
          { kosul: 'Site iyi geldiyse:', soyle: `Bir dakikada dört sayfalık bir site. Ana sayfada "Banyona küçük bir spa" başlığı, öne çıkan ürünlerimiz ve Baloncuk. Ürünler sayfasında fotoğraflar, fiyatlar ve WhatsApp düğmeleri. Telefonda da menü düzgün açılıyor. Tek satır kod yazmadık.` },
          { kosul: 'Görseller yanlış yerdeyse:', soyle: `Lovable lavanta sabununun fotoğrafını defnenin yanına koymuş. Sohbete "Defne sabununun fotoğrafı yanlış; yüklediğim defne fotoğrafını kullan" yazıyorum. Ya da önizlemede görsele tıklayıp kendim değiştiriyorum.` },
        ]],
        ['goster', 'lovable-duzelt'],
        ['soyle', [
          `Şimdi düzeltmeler. Lovable'da her istek kredi harcar. Bu yüzden benzer küçük değişiklikleri tek istekte topluyorum: düğme rengi, hakkımızda metni ve Baloncuk videosu.`,
          `Bir yazıyı ya da rengi değiştirmek için istek bile yazmana gerek yok: Önizlemede öğeye tıklayıp kendin değiştirebilirsin. Lovable bu tıklayıp düzenlemeleri günde yüz taneye kadar ücretsiz sayıyor.`,
        ]],
        ['yap', { ekran: 'Lovable', adimlar: [
          `Sohbet kutusuna **kopuk-reels-9x16.mp4** videosunu ekle; düzeltme isteğini yapıştır, **Enter**. [KONTROL ET]`,
          `Önizlemede bir başlığa tıkla; yazısını doğrudan değiştir ve **Kaydet**. [KONTROL ET]`,
        ], istek: LOVABLE_DUZELT }],
        ['dal', [
          { kosul: 'Video eklendiyse:', soyle: `Baloncuk bölümünde artık Reels videomuz sessiz ve döngüde oynuyor. Düğmeler marka moru, hakkımızda metni kısa ve öz. Üç değişiklik, tek istek.` },
          { kosul: 'Video yüklenmezse:', soyle: `Video dosyası yüklenmedi; büyük olabilir. Videoyu YouTube'a kısa video olarak yükleyip bağlantısını Lovable'a verebilirim: "Baloncuk bölümüne bu YouTube videosunu yerleştir."` },
        ]],
        ['goster', 'lovable-kosul'],
        ['soyle', [
          `Lovable'ın ücretsiz paketi günde beş kredi veriyor; ayda en fazla otuz. Bizim site dört istek tuttu. Site lovable.app uzantılı ücretsiz bir adreste yayınlanıyor ve köşede Lovable rozeti çıkıyor.`,
          `Kendi alan adını bağlamak ve rozeti kaldırmak için Pro paket gerekiyor; ayda yaklaşık yirmi beş dolar. Ben ilk ay Pro alıp siteyi bitirmeni, alan adını bağlamanı öneririm.`,
        ]],
        ['sonuc', `Lovable'da sohbetle yapılmış dört sayfalık Köpük Atölyesi sitesi: ürün fotoğrafları, WhatsApp sipariş düğmeleri ve Baloncuk videosu.`],
        ['dikkat', [
          `Lovable'ın kredi sayıları, paket fiyatları ve ekran düzeni sık değişiyor. Çekim günü kontrol et. [KONTROL ET]`,
          `Lovable her seferinde farklı bir tasarım üretir; anlatımdaki tasarım ayrıntılarını kendi sonucuna göre söyle.`,
        ]],
      ],
    },
    {
      no: '12.5', baslik: 'Alan adı almak ve siteye bağlamak', sure: 7, araclar: 'Lovable',
      akis: [
        ['goster', 'b125'],
        ['goster', 'ad-sec'],
        ['soyle', [
          `Şimdi siteye kendi adresini veriyoruz. Önce iyi bir alan adının beş kuralı.`,
          `Bir: Marka adınla aynı olsun; mümkünse Instagram kullanıcı adınla da.`,
          `İki: Söylenince yazılabilsin. Telefonda birine adresini söylediğinde tek seferde yazabilmeli.`,
          `Üç: Türkçe karakter kullanma. "Köpük" değil, "kopuk"; ö yerine o, ü yerine u.`,
          `Dört: Tire ve rakamdan kaçın. Söylerken karışır.`,
          `Beş: .com ya da .com.tr seç. Bütçen varsa ikisini birden al; biri diğerine yönlensin.`,
        ]],
        ['goster', 'uzanti'],
        ['soyle', [
          `.com dünyada tanınır; Lovable'dan, Canva'dan ya da bir alan adı firmasından alabilirsin. Yıllık ücreti genellikle on ile yirmi dolar arası.`,
          `.com.tr ise Türkiye'de güven verir. Eskiden belge isteniyordu; 2022'den beri belgesiz, ilk başvuran alır. Kimliğin doğrulanır. Türk alan adı firmalarından yılda birkaç yüz liraya alınır.`,
          `Bir uyarı: İlk yıl indirimli olabilir; yenileme ücreti daha yüksek olabilir. Otomatik yenilemeyi aç; adresini kaybetme.`,
        ]],
        ['goster', 'bagla-yol'],
        ['soyle', [
          `Alan adını siteye bağlamanın iki yolu var.`,
          `Soldaki en kolayı: Alan adını doğrudan Lovable'dan satın almak. Ayarlar'daki Alan adları bölümünden alırsın; bütün ayarlar otomatik yapılır.`,
          `Sağdaki yol, alan adını başka bir firmadan aldığında. .com.tr için genellikle bu yol gerekir. Lovable sana bir kayıt verir; sen onu alan adı firmasının ayarlarına girersin.`,
        ]],
        ['yap', { ekran: 'Lovable', adimlar: [
          `Projede sağ üstten **Ayarlar** → **Alan adları** (Domains) ekranını aç. [KONTROL ET]`,
          `**Alan adı satın al** bölümüne **kopukatolyesi** yaz; boş adresleri ve fiyatlarını göster. (Satın alacaksan ödeme ekranını kayda alma.)`,
          `**Sahip olduğun alan adını bağla** (Connect) seçeneğini aç; alan adını yaz ve Lovable'ın gösterdiği DNS kaydını göster.`,
        ] }],
        ['goster', 'dns-akis'],
        ['soyle', [
          `Başka firmadan aldıysan dört adım.`,
          `Bir: Lovable'da Ayarlar, Alan adları, Bağlan.`,
          `İki: Lovable'ın gösterdiği DNS kaydını kopyala. Kaydın türü ve değeri ekranda yazar; harfi harfine kopyala.`,
          `Üç: Alan adını aldığın firmanın paneline gir; DNS ayarlarına bu kaydı ekle.`,
          `Dört: Bekle. Birkaç dakikadan kırk sekiz saate kadar sürebilir. Bağlantı tamamlanınca Lovable SSL kilidini kendisi ekler.`,
          `Canva'da site yaptıysan yol aynı: Yayınla'dan alan adını Canva'dan satın alır ya da kendi alan adını bağlarsın. Bu da Canva Pro'da.`,
        ]],
        ['sonuc', `Seçilmiş alan adı; Lovable'da alan adı satın alma ve kendi alan adını bağlama ekranları, DNS kaydı.`],
        ['dikkat', [
          `Lovable'ın istediği DNS kayıt türü (A, CNAME ya da TXT) değişebiliyor; her zaman Lovable ekranında yazanı gir. [KONTROL ET]`,
          `.com.tr kaydında kimlik doğrulama adımı ve fiyatlar firmadan firmaya değişir. [KONTROL ET]`,
        ]],
      ],
    },
    {
      no: '12.6', baslik: 'Siteyi yayınlamak, güncellemek ve Google\'da görünmek', sure: 6, araclar: 'Lovable, Google Search Console',
      akis: [
        ['goster', 'b126'],
        ['yap', { ekran: 'Lovable', adimlar: [
          `Sağ üstte **Yayınla**'ya (Publish) bas; adresi göster ve **Yayınla**. [KONTROL ET]`,
          `Yayınlanan adresi telefonda aç.`,
          `Sohbette küçük bir değişiklik iste (örneğin "Ana sayfa başlığının altına: Her sabun elde, küçük partilerle"); tekrar **Yayınla → Güncelle**.`,
        ] }],
        ['goster', 'guncelle'],
        ['soyle', [
          `Yayınlamak tek tık. Ama yeni başlayanların en sık yaptığı hata şu: Sohbette bir değişiklik yapıyorlar ve sitede neden görünmediğini merak ediyorlar.`,
          `Sohbette yaptığın değişiklik önce önizlemede görünür. Yayındaki siteye geçmesi için tekrar Yayınla'ya ve Güncelle'ye basman gerekir.`,
        ]],
        ['goster', 'gsc-akis'],
        ['soyle', [
          `Siten yayında; ama Google onu henüz bilmiyor. Google Search Console ile siteni Google'a tanıtıyoruz. Ücretsiz.`,
          `Bir: Mülk ekle. URL öneki seçeneğine sitenin adresini yazıyorsun.`,
          `İki: Doğrula. Google, sitenin senin olduğunu kanıtlamanı ister. HTML etiketi yöntemini seçiyoruz; bu etiketi siteye Lovable ekleyecek.`,
          `Üç: Site haritası. Sitenin sayfa listesi; sitemap.xml adıyla gönderiyoruz.`,
          `Dört: Dizine ekle. Ana sayfanın Google'a eklenmesini istiyoruz.`,
          `Sabırlı ol: Google'da görünmek günler, bazen haftalar sürebilir.`,
        ]],
        ['goster', 'seo-istek'],
        ['yap', { ekran: 'Google Search Console ve Lovable', adimlar: [
          `**search.google.com/search-console** → **Mülk ekle** → **URL öneki**; site adresini yaz → **Devam**. [KONTROL ET]`,
          `Doğrulama yöntemlerinden **HTML etiketi**'ni seç; etiketi **Kopyala**.`,
          `Lovable'da isteği yapıştır; köşeli parantezli satırın yerine etiketi yapıştır, **Enter**. Sonra **Yayınla → Güncelle**.`,
          `Search Console'a dön → **Doğrula**.`,
          `Sol menüden **Site haritaları** → **sitemap.xml** yaz → **Gönder**.`,
          `Üstteki arama çubuğuna ana sayfa adresini yaz → **Dizine eklenmesini iste**.`,
        ], istek: SEO_ISTEK }],
        ['dal', [
          { kosul: 'Doğrulama başarılıysa:', soyle: `"Sahiplik doğrulandı." Site haritamızı gönderdik ve ana sayfanın dizine eklenmesini istedik. Bundan sonra Search Console, sitenin Google'da kaç kez göründüğünü ve hangi aramalarla bulunduğunu bize gösterecek.` },
          { kosul: 'Doğrulama başarısızsa:', soyle: `Doğrulanamadı. En sık sebep: Lovable'daki değişikliği yayınlamayı unutmak. Yayınla, Güncelle'ye basıp bir dakika sonra tekrar Doğrula'ya basıyorum.` },
        ]],
        ['goster', 'yayin-kontrol'],
        ['soyle', [
          `Siteyi duyurmadan önce telefonda beş kontrol.`,
          `Bir: Kilit var mı; adres https ile mi başlıyor?`,
          `İki: Her düğmeye bas. WhatsApp doğru numarayla, doğru mesajla açılıyor mu?`,
          `Üç: Fiyatlar ve ürün adları doğru mu?`,
          `Dört: Yazım hatası var mı?`,
          `Beş: Görseller hızlı açılıyor mu? Yavaşsa Lovable'a "görselleri sıkıştır" de.`,
        ]],
        ['goster', 'bio'],
        ['soyle', [
          `Son adım: Siteyi Instagram biyografine ekle. Üç adım.`,
          `Bir: Profilinde Profili düzenle'ye bas.`,
          `İki: Bağlantılar'a gir ve harici bağlantı ekle.`,
          `Üç: Site adresini ve "Web sitemiz" gibi kısa bir başlık yaz. Artık her Reels'in altına "Siparişler için profildeki bağlantı" yazabilirsin.`,
        ]],
        ['yap', { ekran: 'Instagram (telefon)', adimlar: [
          `**Profili düzenle** → **Bağlantılar** → **Harici bağlantı ekle**; adresi ve başlığı yaz → **Kaydet**. [KONTROL ET]`,
          `Profildeki bağlantıya bas; sitenin açıldığını göster.`,
        ] }],
        ['goster', 'uygulama'],
        ['soyle', `Şimdi sıra sende. Bir kampanya ya da yeni ürün için Claude'la WhatsApp düğmeli bir sayfa yap ve paylaş. Lovable'la dört sayfalık marka siteni kur. Alan adını seç ve bağla; siteni Search Console'a ekle ve Instagram biyografine koy.`],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. Alan adı adres, barındırma ev, SSL kilit. Siparişi WhatsApp'tan alıyorsan site vitrindir; sepet ve ödeme istiyorsan hazır bir e-ticaret altyapısı seçersin.`,
          `Claude ile WhatsApp düğmeli bir kampanya sayfası yaptık; Lovable ile sohbet ederek dört sayfalık bir marka sitesi kurduk. Kısa, Türkçe karaktersiz bir alan adı seçip bağladık. Siteyi yayınladık, Google'a tanıttık ve Instagram biyografimize ekledik.`,
          `Son modülde bütün bu üretimin güvenli ve yasal tarafını konuşacağız: kişisel veriler, telif, yapay zekâ etiketi ve maliyet.`,
        ]],
        ['sonuc', `Yayında ve güncel marka sitesi; Search Console'da doğrulanmış mülk, gönderilmiş site haritası ve Instagram biyografisindeki site bağlantısı.`],
        ['dikkat', `Lovable'ın Yayınla ve Güncelle düğmelerinin adı ve Search Console menüleri değişebilir. [KONTROL ET]`],
      ],
    },
  ],
  kaynaklar: [
    `Claude'da paylaşım: [[Claude yardım: Share artifacts|https://support.claude.com/en/articles/9547008-share-artifacts]].`,
    `Lovable paketleri ve görseller: [[Lovable fiyatlar|https://lovable.dev/pricing]], [[Lovable belgeleri: görsel kullanmak|https://docs.lovable.dev/tips-tricks/using-images]].`,
    `Lovable alan adı: [[Alan adı satın almak|https://docs.lovable.dev/features/custom-domain-buy]], [[Alan adını bağlamak|https://docs.lovable.dev/features/custom-domain-connect]].`,
    `Canva site yayını: [[Canva yardım: ücretsiz yayın|https://www.canva.com/help/publishing-websites-for-free/]], [[Canva yardım: kendi alan adı|https://www.canva.com/help/publishing-websites-own-domains/]].`,
    `.tr alan adları: [[TRABİS|https://www.trabis.gov.tr]]. E-ticaret kaydı: [[ETBİS|https://www.eticaret.gov.tr]].`,
    `Google Search Console: [[Site sahipliğini doğrulamak|https://support.google.com/webmasters/answer/9008080]].`,
  ],
};
