// Modül 13 — Güvenlik, KVKK, Telif ve Etik (35 dk)
const CEVAP_ISTEK = `Bu müşteri mesajına Köpük Atölyesi adına kısa ve sıcak bir WhatsApp cevabı yaz:
"Merhaba, ben [MÜŞTERİ]. Telefonum [TELEFON]. [ADRES] adresine gelen lavanta sabunu kırık çıktı. Ödemeyi [KART] kartımla yaptım. Ne yapabilirsiniz?"
Özür dile, aynı gün yenisini kargoya vereceğimizi söyle, bir fotoğraf iste. En fazla 50 kelime. Köşeli parantezli yerleri olduğu gibi bırak.`;

const KONTROL_LISTESI = `Bu projede bundan sonra her paylaşım taslağını, ben "kontrol et" dediğimde şu 10 soruyla incele ve her birine Evet / Hayır / Emin değilim yaz:
1) Metinde ya da görselde müşteriye ait kişisel bilgi var mı?
2) Müşteri yorumu ya da fotoğrafı varsa yazılı izni alındı mı?
3) Başkasına ait görsel, müzik, yazı tipi ya da logo kullanıldı mı?
4) Kullanılan araçların ticari kullanım hakkı var mı?
5) Gerçek bir kişinin yüzü ya da sesi izinsiz kullanıldı mı?
6) Ürün, gerçekte olduğundan farklı görünüyor mu (renk, boyut, içerik)?
7) "Tedavi eder", "iyileştirir" gibi sağlık iddiası var mı?
8) İndirim varsa eski fiyat son 30 günün en düşük fiyatı mı?
9) Gerçekçi bir yapay zekâ görseli ya da videosu varsa platformda etiketlenecek mi?
10) Bir işbirliği ya da hediye ürün varsa "reklam" olduğu açıkça yazıyor mu?
Sonunda düzeltilmesi gerekenleri kısa bir liste yap.`;

const BUTCE_ISTEK = `Köpük Atölyesi için yapay zekâ araç bütçesi hazırla. Aylık bütçem en fazla 2.500 TL.
Her ay: 12 gönderi, 8 Reels, 1 kampanya. Yılda iki yoğun dönemim var: Anneler Günü ve yılbaşı.
Kullandığım araçlar: ChatGPT, Claude, Canva, Kling, ElevenLabs, Suno, CapCut, Lovable.
1) Güncel fiyatları her aracın resmî fiyat sayfasından kontrol et; dolar fiyatlarını bugünkü kurla TL'ye çevir.
2) Bir "normal ay" ve bir "yoğun ay" için hangi araçları hangi paketle açmam gerektiğini tablo yap.
3) Ticari kullanım hakkı olmayan ücretsiz paketleri işaretle.
4) Yıllık toplamı ve tasarruf önerilerini yaz.`;

module.exports = {
  kod: 'm13',
  baslik: 'Güvenlik, KVKK, Telif ve Etik',
  ozet: `Yapay zekâya hangi bilgilerin verilip verilmeyeceği, müşteri verilerinin KVKK'ya göre korunması ve kampanya mesajlarında İYS kuralları öğrenilir. Görsel, müzik, yazı tipi, ses, yüz ve logo kullanımında telif ve kişilik hakları; platformların yapay zekâ etiketleri, yanıltıcı reklam, sağlık iddiası ve reklamı belirtme kuralları anlatılır. Paylaşım öncesi kontrol listesi Claude projesine eklenir ve ihtiyaca göre aylık araç bütçesi hazırlanır.`,
  araclar: 'Claude, ChatGPT, TÜRKPATENT, Instagram, TikTok, YouTube',
  hazirlik: [
    `Claude'da **Köpük Atölyesi** projesi açık olsun.`,
    `Tarayıcıda **turkpatent.gov.tr** ana sayfası açık olsun (13.3'te marka araştırması yapacaksın). [KONTROL ET]`,
    `Instagram'da paylaşım ekranına kadar gelmiş bir taslak Reels hazırla (13.4'te yapay zekâ etiketini göstereceksin; paylaşmadan çık).`,
    `Bu modül hukuki bilgi verir, danışmanlık değildir. Kayıttan önce KVKK, İYS ve deepfake düzenlemelerinde yeni bir gelişme olup olmadığına bak. [KONTROL ET]`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 13', baslik: 'Güvenlik, KVKK, Telif ve Etik', alt: 'Müşteri bilgisi, telif, yapay zekâ etiketi, reklam kuralları ve bütçe', bilgi: '5 ders · 35 dakika' },
    // 13.1
    { id: 'b131', tur: 'bolum', no: '13.1', baslik: 'Yapay zekâya ne verilir, ne verilmez?', sure: 6 },
    { id: 'ver-verme', tur: 'karsilastir', ust: 'Sohbet kutusuna yazmadan önce', baslik: 'Ne verilir, ne verilmez?', orta: 'vs',
      sol: { ikon: 'circle-check', baslik: 'Verilebilir', maddeler: ['Ürün bilgileri, fiyatlar', 'Marka sesi, renkler, logo', 'Kendi fotoğrafların', 'Kişisel bilgisi çıkarılmış yorumlar'] },
      sag: { ikon: 'ban', baslik: 'Verilmez', isaret: 'x', maddeler: ['Ad, telefon, adres, T.C. kimlik no', 'Kart, IBAN, şifre', 'Sağlık bilgisi', 'Müşteri listesinin tamamı'] } },
    { id: 'maske', tur: 'canli', sahne: 'maske', ust: 'Önce maskele', baslik: 'Yapay zekâ ismi bilmeden de cevap yazar', kaynak: 'WhatsApp · müşteri mesajı', hedef: 'Yapay zekâ', alt: 'Sadece işe yarayan bilgi gider', parcalar: [
      'Merhaba, ben ', { ham: 'Ayşe Yılmaz', maske: '[MÜŞTERİ]' }, '. Telefonum ', { ham: '0532 111 22 33', maske: '[TELEFON]' }, '. ',
      { ham: 'Bağdat Cad. No: 15, Kadıköy', maske: '[ADRES]' }, ' adresine gelen lavanta sabunu kırık çıktı. Ödemeyi ', { ham: '4543 •••• 1234', maske: '[KART]' }, ' kartımla yaptım. Ne yapabilirsiniz?',
    ] },
    { id: 'cevap-istek', tur: 'istek', ust: 'Maskeli metinle cevap', arac: 'Claude · Köpük Atölyesi projesi', kucuk: true, metin: CEVAP_ISTEK },
    { id: 'izin-hatirla', tur: 'madde', ust: 'Ayarlar ve bağlayıcılar', baslik: 'Üç ayarı hatırla', maddeler: [
      { ikon: 'settings', metin: '**Eğitime katkı ayarı:** ChatGPT ve Claude\'da kapat (Modül 2).' },
      { ikon: 'plug', metin: '**Bağlayıcılar:** Gmail ya da Drive bağlıysa müşteri bilgisi de erişilebilir; sadece gerekeni bağla (Modül 11).' },
      { ikon: 'folder-lock', metin: '**Cowork:** Müşteri dosyalarının olduğu klasörü paylaşma.' },
    ] },
    // 13.2
    { id: 'b132', tur: 'bolum', no: '13.2', baslik: 'KVKK: müşteri bilgilerini korumak', sure: 7 },
    { id: 'kvkk-temel', tur: 'kartlar', ust: '6698 sayılı KVKK', baslik: 'Altı temel kavram', sutun: 3, sik: true, kartlar: [
      { ikon: 'user', baslik: 'Kişisel veri', metin: 'Bir kişiyi tanıtan her bilgi: ad, telefon, adres, fotoğraf, ses' },
      { ikon: 'briefcase', baslik: 'Veri sorumlusu', metin: 'Müşteri bilgisini toplayan: yani sen' },
      { ikon: 'info', baslik: 'Aydınlatma', metin: 'Neyi, ne için, ne kadar süre tuttuğunu söylemek' },
      { ikon: 'circle-check', baslik: 'Açık rıza', metin: 'Gerektiğinde ayrı, özgür ve bilgilendirilmiş onay' },
      { ikon: 'lock', baslik: 'Güvenlik', metin: 'Bilgiye sadece gereken kişi ulaşır' },
      { ikon: 'trash-2', baslik: 'Silme', metin: 'Amaç bitince ya da müşteri isteyince' },
    ] },
    { id: 'kvkk-durum', tur: 'tablo', ust: 'Günlük işlerde KVKK', baslik: 'Hangi durumda ne yapmalı?', sik: true, basliklar: ['Durum', 'Ne yapmalı?'], satirlar: [
      ['Kargo için adres alıyorsun', 'Aydınlatma metni; adresi sadece kargo için kullan'],
      ['Kampanya mesajı atacaksın', 'Önceden onay al ve İYS\'ye kaydet'],
      ['Müşteri listesini yapay zekâya vereceksin', 'Önce adları ve iletişim bilgilerini çıkar'],
      ['Müşteri fotoğrafını paylaşacaksın', 'Yazılı izin al (Modül 10)'],
      ['Müşteri bilgilerinin silinmesini istedi', 'Sil ve en geç 30 gün içinde cevap ver'],
    ] },
    { id: 'yurt-disi', tur: 'alinti', zemin: 'koyu', ust: 'KVKK\'nın üretken yapay zekâ rehberi', metin: 'Müşteri bilgisini yapay zekâya yüklemek\n__yurt dışına aktarım__ sayılabilir.', alt: 'Araçların çoğunun sunucusu yurt dışında. En güvenli yol: kişisel bilgiyi hiç yüklememek.' },
    { id: 'iys', tur: 'akis', ust: 'Kampanya mesajı: SMS, e-posta, WhatsApp', baslik: 'İleti Yönetim Sistemi (İYS)', adimlar: [
      { ikon: 'square', baslik: 'Onay al', metin: 'Ayrı ve işaretlenmemiş kutu' },
      { ikon: 'upload', baslik: 'İYS\'ye kaydet', metin: 'Onayı sisteme yükle' },
      { ikon: 'send', baslik: 'Gönder', metin: 'Sadece onaylılara' },
      { ikon: 'ban', baslik: 'Rete uy', metin: 'Her mesajda ret yolu' },
    ], not: 'Sipariş ve kargo bilgilendirmesi ticari ileti değildir; indirim ve kampanya duyurusu ticari iletidir.' },
    // 13.3
    { id: 'b133', tur: 'bolum', no: '13.3', baslik: 'Telif: görsel, müzik, ses, yüz ve logo', sure: 9 },
    { id: 'telif-tablo', tur: 'tablo', ust: 'Başkasına ait olan', baslik: 'Neyi kullanabilirim?', sik: true, basliklar: ['', 'Kullanma', 'Güvenli yol'], satirlar: [
      ['Görsel', 'İnternette bulduğun görsel', 'Kendi ürettiğin ya da lisanslı görsel'],
      ['Müzik', 'Popüler şarkılar', 'Suno (ücretli), Instagram\'ın ticari ses koleksiyonu'],
      ['Yazı tipi', 'Lisansı belirsiz yazı tipi', 'Google Fonts, Canva yazı tipleri'],
      ['Araç çıktısı', 'Ücretsiz paketle satış içeriği', 'Ticari kullanım hakkı olan paket'],
    ] },
    { id: 'ses-yuz', tur: 'karsilastir', ust: 'Ses ve yüz', baslik: 'Kimin sesi, kimin yüzü?', orta: 'vs',
      sol: { ikon: 'circle-check', baslik: 'İzinli', maddeler: ['Kendi sesin ve yüzün', 'Yazılı izin veren kişi', 'Aracın hazır sesleri ve avatarları', 'Maskotun Baloncuk'] },
      sag: { ikon: 'ban', baslik: 'İzinsiz', isaret: 'x', maddeler: ['Ünlü bir kişinin sesi ya da yüzü', 'İzin vermemiş müşteri ya da çalışan', '"Şu ünlünün sesiyle" istekleri', 'Rakip markanın logosu ve ürünü'] } },
    { id: 'unlu', tur: 'alinti', zemin: 'kirmizi', ust: 'Ünlü yüz ve ses', metin: 'Ünlü bir yüz ilgi çeker,\n__dava da çeker.__', alt: 'İzinsiz kullanım kişilik haklarını ve marka haklarını ihlal eder; tazminat ve içerik kaldırma ile sonuçlanabilir.' },
    { id: 'logo-tescil', tur: 'akis', ust: 'Yapay zekâ ile yapılan logo', baslik: 'Tescilden önce dört adım', adimlar: [
      { ikon: 'search', baslik: 'Marka araştırması', metin: 'TÜRKPATENT\'te isim ara' },
      { ikon: 'image', baslik: 'Görsel arama', metin: 'Google Lens ile benzer logo' },
      { ikon: 'file-text', baslik: 'Başvuru', metin: 'TÜRKPATENT; sabun 3. sınıfta' },
      { ikon: 'shield-check', baslik: 'Koru', metin: 'Tescilli marka senin' },
    ], not: 'Yapay zekâ çıktısının telif koruması tartışmalı; markanı korumanın yolu tescil.' },
    // 13.4
    { id: 'b134', tur: 'bolum', no: '13.4', baslik: 'Yapay zekâ etiketi ve reklam kuralları', sure: 7 },
    { id: 'etiket-tablo', tur: 'tablo', ust: 'Platform etiketleri', baslik: 'Gerçekçi yapay zekâ içeriğini etiketle', sik: true, basliklar: ['Platform', 'Nerede?', 'Ne zaman?'], satirlar: [
      ['Instagram, Facebook', 'Paylaşım ekranı → Gelişmiş ayarlar → Yapay zekâ etiketi', 'Gerçek sanılabilecek görsel ve video'],
      ['TikTok', 'Diğer seçenekler → Yapay zekâ ile üretilmiş içerik', 'Gerçekçi görüntü ve ses'],
      ['YouTube', 'Studio → Değiştirilmiş ya da sentetik içerik → Evet', 'Gerçekte olmamış bir şeyi gerçek gibi gösteriyorsa'],
    ], not: 'Etiket erişimi düşürmez; Instagram etiketsiz gerçekçi içeriği yeni kişilere önermiyor (Aralık 2026).' },
    { id: 'etiket-karar', tur: 'karsilastir', ust: 'Bizim içeriklerimiz', baslik: 'Etiket gerekir mi?', orta: 'vs', sagVurgu: false,
      sol: { ikon: 'tag', baslik: 'Etiketle', maddeler: ['Gerçekçi yapay zekâ ürün fotoğrafı', 'Gerçek kişi gibi görünen avatar', 'Gerçekçi mekân videosu'] },
      sag: { ikon: 'smile', baslik: 'Genelde gerekmez', maddeler: ['Çizgi film tarzı Baloncuk', 'Renk düzeltme, arka plan temizleme', 'Altyazı, yazı animasyonu'] } },
    { id: 'reklam-kural', tur: 'madde', ust: 'Reklam kuralları', baslik: 'Dört yasak', maddeler: [
      { ikon: 'eye-off', metin: '**Ürünü olduğundan farklı gösterme:** renk, boyut, içerik. "Temsilîdir" notu kurtarmaz.' },
      { ikon: 'flask-conical', metin: '**Sağlık iddiası yok:** Sabun "tedavi etmez", "iyileştirmez".' },
      { ikon: 'message-square', metin: '**Sahte yorum yok:** 1 Ağustos 2026\'dan beri açıkça yasak (Modül 10).' },
      { ikon: 'megaphone', metin: '**Reklamı gizleme:** İşbirliğinde "#reklam" ve ücretli ortaklık etiketi.' },
    ] },
    { id: 'turkiye', tur: 'alinti', zemin: 'koyu', ust: 'Türkiye\'de durum (Aralık 2026)', metin: 'Genel etiket zorunluluğu yok;\n__deepfake düzenlemesi yolda.__', alt: 'Meclis\'teki teklif ve yargı paketi, gerçek kişi taklidine etiket ve ceza getirmeyi amaçlıyor. AB\'de şeffaflık kuralları 2 Ağustos 2026\'da başladı.' },
    { id: 'kontrol-istek', tur: 'istek', ust: 'Paylaşım öncesi kontrol listesi', arac: 'Claude · Köpük Atölyesi projesi talimatı', kucuk: true, metin: KONTROL_LISTESI },
    // 13.5
    { id: 'b135', tur: 'bolum', no: '13.5', baslik: 'Maliyet: aylık bütçe ve araç seçimi', sure: 6 },
    { id: 'seviye', tur: 'kartlar', ust: 'Üç seviye', baslik: 'Bütçeni işine göre büyüt', sutun: 3, kartlar: [
      { ikon: 'gift', baslik: 'Başlangıç', metin: 'Ücretsiz paketlerle dene; satış içeriği üretme' },
      { ikon: 'briefcase', baslik: 'Çekirdek stüdyo', metin: 'Bir beyin (ChatGPT ya da Claude), Canva Pro, bir ses ve bir video aracı', vurgu: true },
      { ikon: 'calendar', baslik: 'Yoğun ay', metin: 'Kampanya ayında müzik, kurgu, site ve kalite araçlarını ekle' },
    ], not: 'Çekirdek stüdyo Aralık 2026\'da ayda yaklaşık 50-70 $.' },
    { id: 'tasarruf', tur: 'madde', ust: 'Tasarruf', baslik: 'Beş kural', maddeler: [
      { ikon: 'repeat', metin: '**Aç-kapa:** Aylık paket al; işin bitince iptal et.' },
      { ikon: 'brain', metin: '**Tek beyin:** ChatGPT ve Claude\'dan birinin ücretlisi çoğu zaman yeter.' },
      { ikon: 'calendar-x', metin: '**Krediler yanar:** Ay sonunda kalan krediyi kullan ya da paketi küçült.' },
      { ikon: 'stamp', metin: '**Ticari hak:** Satış yapıyorsan ücretsiz paket yetmez.' },
      { ikon: 'percent', metin: '**Yıllık ödeme:** Ancak üç ay kullandıktan sonra.' },
    ] },
    { id: 'butce-istek', tur: 'istek', ust: 'Bütçeni hesaplat', arac: 'Claude · web araması açık', kucuk: true, metin: BUTCE_ISTEK },
    { id: 'uygulama', tur: 'kartlar', ust: 'Uygulama', baslik: 'Güvenli ve hesaplı çalış', sutun: 3, kartlar: [
      { ikon: 'list-checks', baslik: 'Kontrol listesi', metin: 'Projene ekle; her paylaşımdan önce "kontrol et"' },
      { ikon: 'square', baslik: 'Onay kutusu', metin: 'Sitene ve sipariş formuna İYS onayı' },
      { ikon: 'wallet', baslik: 'Bütçe', metin: 'Normal ay ve yoğun ay tablosu' },
    ] },
    { id: 'ozet', tur: 'madde', ust: 'Modül 13 özeti', baslik: 'Neler öğrendik?', kucuk: true, maddeler: [
      { ikon: 'shield-check', metin: '**Önce maskele:** Kişisel bilgi yapay zekâya gitmez.' },
      { ikon: 'lock', metin: '**KVKK ve İYS:** Aydınlat, onay al, kaydet, silmeyi bil.' },
      { ikon: 'copyright', metin: '**Telif ve kişilik hakları:** İzinli görsel, müzik, ses ve yüz.' },
      { ikon: 'search', metin: '**Logo:** Tescilden önce benzerlik araştırması.' },
      { ikon: 'tag', metin: '**Etiket ve reklam:** Gerçekçi yapay zekâ içeriği etiketlenir; yanıltma yok.' },
      { ikon: 'wallet', metin: '**Bütçe:** Çekirdek stüdyo, yoğun ayda aç-kapa.' },
    ] },
    { id: 'kapanis', tur: 'alinti', zemin: 'kirmizi', ust: 'Eğitimin sonu', metin: 'Artık tek kişilik bir\n__stüdyosun.__', alt: 'Fikir, tasarım, animasyon, video, ses, satış, otomasyon ve site: hepsi senin elinde.' },
  ],
  dersler: [
    {
      no: '13.1', baslik: 'Yapay zekâya ne verilir, ne verilmez?', sure: 6, araclar: 'Claude',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `Son modüle hoş geldin. On iki modül boyunca çok şey ürettik. Şimdi bu üretimi güvenli ve yasal hâle getiriyoruz.`,
          `Bu modül seni korkutmak için değil. Birkaç basit alışkanlıkla hem müşterini hem markanı korursun.`,
        ]],
        ['goster', 'b131'],
        ['goster', 'ver-verme'],
        ['soyle', [
          `Sohbet kutusuna bir şey yazmadan önce kendine sor: Bu bilgi yapay zekâya gitmeli mi?`,
          `Soldakiler verilebilir: Ürün bilgilerin, fiyatların, marka sesin, renklerin ve logon; kendi çektiğin fotoğraflar; kişisel bilgileri çıkarılmış müşteri yorumları.`,
          `Sağdakiler verilmez: Müşterinin adı, telefonu, adresi, kimlik numarası; kart bilgisi, IBAN, şifre; sağlık bilgisi ve müşteri listenin tamamı.`,
        ]],
        ['goster', 'maske'],
        ['soyle', [
          `Peki bir müşteri mesajına cevap yazdırmak istiyorsan? Çözüm basit: önce maskele. Bu mesajda dört kişisel bilgi var.`,
          `[>] Müşterinin adı. Yerine köşeli parantez içinde "müşteri" yazıyoruz.`,
          `[>] Telefonu. "Telefon" yazıyoruz.`,
          `[>] Adresi. "Adres" yazıyoruz.`,
          `[>] Ve kart bilgisi. "Kart" yazıyoruz.`,
          `Yapay zekânın iyi bir cevap yazmak için bu bilgilerin hiçbirine ihtiyacı yok. Ne olduğunu bilmesi yeterli: sabun kırık gelmiş.`,
        ]],
        ['goster', 'cevap-istek'],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `Projede **Yeni sohbet** aç; maskeli isteği yapıştır, **Enter**.`,
          `Cevabı sesli oku; köşeli parantezlerin yerinde kaldığını göster.`,
        ], istek: CEVAP_ISTEK }],
        ['soyle', `Claude özür dileyen, yenisini göndereceğimizi söyleyen sıcak bir cevap yazdı. Köşeli parantezler yerinde duruyor. Cevabı WhatsApp'a kopyalarken müşterinin adını kendim yazıyorum. Kişisel bilgi hiçbir zaman yapay zekâya gitmedi.`],
        ['goster', 'izin-hatirla'],
        ['soyle', [
          `Bir de üç ayarı hatırla.`,
          `Bir: ChatGPT ve Claude'da sohbetlerinin modelin eğitiminde kullanılmasını sağlayan ayarı Modül 2'de kapatmıştık. Kapalı olduğundan emin ol.`,
          `İki: Bağlayıcılar. Gmail ya da Drive bağlıysa yapay zekâ oradaki müşteri e-postalarına ve dosyalarına da ulaşabilir. Sadece gerekeni bağla.`,
          `Üç: Cowork'te müşteri bilgilerinin olduğu bir klasörü paylaşma.`,
        ]],
        ['sonuc', `Maskelenmiş müşteri mesajıyla Claude'a yazdırılmış WhatsApp cevabı; ver-verme listesi.`],
      ],
    },
    {
      no: '13.2', baslik: 'KVKK: müşteri bilgilerini korumak', sure: 7, araclar: 'Sunum',
      akis: [
        ['goster', 'b132'],
        ['goster', 'kvkk-temel'],
        ['soyle', [
          `Türkiye'de müşteri bilgilerini 6698 sayılı Kişisel Verilerin Korunması Kanunu, kısaca KVKK korur. Altı kavramı bilmen yeterli.`,
          `Bir: Kişisel veri. Bir kişiyi tanıtan her bilgi: ad, telefon, adres, e-posta, fotoğraf, hatta ses.`,
          `İki: Veri sorumlusu. Bu bilgileri toplayan kişi; yani sen. Küçük bir atölye olsan da sorumluluk sende.`,
          `Üç: Aydınlatma. Müşteriye hangi bilgisini, ne için ve ne kadar süre tuttuğunu söylemek. Sitende bir aydınlatma metni bulunmalı.`,
          `Dört: Açık rıza. Bazı işler için müşterinin ayrı, özgür ve bilgilendirilmiş onayı gerekir.`,
          `Beş: Güvenlik. Müşteri bilgisine sadece gereken kişi ulaşmalı; telefonundaki müşteri listesini herkesle paylaşma.`,
          `Altı: Silme. Amaç bitince ya da müşteri istediğinde bilgiyi silersin.`,
        ]],
        ['goster', 'kvkk-durum'],
        ['soyle', [
          `Günlük işlerden beş örnek.`,
          `Kargo için adres alıyorsun: Aydınlatma metnin olsun; adresi sadece kargo için kullan.`,
          `Kampanya mesajı atacaksın: Önceden onay al ve İYS'ye kaydet. Birazdan anlatacağım.`,
          `Müşteri listesini yapay zekâya analiz ettireceksin: Önce adları ve iletişim bilgilerini çıkar.`,
          `Bir müşterinin fotoğrafını paylaşacaksın: Yazılı izin al; Modül 10'da konuşmuştuk.`,
          `Bir müşteri bilgilerinin silinmesini istedi: Sil ve en geç otuz gün içinde cevap ver.`,
        ]],
        ['goster', 'yurt-disi'],
        ['soyle', [
          `Bir önemli nokta daha. Kişisel Verileri Koruma Kurumu, üretken yapay zekâ için bir rehber yayımladı. Rehbere göre kişisel veriyi yurt dışında çalışan bir yapay zekâ aracına yüklemek, yurt dışına veri aktarımı sayılabilir. Bunun ayrı kuralları var.`,
          `Kullandığımız araçların çoğunun sunucusu yurt dışında. En kolay ve en güvenli yol: Kişisel bilgiyi hiç yüklememek. Az önce yaptığımız gibi maskelemek.`,
        ]],
        ['goster', 'iys'],
        ['soyle', [
          `Şimdi kampanya mesajları. SMS, e-posta ya da WhatsApp ile indirim ve kampanya duyurusu göndermek ticari elektronik iletidir. Bunun için İleti Yönetim Sistemi, kısaca İYS kuralları var. Dört adım.`,
          `Bir: Onay al. Sitende ya da sipariş formunda ayrı ve işaretlenmemiş bir kutu olsun: "Kampanyalardan haberdar olmak istiyorum." Kutuyu müşteri kendisi işaretlemeli.`,
          `İki: Onayı İYS'ye kaydet. İşletmeni İYS'ye kaydedip onayları sisteme yüklersin.`,
          `Üç: Sadece onay verenlere gönder.`,
          `Dört: Rete uy. Her mesajda listeden çıkma yolu olsun; ret gelirse bir daha gönderme.`,
          `Sipariş ve kargo bilgilendirmesi ticari ileti değildir; "kargon yola çıktı" mesajı için onay gerekmez. Ama "yüzde on beş indirim başladı" mesajı ticari iletidir.`,
        ]],
        ['sonuc', `KVKK'nın altı temel kavramı, günlük işlerde KVKK tablosu ve İYS'nin dört adımı.`],
        ['dikkat', [
          `Bu ders hukuki bilgi verir, danışmanlık değildir. İşletmeye özel durumlar için avukata ya da mali müşavire danışılmalı.`,
          `İYS'de esnaf ve tacirlere gönderilen iletiler ile WhatsApp iletileri için ayrıntılı kurallar ve cezalar değişebiliyor; çekim günü iys.org.tr üzerinden kontrol et. [KONTROL ET]`,
        ]],
      ],
    },
    {
      no: '13.3', baslik: 'Telif: görsel, müzik, ses, yüz ve logo', sure: 9, araclar: 'TÜRKPATENT, Google Lens',
      akis: [
        ['goster', 'b133'],
        ['goster', 'telif-tablo'],
        ['soyle', [
          `Telif kuralı basit: Başkasının emeğini izinsiz kullanamazsın. Dört alana bakalım.`,
          `Görsel: İnternette bulduğun bir görsel, sahibinin izni olmadan senin değildir. Kendi ürettiğin ya da lisanslı görsel kullan.`,
          `Müzik: Popüler şarkıları satış videonda kullanamazsın. Suno'nun ücretli paketiyle ürettiğin müzik ya da Instagram'ın işletme hesaplarına açık ticari ses koleksiyonu güvenli.`,
          `Yazı tipi: Her yazı tipi ticari kullanıma açık değil. Google Fonts'taki ve Canva'daki yazı tipleri güvenli.`,
          `Araç çıktısı: Modül 2'den beri söylüyoruz: Ücretsiz paketlerin çoğunda ticari kullanım hakkı yok. Satış içeriğini ticari hakkı olan paketle üret.`,
        ]],
        ['goster', 'ses-yuz'],
        ['soyle', [
          `Ses ve yüzde kural daha da net.`,
          `Soldakiler izinli: Kendi sesin ve yüzün; yazılı izin veren bir kişi; aracın hazır sesleri ve avatarları; ve tabii ki kendi maskotun Baloncuk.`,
          `Sağdakiler izinsiz: Ünlü bir kişinin sesi ya da yüzü; izin vermemiş bir müşteri ya da çalışan; "şu ünlünün sesiyle konuş" gibi istekler; rakip markanın logosu ve ürünü.`,
          `Ses klonlamada da aynı kural geçerli: Sadece kendi sesini ya da izin veren kişinin sesini klonla. ElevenLabs gibi araçlar zaten bunu doğrulamanı istiyor.`,
        ]],
        ['goster', 'unlu'],
        ['soyle', [
          `Ünlü bir yüz ilgi çeker, dava da çeker. Bir ünlünün yüzünü ya da sesini yapay zekâyla taklit edip ürününü tanıtmak, kişilik haklarını ihlal eder. Rakip markanın logosunu ya da adını kullanmak da marka hakkı ihlalidir.`,
          `Sonuç tazminat, içeriğin kaldırılması ve en önemlisi itibar kaybı olabilir. Kendi maskotun, kendi yüzün ve izinli kişilerle çalış.`,
        ]],
        ['goster', 'logo-tescil'],
        ['soyle', [
          `Son olarak logo. Modül 4'te logomuzu yapay zekâyla yaptık. Yapay zekâ çıktılarının telif koruması dünyada hâlâ tartışmalı. Markanı korumanın en sağlam yolu marka tescili. Ama önce dört adım.`,
          `Bir: Marka araştırması. TÜRKPATENT'te markanın adını ara; benzer bir tescil var mı?`,
          `İki: Görsel arama. Logonu Google Lens ile ara; benzer bir logo çıkıyor mu?`,
          `Üç: Başvuru. TÜRKPATENT'e başvurursun. Sabun ve kozmetik üçüncü sınıfta yer alıyor.`,
          `Dört: Koru. Tescil edildiğinde marka senindir; başkası aynı adı ve logoyu kullanamaz.`,
        ]],
        ['yap', { ekran: 'turkpatent.gov.tr ve Google Lens', adimlar: [
          `TÜRKPATENT ana sayfasında **Marka Araştırma** bölümünü aç; **Köpük Atölyesi** yaz → **Sorgula**. [KONTROL ET]`,
          `Sonuçları göster; benzer adlı başvuru ve tescil var mı, hangi sınıflarda, oku.`,
          `Google'da kamera simgesiyle **Google Lens**'i aç; **kopuk-logo.png** dosyasını yükle; benzer görselleri göster.`,
        ] }],
        ['dal', [
          { kosul: 'Benzer kayıt yoksa:', soyle: `"Köpük Atölyesi" için üçüncü sınıfta benzer bir kayıt çıkmadı; Google Lens de benzer bir logo bulmadı. Başvuru için iyi bir işaret. Yine de başvurudan önce bir marka vekiline danışmanı öneririm.` },
          { kosul: 'Benzer kayıt varsa:', soyle: `Benzer bir isim çıktı. Bu yüzden araştırıyoruz: Logoyu bastırmadan, ambalaja koymadan önce öğrenmek, sonradan değiştirmekten çok daha ucuz. Adı ya da logoyu farklılaştırmayı düşünürüm.` },
        ]],
        ['sonuc', `Telif ve kişilik hakları kuralları; TÜRKPATENT'te marka araştırması ve Google Lens ile logo benzerlik kontrolü.`],
        ['dikkat', [
          `TÜRKPATENT araştırma ekranı e-Devlet girişi isteyebilir; menü adları değişebilir. [KONTROL ET]`,
          `Hazırlıkta logo dosyası olarak Modül 4'te kaydedilen logo dosyasını kullan; dosya adı farklıysa ona göre söyle.`,
        ]],
      ],
    },
    {
      no: '13.4', baslik: 'Yapay zekâ etiketi ve reklam kuralları', sure: 7, araclar: 'Instagram, Claude',
      akis: [
        ['goster', 'b134'],
        ['goster', 'etiket-tablo'],
        ['soyle', [
          `Platformlar, gerçek sanılabilecek yapay zekâ içeriğinin etiketlenmesini istiyor. Üç platform, üç yer.`,
          `Instagram ve Facebook'ta paylaşım ekranında Gelişmiş ayarlar'dan yapay zekâ etiketini açarsın. Gerçek sanılabilecek görsel ve videolar için.`,
          `TikTok'ta Diğer seçenekler'den "yapay zekâ ile üretilmiş içerik" seçeneğini açarsın.`,
          `YouTube'da Studio'da yüklerken "değiştirilmiş ya da sentetik içerik" sorusuna evet dersin.`,
          `Etiket erişimini düşürmüyor. Tersine, Instagram Aralık 2026'dan beri etiketlenmemiş gerçekçi yapay zekâ içeriklerini yeni kişilere önermiyor.`,
        ]],
        ['yap', { ekran: 'Instagram (telefon)', adimlar: [
          `Taslak Reels'in paylaşım ekranında aşağı kaydır → **Gelişmiş ayarlar**. [KONTROL ET]`,
          `**Yapay zekâ etiketi ekle** (AI label) seçeneğini göster ve aç; sonra paylaşmadan çık.`,
        ] }],
        ['goster', 'etiket-karar'],
        ['soyle', [
          `Peki bizim içeriklerimizde etiket gerekir mi?`,
          `Soldakiler etiketlenmeli: Gerçek fotoğraf sanılabilecek yapay zekâ ürün görselleri, gerçek bir insan gibi görünen avatarlar, gerçekçi mekân videoları.`,
          `Sağdakiler genelde etiket gerektirmez: Çizgi film tarzındaki Baloncuk'u kimse gerçek sanmaz. Renk düzeltme, arka plan temizleme, altyazı ve yazı animasyonu da gündelik düzenlemedir.`,
          `Kararsız kaldıysan etiketle. Dürüstlük güven kazandırır.`,
        ]],
        ['goster', 'reklam-kural'],
        ['soyle', [
          `Yapay zekâ ne kadar güzel görsel üretirse üretsin, reklam kuralları değişmiyor. Dört yasak.`,
          `Bir: Ürünü olduğundan farklı gösterme. Rengi, boyutu, içeriği gerçekteki gibi olmalı. Altına "görseller temsilîdir" yazmak yanıltıcı bir görseli meşru kılmaz.`,
          `İki: Sağlık iddiası yok. Sabun ve kozmetik ürünler "tedavi eder", "iyileştirir", "egzamaya iyi gelir" diye tanıtılamaz.`,
          `Üç: Sahte yorum yok. Bir Ağustos 2026'dan beri açıkça yasak; Modül 10'da konuştuk.`,
          `Dört: Reklamı gizleme. Bir içerik üreticisiyle çalışıyorsan ya da ona hediye ürün gönderdiysen, paylaşımda "reklam" ya da "işbirliği" ifadesi ve platformun ücretli ortaklık etiketi olmalı.`,
        ]],
        ['goster', 'turkiye'],
        ['soyle', [
          `Türkiye'de durum ne? Aralık 2026 itibarıyla yapay zekâ içeriğini genel olarak etiketlemeyi zorunlu kılan bir kanun yürürlükte değil. Ama gerçek kişileri taklit eden deepfake içeriklere etiket ve ceza getirmesi beklenen düzenlemeler Meclis'in gündeminde. Avrupa Birliği'nde ise şeffaflık kuralları iki Ağustos 2026'da başladı.`,
          `Yani kurallar sıkılaşıyor. Bugünden doğru alışkanlığı edinen, yarın hiçbir şeyi değiştirmek zorunda kalmaz.`,
        ]],
        ['goster', 'kontrol-istek'],
        ['soyle', `Şimdi bu modülün uygulamasını yapalım: Paylaşım öncesi kontrol listesi. Bu on soruyu Claude projemizin talimatlarına ekleyeceğim. Böylece her taslakta "kontrol et" demem yetecek.`],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `Proje sayfasında **Talimatlar**'ı (Instructions) aç; mevcut talimatların altına kontrol listesini yapıştır → **Kaydet**. [KONTROL ET]`,
          `Projede **Yeni sohbet** aç; Modül 10'daki Anneler Günü gönderi metnini yapıştır ve altına **kontrol et** yaz, **Enter**.`,
          `On sorunun cevaplarını ve düzeltme listesini göster.`,
        ], istek: KONTROL_LISTESI }],
        ['dal', [
          { kosul: 'Liste sorun bulduysa:', soyle: `Claude iki şey yakaladı: Görselin gerçekçi bir yapay zekâ görseli olduğu için etiketlenmesi gerektiğini ve indirim için eski fiyatın son otuz günün en düşük fiyatı olduğunu kontrol etmemi söyledi. Paylaşmadan önce ikisini de hallediyorum.` },
          { kosul: 'Her şey yolundaysa:', soyle: `On sorunun hepsi temiz. Ama Claude birkaçında "emin değilim" dedi; mesela müşteri fotoğrafının iznini bilemez. "Emin değilim" yazan her soruyu kendim kontrol ediyorum.` },
        ]],
        ['sonuc', `Instagram'da yapay zekâ etiketi ayarı; Claude projesine eklenmiş 10 soruluk paylaşım öncesi kontrol listesi ve ilk kontrol sonucu.`],
        ['dikkat', [
          `Platformların etiket menüleri sık değişir; Instagram'da etiket seçeneği her hesapta aynı yerde olmayabilir. [KONTROL ET]`,
          `Türkiye'deki deepfake ve yapay zekâ düzenlemeleri kayıt gününe kadar değişmiş olabilir; Resmî Gazete'yi kontrol et. [KONTROL ET]`,
        ]],
      ],
    },
    {
      no: '13.5', baslik: 'Maliyet: aylık bütçe ve araç seçimi', sure: 6, araclar: 'Claude',
      akis: [
        ['goster', 'b135'],
        ['goster', 'seviye'],
        ['soyle', [
          `Son konu para. Bu eğitimde yirmiye yakın araç gördük. Hepsine aynı anda abone olmana gerek yok. Bütçeni işine göre üç seviyede büyüt.`,
          `Bir: Başlangıç. Ücretsiz paketlerle araçları dene, yöntemi öğren. Ama satış içeriğini ücretsiz paketle üretme; ticari hakkı yok.`,
          `İki: Çekirdek stüdyo. Bir beyin, yani ChatGPT ya da Claude'un ücretli paketi; Canva Pro; bir ses aracı ve bir video aracı. Bugün ayda yaklaşık elli ile yetmiş dolar.`,
          `Üç: Yoğun ay. Anneler Günü ya da yılbaşı gibi kampanya aylarında müzik, kurgu, site ve kalite yükseltme araçlarını ekle; ay bitince kapat.`,
        ]],
        ['goster', 'tasarruf'],
        ['soyle', [
          `Tasarruf için beş kural.`,
          `Bir: Aç-kapa. Aylık paket al; işin bitince iptal et. Abonelikler unutulunca para yer.`,
          `İki: Tek beyin. ChatGPT ve Claude'un ikisine birden ücret ödemek çoğu zaman gerekmez; birini ücretli, diğerini ücretsiz kullan.`,
          `Üç: Krediler yanar. Video ve ses araçlarında kalan krediler genelde ay sonunda silinir. Ayın sonuna doğru üretimini planla ya da paketi küçült.`,
          `Dört: Ticari hak. Satış yapıyorsan ücretsiz paket yetmez; bu en pahalı tasarruf olur.`,
          `Beş: Yıllık ödeme indirimli ama ancak bir aracı üç ay boyunca gerçekten kullandıktan sonra yıllığa geç.`,
        ]],
        ['goster', 'butce-istek'],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `Projede **Yeni sohbet** aç; araç menüsünden **web aramasının** açık olduğunu göster. [KONTROL ET]`,
          `İsteği yapıştır, **Enter**.`,
          `Gelen tabloyu göster; normal ay ve yoğun ay toplamlarını oku; bir fiyatı resmî sayfadan aç ve karşılaştır.`,
        ], istek: BUTCE_ISTEK }],
        ['dal', [
          { kosul: 'Tablo anlaşılırsa:', soyle: `Claude normal ay için dört araç, yoğun ay için yedi araç önerdi; ücretsiz paketi ticari hak vermeyenleri de işaretledi. Normal ayda bütçemin altında kalıyorum; yoğun aylarda biraz aşıyorum ama yıllık toplam hedefimde. Fiyatlardan birini resmî sayfadan kontrol ettim; doğru.` },
          { kosul: 'Fiyat yanlışsa:', soyle: `Bir aracın fiyatı resmî sayfadakinden farklı. Fiyatlar sık değişiyor; yapay zekânın bulduğu her fiyatı resmî sayfadan kontrol et. Claude'a doğru fiyatı yazıp tabloyu güncellemesini istiyorum.` },
        ]],
        ['goster', 'uygulama'],
        ['soyle', `Bu modülün uygulaması: Kontrol listesini kendi projene ekle ve her paylaşımdan önce kullan. Sitene ve sipariş formuna ayrı bir kampanya onayı kutusu koy. Ve kendi normal ay ve yoğun ay bütçe tablonu hazırla.`],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. Kişisel bilgiyi yapay zekâya vermiyoruz; gerekiyorsa önce maskeliyoruz. KVKK'ya göre müşteriyi aydınlatıyor, kampanya mesajı için onay alıp İYS'ye kaydediyoruz.`,
          `Başkasının görselini, müziğini, sesini ve yüzünü izinsiz kullanmıyoruz; logomuzu tescilden önce araştırıyoruz. Gerçekçi yapay zekâ içeriğini etiketliyor, ürünü olduğundan farklı göstermiyor, sağlık iddiası yazmıyoruz. Ve bütçemizi işimize göre büyütüyoruz.`,
        ]],
        ['goster', 'kapanis'],
        ['soyle', [
          `Ve eğitimin sonuna geldik.`,
          `Yolculuğumuza yapay zekânın ne olduğunu anlamakla başladık. Prompt yazmayı öğrendik, Köpük Atölyesi'ne bir kimlik ve Baloncuk'u kazandırdık. Görseller, sosyal medya tasarımları, animasyonlar ve sesli, müzikli bir video ürettik. Ürünlerimizi pazaryerine hazırladık, işleri otomatiğe bağladık, bir site kurup yayınladık. Ve bunların hepsini güvenli ve yasal yapmayı öğrendik.`,
          `Artık tek kişilik bir stüdyosun. Eskiden bir ekibin haftalarca yaptığı işi sen birkaç saatte yapabilirsin. Ama unutma: Araçlar değişir, yöntem kalır. Fikir senin, karar senin, onay senin.`,
          `Şimdi kendi markana dön ve bu hafta bir içerik üret, paylaş ve sonucunu ölç. Yolun açık olsun.`,
        ]],
        ['sonuc', `Claude ile hazırlanmış normal ay ve yoğun ay araç bütçesi tablosu; eğitimin kapanışı.`],
        ['dikkat', `Araç fiyatları, paketler ve kur sık değişiyor; slayttaki "yaklaşık 50-70 $" ifadesini çekim günü kontrol et. Fiyatlara vergi eklenebilir. [KONTROL ET]`],
      ],
    },
  ],
  kaynaklar: [
    `KVKK: [[Kişisel Verileri Koruma Kurumu|https://www.kvkk.gov.tr]] (6698 sayılı Kanun ve "Üretken Yapay Zekâ ve Kişisel Verilerin Korunması Rehberi"). İkincil özet: [[KVKK yapay zekâ rehberi, 15 soru|https://runelab.ai/blog/post/kvkk-yapay-zeka-rehberi]].`,
    `İYS: [[İleti Yönetim Sistemi|https://iys.org.tr]]. İkincil özet: [[İYS ticari ileti onayı 2026|https://legalitify.com/blog/iys-ticari-ileti-onay]].`,
    `Marka araştırması ve tescil: [[TÜRKPATENT|https://www.turkpatent.gov.tr]].`,
    `Platform etiketleri: [[TechCrunch: Instagram etiketsiz yapay zekâ içeriği (Aralık 2026)|https://techcrunch.com/2026/12/02/instagram-cracks-down-on-undisclosed-realistic-ai-generated-content/]], [[YouTube: yapay zekâ etiketleri|https://blog.youtube/news-and-events/improving-ai-labels-viewers-creators/]], [[Metricool: platformlarda etiketleme|https://metricool.com/how-to-label-ai-content/]].`,
    `Türkiye'de yapay zekâ düzenlemesi: [[Türkiye'de yapay zekâ kanunu var mı? (2026)|https://www.aycabolak.av.tr/turkiyede-yapay-zeka-kanunu-var-mi/]], [[13. Yargı Paketi ve deepfake (Kasım 2026)|https://www.ahaber.com.tr/gundem/2026/11/17/yapay-zekayla-uretilen-sahte-goruntulere-ceza-geliyor]].`,
  ],
};
