// Modül 11 — Otomasyon: Yapay Zekâ Senin Yerine Çalışsın (55 dk)
const HAFTALIK_PLAN = `Her pazartesi sabah 09:00'da şunu yap:
Köpük Atölyesi (el yapımı doğal sabun markası, Instagram: @kopukatolyesi) için bu haftanın Instagram içerik planını hazırla.
5 içerik olsun; denge: 1 fayda, 1 ürün, 2 güven, 1 kampanya.
Her içerik için: gün, saat, tür, başlık (kanca), 40 kelimelik metin ve görsel ya da video fikri.
Bu haftaya denk gelen özel bir gün varsa (Anneler Günü gibi) kampanyayı ona göre kur.
Sonunda tek satırlık bir "bu haftanın odağı" yaz.`;

const COWORK_DUZEN = `Bu klasördeki ürün fotoğraflarını düzenle:
1) Her fotoğrafa bak; hangi ürün olduğunu anla (lavanta, defne, zeytinyağlı ya da hediye kutusu).
2) Fotoğrafları "urun-adi-01.jpg" biçiminde yeniden adlandır.
3) Her ürün için ayrı bir klasör aç ve fotoğrafları oraya taşı.
4) Bulanık ya da çok karanlık fotoğrafları "elenecek" klasörüne koy.
5) Her iyi fotoğrafın 1080×1350 (4:5) kırpılmış bir kopyasını "instagram" klasörüne kaydet.
Hiçbir dosyayı silme. Başlamadan önce planını göster ve onayımı bekle. Sonunda yaptıklarını bir tabloda özetle.`;

const EXCEL_ISTEK = `Bu klasördeki "urunler.xlsx" dosyasını aç. Her ürün için şunları yaz ve aynı tabloya yeni sütunlar olarak ekle:
- Gönderi başlığı (en fazla 6 kelime, kanca)
- Instagram metni (en fazla 40 kelime, sıcak ve samimi)
- Hikâye metni (en fazla 8 kelime)
- 3 etiket
Proje dosyalarındaki marka sesini kullan; sağlık iddiası yazma.
Sonucu "icerik.xlsx" adıyla kaydet ve bana ilk iki satırı göster.`;

const TAKVIM_ISTEK = `Bu haftanın içerik planını Google Takvimime ekle:
- Her içerik için ayrı bir etkinlik, saat 19:00, 30 dakika.
- Başlık: "İçerik: [tür] – [başlık]" (örnek: "İçerik: Güven – Paketleme videosu").
- Açıklamaya gönderi metnini ve görsel fikrini yaz.
Eklemeden önce listeyi göster ve onayımı bekle.`;

const PANO_ISTEK = `Google Takvimimdeki "İçerik:" ile başlayan etkinliklerden canlı bir içerik takvimi panosu yap.
Pano her açıldığında takvimden güncel bilgiyi çeksin.
Göster:
- Bu haftanın 7 günü ve her günün içeriği
- İçerik türü renkli etiketle (ürün, güven, fayda, kampanya)
- Haftanın tür dengesi (kaç ürün, kaç güven…)
- Bir sonraki özel güne kaç gün kaldığı
Marka renklerimizi kullan; sade ve okunaklı olsun.`;

const ANALIZ_ISTEK = `Bu ekran görüntüleri, son 4 haftadaki Instagram gönderilerimin istatistikleri.
1) Erişim, izlenme süresi, gönderme ve kaydetmeye göre en iyi 3 ve en zayıf 3 içeriği bul.
2) En iyilerin ortak özelliklerini çıkar: tür, kanca, süre, paylaşım saati.
3) Gelecek hafta için 3 somut öneri ver.
4) Bu önerileri, her pazartesi çalışan içerik planı görevime eklenecek 3 kısa kural olarak yaz.
Kesin olmayan yorumlarda "tahmin" de.`;

module.exports = {
  kod: 'm11',
  baslik: 'Otomasyon: Yapay Zekâ Senin Yerine Çalışsın',
  ozet: `Otomasyonun tetikleyici, iş ve sonuç mantığı; yapay zekânın bağlayıcılar ve MCP ile diğer uygulamalara bağlanması öğrenilir. Haftalık içerik planı zamanlanmış göreve dönüştürülür; Claude Cowork ile klasördeki fotoğraflar düzenlenir, Excel ürün listesinden toplu içerik üretilir, canlı bir içerik takvimi panosu kurulur. Paylaşımlar Meta Business Suite ve Buffer ile planlanır, sonuçlar ölçülüp yapay zekâya yorumlatılır.`,
  araclar: 'ChatGPT, Claude, Claude Cowork, Google Takvim, Canva, Meta Business Suite, Buffer',
  hazirlik: [
    `**Claude masaüstü uygulaması** kurulu ve ücretli pakette olsun (Cowork ve zamanlanmış görevler ücretli paketlerde). Google Takvim bağlayıcısı Claude'da bağlı olsun. [KONTROL ET]`,
    `Masaüstünde **urun-fotograflari** klasörü olsun: içinde telefondan aktarılmış, adları "IMG_2041.jpg" gibi karışık 10-12 ürün fotoğrafı (biri bulanık, biri karanlık). Bu klasörün bir **yedeğini** ayrıca sakla; ders bitince geri yükleyip tekrar çekebilirsin.`,
    `Masaüstünde **icerik-isleri** klasörü ve içinde **urunler.xlsx** olsun. Sütunlar: Ürün, Fiyat, İçerik, Öne çıkan. Satırlar: Lavanta Sabunu (149 TL), Defne Sabunu (149 TL), Zeytinyağlı Sabun (129 TL), Üçlü Hediye Kutusu (399 TL).`,
    `Canva'da (Pro) kare bir gönderi şablonu hazırla: üstte başlık, ortada metin, altta fiyat alanı. 11.5'te Toplu oluştur ile kullanacaksın. [KONTROL ET]`,
    `Instagram hesabı profesyonel hesap olsun ve bir Facebook sayfasına bağlı olsun; Meta Business Suite'e (business.facebook.com) giriş yapılmış olsun. Son 4 haftanın istatistik ekran görüntülerini önceden al.`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 11', baslik: 'Otomasyon: Yapay Zekâ Senin Yerine Çalışsın', alt: 'Zamanlanmış görevler, klasörde çalışan yapay zekâ, planlama ve ölçme', bilgi: '7 ders · 55 dakika' },
    // 11.1
    { id: 'b111', tur: 'bolum', no: '11.1', baslik: 'Otomasyon nedir?', sure: 7 },
    { id: 'formul', tur: 'akis', ust: '"Şu olunca bunu yap"', baslik: 'Her otomasyon üç parça', adimlar: [
      { ikon: 'zap', baslik: 'Tetikleyici', metin: 'Saat, tarih ya da bir olay' },
      { ikon: 'cpu', baslik: 'İş', metin: 'Yapay zekânın yaptığı' },
      { ikon: 'circle-check', baslik: 'Sonuç', metin: 'Dosya, mesaj, takvim, paylaşım' },
    ] },
    { id: 'ornekler', tur: 'tablo', ust: 'İçerik işlerinden örnekler', baslik: 'Neler otomatik olabilir?', sik: true, basliklar: ['Tetikleyici', 'İş', 'Sonuç'], satirlar: [
      ['Her pazartesi 09:00', 'Haftalık içerik planı', 'Plan sohbette hazır'],
      ['Klasöre yeni fotoğraflar', 'Adlandır, ayır, boyutlandır', 'Düzenli klasörler'],
      ['Excel\'de yeni ürünler', 'Her ürüne metin yaz', 'İçerik tablosu, toplu tasarım'],
      ['Panoyu açtığında', 'Takvimi oku, özetle', 'Güncel içerik panosu'],
      ['Planlanan saat', 'Gönderiyi yayınla', 'Instagram\'da paylaşım'],
    ] },
    { id: 'onay', tur: 'alinti', zemin: 'koyu', ust: 'Altın kural', metin: 'Yapay zekâ hazırlar,\n__sen onaylarsın.__', alt: 'Müşteriye giden, yayınlanan ya da silinen her şeyde son kontrol sende.' },
    { id: 'araclar', tur: 'kartlar', ust: 'Bu modülün araçları', baslik: 'Üç tür otomasyon', sutun: 3, kartlar: [
      { ikon: 'calendar-clock', baslik: 'Zamanlanmış görev', metin: 'ChatGPT ve Claude: belli saatte çalışan istek' },
      { ikon: 'folder-open', baslik: 'Claude Cowork', metin: 'Bilgisayarındaki klasörde çalışan yapay zekâ', vurgu: true },
      { ikon: 'send', baslik: 'Paylaşım planlama', metin: 'Meta Business Suite ve Buffer' },
    ] },
    // 11.2
    { id: 'b112', tur: 'bolum', no: '11.2', baslik: 'Yapay zekâ diğer uygulamalara nasıl bağlanır?', sure: 7 },
    { id: 'baglanti', tur: 'canli', sahne: 'baglanti', ust: 'Bağlayıcılar', baslik: 'Yapay zekâ uygulamalarına bağlanır', merkez: 'Claude', alt: 'MCP', ogeler: [
      { ikon: 'palette', ad: 'Canva', metin: 'Tasarım açar, düzenler' },
      { ikon: 'calendar', ad: 'Google Takvim', metin: 'Etkinlik okur, ekler' },
      { ikon: 'mail', ad: 'Gmail', metin: 'E-posta okur, taslak yazar' },
      { ikon: 'folder-open', ad: 'Google Drive', metin: 'Dosya bulur, okur' },
      { ikon: 'table', ad: 'Excel ve Sheets', metin: 'Tablo okur, yazar' },
      { ikon: 'laptop', ad: 'Bilgisayarın', metin: 'Cowork: izin verdiğin klasör' },
    ] },
    { id: 'usb', tur: 'alinti', zemin: 'koyu', ust: 'MCP nedir?', metin: 'MCP, yapay zekânın\n__USB girişi.__', alt: 'Ortak bir bağlantı standardı: Bir uygulama MCP\'ye uyarsa Claude, ChatGPT ve diğerleri ona aynı yoldan bağlanır.' },
    { id: 'izinler', tur: 'madde', ust: 'Bağlarken', baslik: 'İzinlere dikkat', maddeler: [
      { ikon: 'eye', metin: '**Okuma ve yazma ayrı izinler:** Yazma izni verdiğinde değiştirebilir.' },
      { ikon: 'list-checks', metin: '**Sadece gerekeni bağla;** kullanmadığını kapat.' },
      { ikon: 'hand', metin: '**Önemli işlemlerde onay iste:** göndermek, silmek, yayınlamak.' },
      { ikon: 'unplug', metin: '**Bağlantıyı istediğin an kes:** Ayarlar → Bağlayıcılar.' },
    ] },
    // 11.3
    { id: 'b113', tur: 'bolum', no: '11.3', baslik: 'Zamanlanmış görevler', sure: 8, araclar: 'ChatGPT, Claude' },
    { id: 'gorev-parca', tur: 'kartlar', ust: 'Zamanlanmış görev', baslik: 'Bir görev dört bilgiyle kurulur', sutun: 4, sik: true, kartlar: [
      { ikon: 'clock', baslik: 'Ne zaman?', metin: 'Her pazartesi 09:00' },
      { ikon: 'file-text', baslik: 'Ne yapacak?', metin: 'İstek: haftalık plan' },
      { ikon: 'bell', baslik: 'Nasıl haber verecek?', metin: 'Bildirim, sohbet' },
      { ikon: 'pause', baslik: 'Nasıl durur?', metin: 'Duraklat, değiştir, sil' },
    ] },
    { id: 'haftalik-istek', tur: 'istek', ust: 'Haftalık içerik planı', arac: 'ChatGPT · Zamanlanmış görev', kucuk: true, metin: HAFTALIK_PLAN },
    { id: 'gorev-kosul', tur: 'tablo', ust: 'Nerede, hangi pakette?', baslik: 'ChatGPT ve Claude görevleri', sik: true, basliklar: ['', 'ChatGPT', 'Claude'], satirlar: [
      ['Nereden?', 'Kenar çubuğu → Zamanlanmış', 'Masaüstü uygulaması → Cowork'],
      ['Ücretsiz pakette', 'Günde en fazla bir kez, esnek saat', 'Yok'],
      ['Ücretli pakette', 'Tam saat, daha sık', 'Var; klasörle çalışabilir'],
      ['Dikkat', 'Sohbeti silersen görev durur', 'Klasörlü görevde bilgisayar açık olmalı'],
    ], not: 'Koşullar Aralık 2026; menü adları değişebilir.' },
    // 11.4
    { id: 'b114', tur: 'bolum', no: '11.4', baslik: 'Claude Cowork ile klasördeki fotoğrafları toplu düzenletmek', sure: 8, araclar: 'Claude Cowork' },
    { id: 'cowork', tur: 'kartlar', ust: 'Claude Cowork', baslik: 'Sohbet değil, iş arkadaşı', sutun: 3, kartlar: [
      { ikon: 'folder-open', baslik: 'Klasörde çalışır', metin: 'Sadece izin verdiğin klasörde' },
      { ikon: 'files', baslik: 'Dosyalarla iş yapar', metin: 'Okur, adlandırır, taşır, yeni dosya yazar' },
      { ikon: 'hand', baslik: 'Önce sorar', metin: 'Planını gösterir, onayını bekler', vurgu: true },
    ] },
    { id: 'once-sonra', tur: 'karsilastir', ust: 'Klasör', baslik: 'Önce ve sonra', orta: '→', ortaIkon: 'arrow-right',
      sol: { ikon: 'folder', baslik: 'Önce', isaret: 'x', maddeler: ['IMG_2041.jpg', 'IMG_2042.jpg', 'WhatsApp Image… .jpeg', '12 karışık dosya'] },
      sag: { ikon: 'folder-check', baslik: 'Sonra', maddeler: ['lavanta/ lavanta-01.jpg …', 'defne/ defne-01.jpg …', 'instagram/ 4:5 kopyalar', 'elenecek/ bulanıklar'] } },
    { id: 'cowork-istek', tur: 'istek', ust: 'Fotoğrafları düzenlet', arac: 'Claude Cowork · urun-fotograflari klasörü', kucuk: true, metin: COWORK_DUZEN },
    { id: 'cowork-kural', tur: 'madde', ust: 'Güvenli çalışma', baslik: 'Dört kural', maddeler: [
      { ikon: 'copy', metin: '**Önce yedek al:** Klasörün bir kopyasıyla çalış.' },
      { ikon: 'ban', metin: '**"Hiçbir dosyayı silme"** cümlesini her isteğe yaz.' },
      { ikon: 'list-checks', metin: '**Planı onayla:** Başlamadan önce ne yapacağını oku.' },
      { ikon: 'folder-lock', metin: '**Sadece gereken klasörü** paylaş; bütün diski değil.' },
    ] },
    // 11.5
    { id: 'b115', tur: 'bolum', no: '11.5', baslik: 'Excel ürün listesinden toplu içerik', sure: 8, araclar: 'Claude Cowork, Canva' },
    { id: 'excel-akis', tur: 'akis', ust: 'Toplu içerik', baslik: 'Bir tablo, onlarca içerik', adimlar: [
      { ikon: 'table', baslik: 'Ürün listesi', metin: 'urunler.xlsx' },
      { ikon: 'pen-line', baslik: 'Metinler', metin: 'Cowork her satıra yazar' },
      { ikon: 'layout-template', baslik: 'Toplu tasarım', metin: 'Canva: Toplu oluştur' },
      { ikon: 'folder-check', baslik: 'Hazır klasör', metin: 'Her ürüne bir görsel' },
    ] },
    { id: 'excel-tablo', tur: 'tablo', ust: 'urunler.xlsx', baslik: 'Başlangıç tablosu', sik: true, basliklar: ['Ürün', 'Fiyat', 'İçerik', 'Öne çıkan'], satirlar: [
      ['Lavanta Sabunu', '149 TL', 'Zeytinyağı, lavanta', 'Sakinleştirici koku'],
      ['Defne Sabunu', '149 TL', 'Defne yağı, zeytinyağı', 'Geleneksel tarif'],
      ['Zeytinyağlı Sabun', '129 TL', 'Saf zeytinyağı', 'En yumuşak köpük'],
      ['Üçlü Hediye Kutusu', '399 TL', 'Üç sabun', 'Hazır hediye'],
    ] },
    { id: 'excel-istek', tur: 'istek', ust: 'Her ürüne içerik yaz', arac: 'Claude Cowork · icerik-isleri klasörü', kucuk: true, metin: EXCEL_ISTEK },
    { id: 'toplu-canva', tur: 'madde', ust: 'Canva: Toplu oluştur', baslik: 'Tablodan tasarıma', maddeler: [
      { ikon: 'layout-template', metin: '**Şablon hazırla:** başlık, metin, fiyat alanları.' },
      { ikon: 'upload', metin: '**icerik.xlsx\'i yükle:** Uygulamalar → Toplu oluştur.' },
      { ikon: 'link', metin: '**Bağla:** Her yazı alanını bir sütuna bağla.' },
      { ikon: 'copy', metin: '**Oluştur:** Her satır için bir tasarım. Pro ve masaüstünde.' },
    ] },
    // 11.6
    { id: 'b116', tur: 'bolum', no: '11.6', baslik: 'Canlı içerik takvimi panosu', sure: 8, araclar: 'Claude, Google Takvim' },
    { id: 'pano-akis', tur: 'akis', ust: 'Canlı pano', baslik: 'Plan takvime, takvim panoya', adimlar: [
      { ikon: 'file-text', baslik: 'Haftalık plan', metin: '11.3\'teki görevden' },
      { ikon: 'calendar', baslik: 'Google Takvim', metin: 'Claude etkinlik ekler' },
      { ikon: 'layout-dashboard', baslik: 'Canlı pano', metin: 'Her açılışta takvimi okur' },
    ] },
    { id: 'takvim-istek', tur: 'istek', ust: 'Planı takvime ekle', arac: 'Claude · Google Takvim bağlayıcısı', kucuk: true, metin: TAKVIM_ISTEK },
    { id: 'pano-istek', tur: 'istek', ust: 'Canlı içerik panosu', arac: 'Claude Cowork · canlı artifact', kucuk: true, metin: PANO_ISTEK },
    { id: 'pano-neler', tur: 'kartlar', ust: 'Panoda ne var?', baslik: 'Tek bakışta hafta', sutun: 4, sik: true, kartlar: [
      { ikon: 'calendar-days', baslik: 'Yedi gün', metin: 'Her günün içeriği' },
      { ikon: 'tag', baslik: 'Tür etiketi', metin: 'Ürün, güven, fayda, kampanya' },
      { ikon: 'chart-pie', baslik: 'Denge', metin: 'Bu hafta kaçar tane?' },
      { ikon: 'timer', baslik: 'Özel gün', metin: 'Kaç gün kaldı?' },
    ], not: 'Pano verileri saklamaz; her açılışta senin takvimini okur.' },
    // 11.7
    { id: 'b117', tur: 'bolum', no: '11.7', baslik: 'Paylaşımları planlamak ve sonucu ölçmek: Meta Business Suite', sure: 9, araclar: 'Meta Business Suite, Buffer, Claude' },
    { id: 'planla-akis', tur: 'akis', ust: 'Meta Business Suite', baslik: 'Reels\'i ileri tarihe planla', adimlar: [
      { ikon: 'calendar', baslik: 'Planlayıcı', metin: 'Sol menüden' },
      { ikon: 'film', baslik: 'Reels oluştur', metin: 'Video, açıklama, kapak' },
      { ikon: 'clock', baslik: 'Tarih ve saat', metin: 'Takipçilerin aktif olduğu saat' },
      { ikon: 'circle-check', baslik: 'Planla', metin: 'Instagram ve Facebook' },
    ], not: 'Instagram profesyonel hesap olmalı ve bir Facebook sayfasına bağlı olmalı.' },
    { id: 'buffer', tur: 'madde', ust: 'TikTok ve YouTube Shorts için', baslik: 'Buffer', maddeler: [
      { ikon: 'layers', metin: '**Tek yerden:** Instagram, TikTok, YouTube Shorts ve diğerleri.' },
      { ikon: 'gift', metin: '**Ücretsiz:** 3 kanal, her kanalda aynı anda 10 planlı gönderi.' },
      { ikon: 'briefcase', metin: '**TikTok için** işletme hesabı gerekir.' },
    ] },
    { id: 'metrikler', tur: 'tablo', ust: 'Hangi sayıya bakmalı?', baslik: 'Beş metrik', sik: true, basliklar: ['Metrik', 'Ne anlatır?', 'Ne yaparsın?'], satirlar: [
      ['Erişim', 'Kaç kişiye ulaştı', 'Düşükse kanca ve saat'],
      ['İzlenme süresi', 'Ne kadar izlendi', 'Düşükse tempo ve ilk saniye'],
      ['Beğeni', 'Takipçiler sevdi mi', 'Hangi tür daha çok seviliyor'],
      ['Gönderme', 'Arkadaşa gönderildi mi', 'Yeni kişilere ulaşmanın anahtarı'],
      ['Kaydetme', 'Sonra tekrar bakılacak mı', 'Fayda içerikleri işe yarıyor'],
    ] },
    { id: 'analiz-istek', tur: 'istek', ust: 'İstatistikleri yorumlat', arac: 'Claude · Köpük Atölyesi projesi', kucuk: true, metin: ANALIZ_ISTEK },
    { id: 'dongu', tur: 'akis', ust: 'Haftalık döngü', baslik: 'Planla, paylaş, ölç, öğren', adimlar: [
      { ikon: 'calendar-clock', baslik: 'Planla', metin: 'Pazartesi görevi' },
      { ikon: 'send', baslik: 'Paylaş', metin: 'Planlanmış gönderiler' },
      { ikon: 'chart-column', baslik: 'Ölç', metin: 'İstatistikler' },
      { ikon: 'repeat', baslik: 'Öğren', metin: 'Kuralları göreve ekle' },
    ] },
    { id: 'uygulama', tur: 'kartlar', ust: 'Uygulama', baslik: 'Kendi içerik akışını kur', sutun: 3, kartlar: [
      { ikon: 'calendar-clock', baslik: 'Görev', metin: 'Her pazartesi haftalık plan' },
      { ikon: 'calendar', baslik: 'Takvim', metin: 'Planı takvime ve panoya aktar' },
      { ikon: 'send', baslik: 'Planla ve ölç', metin: 'Bir hafta planla; sonra sonuçları yorumlat' },
    ] },
    { id: 'ozet', tur: 'madde', ust: 'Modül 11 özeti', baslik: 'Neler öğrendik?', kucuk: true, maddeler: [
      { ikon: 'zap', metin: '**Tetikleyici, iş, sonuç;** son onay her zaman sende.' },
      { ikon: 'plug', metin: '**Bağlayıcılar ve MCP:** Yapay zekânın USB girişi; izinlere dikkat.' },
      { ikon: 'calendar-clock', metin: '**Zamanlanmış görev:** Her pazartesi hazır içerik planı.' },
      { ikon: 'folder-open', metin: '**Cowork:** Klasörde dosya düzenler; önce plan, silme yok.' },
      { ikon: 'table', metin: '**Excel → metin → Canva:** Toplu içerik; takvimden canlı pano.' },
      { ikon: 'chart-column', metin: '**Planla, ölç, öğren:** Meta Business Suite, Buffer, Claude.' },
    ] },
  ],
  dersler: [
    {
      no: '11.1', baslik: 'Otomasyon nedir?', sure: 7, araclar: 'Sunum',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `On birinci modüle hoş geldin. Şimdiye kadar yapay zekâya her seferinde biz bir şey söyledik, o da yaptı. Bu modülde yapay zekâyı, biz söylemeden düzenli çalışan bir yardımcıya dönüştüreceğiz.`,
          `Tek kişilik bir stüdyoda en kıt şey zaman. Her pazartesi oturup plan yapmak, fotoğrafları tek tek adlandırmak, her ürün için ayrı metin yazmak saatler alır. Bunları yapay zekâya devredeceğiz.`,
        ]],
        ['goster', 'b111'],
        ['goster', 'formul'],
        ['soyle', [
          `Otomasyon, "şu olunca bunu yap" demektir. Her otomasyon üç parçadan oluşur.`,
          `Bir: Tetikleyici. İşi başlatan şey: bir saat, bir tarih ya da bir olay. "Her pazartesi sabah dokuzda" ya da "klasöre yeni fotoğraf gelince".`,
          `İki: İş. Yapay zekânın yaptığı şey: plan yazmak, dosya düzenlemek, metin üretmek.`,
          `Üç: Sonuç. İşin bittiği yer: bir dosya, bir mesaj, bir takvim etkinliği ya da bir paylaşım.`,
          `Aslında hayatımız otomasyonlarla dolu: Her sabah yedide çalan alarm, faturayı her ay kendiliğinden ödeyen talimat. Hepsi tetikleyici, iş ve sonuç.`,
        ]],
        ['goster', 'ornekler'],
        ['soyle', [
          `İçerik üretiminden beş örnek; bu modülde hepsini kuracağız.`,
          `Her pazartesi sabah dokuzda yapay zekâ haftalık içerik planını hazırlıyor. Bir klasöre yeni ürün fotoğrafları atıldığında onları adlandırıyor, ayırıyor ve boyutlandırıyor. Excel'deki ürün listesinden her ürüne gönderi metni yazıyor. İçerik panosunu açtığında takvimi okuyup haftayı özetliyor. Ve planladığın saatte gönderin kendiliğinden yayınlanıyor.`,
        ]],
        ['goster', 'onay'],
        ['soyle', [
          `Ama bir altın kural var: Yapay zekâ hazırlar, sen onaylarsın.`,
          `Müşteriye giden bir mesaj, yayınlanan bir gönderi ya da silinen bir dosya; bunlarda son kontrol her zaman sende olmalı. Yapay zekâ yanılabilir; Modül 1'de bunu konuşmuştuk. Otomasyon zamanı kazandırır, sorumluluğu değil.`,
        ]],
        ['goster', 'araclar'],
        ['soyle', [
          `Bu modülde üç tür otomasyon kuracağız.`,
          `Bir: Zamanlanmış görevler. ChatGPT ve Claude'da belli bir saatte kendiliğinden çalışan istekler.`,
          `İki: Claude Cowork. Bilgisayarındaki bir klasörde çalışan, dosyalarla iş yapan yapay zekâ.`,
          `Üç: Paylaşım planlama. Meta Business Suite ve Buffer ile gönderileri ileri tarihe planlamak.`,
        ]],
      ],
    },
    {
      no: '11.2', baslik: 'Yapay zekâ diğer uygulamalara nasıl bağlanır?', sure: 7, araclar: 'Sunum, Claude',
      akis: [
        ['goster', 'b112'],
        ['soyle', `Modül 2'de Claude'a Canva'yı bağlamıştık; Modül 6'da da Claude'a Canva'da tasarım yaptırmıştık. Şimdi bunun nasıl çalıştığına daha yakından bakalım.`],
        ['goster', 'baglanti'],
        ['soyle', [
          `Ortada Claude var. Tek başına sadece sohbet eder. Ama bağlayıcılarla başka uygulamalara bağlandığında iş yapmaya başlar.`,
          `[>] Canva'ya bağlanınca tasarım açar ve düzenler.`,
          `[>] Google Takvim'e bağlanınca etkinlikleri okur ve yenilerini ekler.`,
          `[>] Gmail'e bağlanınca e-postaları okur, taslak yazar.`,
          `[>] Google Drive'a bağlanınca dosyalarını bulur ve okur.`,
          `[>] Excel ve Google E-Tablolar'la tablo okur ve yazar.`,
          `[>] Ve Cowork ile bilgisayarında, senin izin verdiğin klasörde çalışır.`,
        ]],
        ['goster', 'usb'],
        ['soyle', [
          `Bu bağlantıların arkasında MCP adında bir standart var. En kolay benzetme USB girişi.`,
          `Eskiden her cihazın ayrı bir şarj kablosu vardı. USB gelince tek bir giriş her şeye uydu. MCP de yapay zekâ için aynı şeyi yapıyor: Bir uygulama MCP'ye uyarsa Claude, ChatGPT ve diğer yapay zekâlar ona aynı yoldan bağlanabiliyor.`,
          `Senin MCP'nin teknik ayrıntısını bilmen gerekmiyor. Bilmen gereken şu: Ayarlar'daki bağlayıcılar listesinde bir uygulamayı görüyorsan, onu birkaç tıkla bağlayabilirsin.`,
        ]],
        ['yap', { ekran: 'Claude (claude.ai)', adimlar: [
          `Sol altta profil → **Ayarlar → Bağlayıcılar** (Connectors) ekranını aç. [KONTROL ET]`,
          `Bağlı Canva'yı göster; **Google Takvim**'i bul, **Bağlan**.`,
          `Google hesabını seç; izin ekranındaki izinleri sesli oku; **İzin ver**.`,
          `Bağlayıcının yanındaki ayarlardan araçların "her seferinde onay iste" seçeneğini göster. [KONTROL ET]`,
        ] }],
        ['goster', 'izinler'],
        ['soyle', [
          `Bağlarken dört şeye dikkat et.`,
          `Bir: Okuma ve yazma ayrı izinlerdir. Sadece okuma izni verdiğinde yapay zekâ bakar; yazma izni verdiğinde değiştirebilir.`,
          `İki: Sadece ihtiyacın olanı bağla. Kullanmadığın bağlayıcıyı kapat.`,
          `Üç: Önemli işlemlerde onay iste. E-posta göndermek, dosya silmek, bir şey yayınlamak gibi işlemlerde yapay zekâ önce sana sorsun.`,
          `Dört: Bağlantıyı istediğin an kesebilirsin. Aynı ayarlar ekranından tek tıkla.`,
        ]],
        ['sonuc', `Claude'da Google Takvim bağlayıcısı bağlanmış; izinler ve onay ayarları gösterilmiş.`],
        ['dikkat', `Bağlayıcı menüsünün adı ve yeri (Ayarlar → Bağlayıcılar, Connectors, Uygulamalar) sürüme göre değişebiliyor. [KONTROL ET]`],
      ],
    },
    {
      no: '11.3', baslik: 'Zamanlanmış görevler', sure: 8, araclar: 'ChatGPT, Claude',
      akis: [
        ['goster', 'b113'],
        ['soyle', `İlk otomasyonumuzu kuruyoruz: Her pazartesi sabah kendiliğinden hazırlanan haftalık içerik planı.`],
        ['goster', 'gorev-parca'],
        ['soyle', [
          `Zamanlanmış bir görev dört bilgiyle kurulur.`,
          `Bir: Ne zaman çalışacak? Her pazartesi sabah dokuz.`,
          `İki: Ne yapacak? Yani isteğin kendisi.`,
          `Üç: Sana nasıl haber verecek? Telefonuna bildirim gelir, sonuç sohbette durur.`,
          `Dört: Nasıl durur? İstediğin zaman duraklatır, değiştirir ya da silersin.`,
        ]],
        ['goster', 'haftalik-istek'],
        ['soyle', [
          `İsteği Modül 10'daki haftalık dengeye göre yazdım: bir fayda, bir ürün, iki güven, bir kampanya. Her içerik için gün, saat, başlık, metin ve görsel fikri istiyorum.`,
          `Bir de o haftaya denk gelen özel günleri kontrol etmesini istedim. ChatGPT internette arama yapabildiği için bunu bilebiliyor.`,
          `Görevi ChatGPT'de kuracağım; ücretsiz pakette de çalışıyor.`,
        ]],
        ['yap', { ekran: 'ChatGPT (chatgpt.com)', adimlar: [
          `Sol kenar çubuğunda **Zamanlanmış** (Scheduled) ekranını aç; **Yeni görev** (New task). [KONTROL ET]`,
          `İsteği yapıştır; zamanı **Haftalık → Pazartesi → Sabah** olarak seç; **Kaydet**.`,
          `Görevin listede göründüğünü göster; üç noktadan **Duraklat**, **Düzenle**, **Sil** seçeneklerini göster.`,
          `Sonucu hemen görmek için aynı isteği normal bir sohbette de gönder.`,
        ], istek: HAFTALIK_PLAN }],
        ['dal', [
          { kosul: 'Plan iyi geldiyse:', soyle: `İşte bu haftanın planı: beş içerik, her biri için gün, saat, kanca başlığı, metin ve görsel fikri. Denge de istediğimiz gibi. Bundan sonra her pazartesi sabah bu plan, ben daha kahvemi içerken hazır olacak.` },
          { kosul: 'Görev kurulamadıysa:', soyle: `Ücretsiz pakette zamanlanmış görevler sınırlı olabiliyor. Bu durumda sohbette "bu isteği her pazartesi sabah tekrarla" yazmak da görevi oluşturuyor. Olmazsa her pazartesi bu isteği kendin yapıştırırsın; yine de dakikalar sürer.` },
        ]],
        ['goster', 'gorev-kosul'],
        ['soyle', [
          `ChatGPT ve Claude'daki görevleri karşılaştıralım.`,
          `ChatGPT'de görevler kenar çubuğundaki Zamanlanmış ekranında. Ücretsiz pakette günde en fazla bir kez ve sabah, öğle, akşam gibi esnek saatlerde çalışıyor. Ücretli pakette tam saat seçebiliyorsun. Görevin bağlı olduğu sohbeti silersen görev de durur.`,
          `Claude'da zamanlanmış görevler masaüstü uygulamasındaki Cowork'te ve ücretli paketlerde var. Büyük farkı şu: Claude'un görevi bilgisayarındaki bir klasörle çalışabiliyor. Ama o zaman bilgisayarın açık olmalı.`,
        ]],
        ['sonuc', `ChatGPT'de her pazartesi sabah çalışan haftalık içerik planı görevi.`],
        ['dikkat', `ChatGPT'de "Zamanlanmış" ekranının adı ve ücretsiz paketteki sınırlar değişebiliyor; masaüstü uygulamasında görünmeyebilir, web sürümünü kullan. [KONTROL ET]`],
      ],
    },
    {
      no: '11.4', baslik: 'Claude Cowork ile klasördeki fotoğrafları toplu düzenletmek', sure: 8, araclar: 'Claude Cowork',
      akis: [
        ['goster', 'b114'],
        ['goster', 'cowork'],
        ['soyle', [
          `Claude Cowork, Claude'un masaüstü uygulamasında çalışan bir mod. Ona sohbet arkadaşı değil, iş arkadaşı gibi bakabilirsin.`,
          `Bir: Bilgisayarındaki bir klasörde çalışır; sadece senin izin verdiğin klasörde.`,
          `İki: Dosyalarla iş yapar. Okur, yeniden adlandırır, taşır, yeni dosyalar oluşturur.`,
          `Üç: Önce sorar. Ne yapacağını planlar, sana gösterir ve onayını bekler.`,
        ]],
        ['goster', 'once-sonra'],
        ['soyle', [
          `Telefondan bilgisayara attığın ürün fotoğraflarını düşün. Adları IMG iki bin kırk bir, WhatsApp Image falan; hangisi hangi ürün belli değil. Soldaki hâl bu.`,
          `Cowork'ten istediğimiz sağdaki hâl: Her ürün kendi klasöründe, anlamlı adlarla; Instagram için kırpılmış kopyalar ayrı bir klasörde; bulanık olanlar da elenecekler klasöründe.`,
        ]],
        ['goster', 'cowork-istek'],
        ['yap', { ekran: 'Claude masaüstü uygulaması', adimlar: [
          `Claude uygulamasını aç; üstten **Cowork** moduna geç. [KONTROL ET]`,
          `**Klasör seç** ile masaüstündeki **urun-fotograflari** klasörünü seç; izin isteğini onayla.`,
          `İsteği yapıştır, **Enter**.`,
          `Claude'un planını sesli oku; doğruysa **Onayla**.`,
          `Çalışırken sağdaki ilerleme adımlarını göster; bitince klasörü bilgisayarında aç ve önce-sonra karşılaştır.`,
        ], istek: COWORK_DUZEN }],
        ['dal', [
          { kosul: 'İş doğru yapıldıysa:', soyle: `Bak: Lavanta, defne, zeytinyağlı ve hediye kutusu klasörleri oluşmuş; her fotoğrafın anlamlı bir adı var. Instagram klasöründe dört beşe beş ölçüsünde kopyalar, elenecekler klasöründe de bulanık iki fotoğraf. Elle yarım saat sürecek bir işi birkaç dakikada yaptı ve hiçbir dosyayı silmedi.` },
          { kosul: 'Bir fotoğraf yanlış ürüne gittiyse:', soyle: `Bir defne fotoğrafını zeytinyağlı sanmış; iki sabun birbirine çok benziyor. Claude'a "defne-03 aslında zeytinyağlı; düzelt" diyorum. Sonuç tablosunu bu yüzden kontrol ediyoruz.` },
        ]],
        ['goster', 'cowork-kural'],
        ['soyle', [
          `Cowork dosyalarına dokunabildiği için dört güvenlik kuralı.`,
          `Bir: Önce yedek al. İlk denemelerde klasörün bir kopyasıyla çalış.`,
          `İki: "Hiçbir dosyayı silme" cümlesini her isteğe yaz.`,
          `Üç: Planı onayla. Claude başlamadan önce ne yapacağını gösterir; okumadan onaylama.`,
          `Dört: Sadece gereken klasörü paylaş. Bütün belgelerini ya da bütün diskini değil.`,
          `Bu işi her hafta tekrarlamak istersen, 11.3'teki gibi Cowork'te zamanlanmış görev yapabilirsin: "Her cuma bu klasördeki yeni fotoğrafları düzenle."`,
        ]],
        ['sonuc', `Claude Cowork'te ürünlere göre adlandırılmış, klasörlere ayrılmış, Instagram için kırpılmış ve elenecekleri ayrılmış ürün fotoğrafları; yapılanların özet tablosu.`],
        ['dikkat', [
          `Cowork ücretli paketlerde ve masaüstü uygulamasında. Mod ve düğme adları değişebilir. [KONTROL ET]`,
          `Ders bitince **urun-fotograflari** klasörünü yedekten geri yükle; tekrar çekim gerekirse aynı başlangıç hâli olsun.`,
        ]],
      ],
    },
    {
      no: '11.5', baslik: 'Excel ürün listesinden toplu içerik', sure: 8, araclar: 'Claude Cowork, Canva',
      akis: [
        ['goster', 'b115'],
        ['goster', 'excel-akis'],
        ['soyle', [
          `Elinde onlarca ürün varsa her biri için ayrı ayrı metin ve görsel hazırlamak günler sürer. Toplu içerik dört adımda.`,
          `Bir: Bir Excel ürün listesi.`,
          `İki: Cowork her satır için metinleri yazar.`,
          `Üç: Canva'nın Toplu oluştur özelliği bu metinleri bir şablona yerleştirir.`,
          `Dört: Her ürün için hazır bir görsel, tek klasörde.`,
        ]],
        ['goster', 'excel-tablo'],
        ['soyle', `Başlangıç tablomuz bu: dört ürün, fiyatları, içerikleri ve öne çıkan özellikleri. Gerçekte yüz ürün de olsa yöntem aynı.`],
        ['goster', 'excel-istek'],
        ['yap', { ekran: 'Claude masaüstü, Cowork', adimlar: [
          `Cowork'te **Klasör seç** ile **icerik-isleri** klasörünü seç.`,
          `İsteği yapıştır, **Enter**; planı onayla.`,
          `Bitince **icerik.xlsx**'i Excel'de aç; yeni sütunları göster.`,
        ], istek: EXCEL_ISTEK }],
        ['dal', [
          { kosul: 'Tablo doğru oluştuysa:', soyle: `Her ürünün yanına dört yeni sütun gelmiş: başlık, Instagram metni, hikâye metni ve etiketler. Metinler markamızın sesinde, fiyatlar doğru. Dört ürün için birkaç saniye; dört yüz ürün için de birkaç dakika.` },
          { kosul: 'Bir metin uzunsa:', soyle: `Bir metin kırk kelimeyi geçmiş. Claude'a "üçüncü satırın Instagram metnini kırk kelimeye indir" diyorum; dosyayı kendisi güncelliyor.` },
        ]],
        ['goster', 'toplu-canva'],
        ['soyle', `Şimdi bu tabloyu görsellere dönüştürelim. Canva'nın Toplu oluştur özelliği, tablodaki her satır için şablonun bir kopyasını yapıp yazıları yerleştiriyor.`],
        ['yap', { ekran: 'Canva (masaüstü tarayıcı)', adimlar: [
          `Hazırladığın kare gönderi şablonunu aç.`,
          `Sol menüden **Uygulamalar → Toplu oluştur** (Bulk create); **Veri yükle** ile **icerik.xlsx**'i seç. [KONTROL ET]`,
          `Başlık yazısına sağ tıkla → **Veri bağla** → **Gönderi başlığı**; metne **Instagram metni**; fiyata **Fiyat** sütununu bağla.`,
          `**Devam et → Tasarımlar oluştur**; oluşan dört tasarımı göster; **Paylaş → İndir → PNG** (hepsi tek zip).`,
        ] }],
        ['dal', [
          { kosul: 'Tasarımlar oluştuysa:', soyle: `Dört ürün, dört tasarım; hepsi aynı şablonda, marka renklerimizle ve her biri kendi metniyle. Ürün sayın arttıkça kazancın da artar.` },
          { kosul: 'Toplu oluştur yoksa:', soyle: `Toplu oluştur Canva Pro'da ve masaüstünde çalışıyor. Ücretsiz hesapta yoksa Modül 6'daki gibi Claude'a Canva bağlayıcısıyla her ürün için tasarım açtırabilirsin; biraz daha yavaş ama ücretsiz.` },
        ]],
        ['sonuc', `Cowork'ün her ürün için metin yazdığı içerik tablosu (icerik.xlsx) ve Canva Toplu oluştur ile tek şablondan üretilmiş ürün gönderileri.`],
        ['dikkat', `Canva Toplu oluştur Pro, Teams ve bazı paketlerde, yalnızca masaüstünde; CSV ve XLSX kabul eder. [KONTROL ET]`],
      ],
    },
    {
      no: '11.6', baslik: 'Canlı içerik takvimi panosu', sure: 8, araclar: 'Claude, Google Takvim',
      akis: [
        ['goster', 'b116'],
        ['goster', 'pano-akis'],
        ['soyle', [
          `Haftalık planımız her pazartesi hazırlanıyor. Ama plan bir sohbette kalırsa unutulur. Bu derste onu takvime, takvimi de bir panoya bağlayacağız.`,
          `Bir: Haftalık plan, 11.3'teki görevden geliyor.`,
          `İki: Claude, Google Takvim bağlayıcısıyla her içeriği bir etkinlik olarak takvime ekliyor.`,
          `Üç: Canlı bir pano, her açıldığında takvimi okuyup haftanın durumunu gösteriyor.`,
        ]],
        ['goster', 'takvim-istek'],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `11.3'te gelen haftalık planı kopyala; Claude'da projede **Yeni sohbet** aç, planı yapıştır.`,
          `Altına takvim isteğini yapıştır, **Enter**.`,
          `Claude'un listesini kontrol et; **onayla**. Google Takvim'i açıp etkinlikleri göster.`,
        ], istek: TAKVIM_ISTEK }],
        ['soyle', `Beş içerik, beş etkinlik; her biri saat yedide ve açıklamasında gönderi metni var. Telefonumdaki takvim bana o gün ne paylaşacağımı hatırlatacak.`],
        ['goster', 'pano-istek'],
        ['yap', { ekran: 'Claude masaüstü, Cowork', adimlar: [
          `Cowork'te yeni bir görev aç; pano isteğini yapıştır, **Enter**. [KONTROL ET]`,
          `Pano oluşunca göster; bir etkinliği Google Takvim'de başka güne taşı.`,
          `Panoyu kapatıp yeniden aç (ya da yenile); değişikliğin panoya geldiğini göster.`,
        ], istek: PANO_ISTEK }],
        ['goster', 'pano-neler'],
        ['soyle', [
          `Panomuzda dört şey var.`,
          `Bir: Haftanın yedi günü ve her günün içeriği.`,
          `İki: Renkli tür etiketleri: ürün, güven, fayda, kampanya.`,
          `Üç: Haftanın dengesi. Bu hafta üç kampanya koymuşsam pano hemen gösterir.`,
          `Dört: Bir sonraki özel güne kaç gün kaldığı.`,
          `Ve en önemlisi: Pano verileri kendisi saklamıyor. Her açıldığında senin takvimini okuyor. Takvimi değiştirdiğinde pano da değişiyor; sen hiçbir şeyi iki yerde güncellemiyorsun.`,
        ]],
        ['dal', [
          { kosul: 'Pano güncellendiyse:', soyle: `Takvimde perşembedeki içeriği cumaya taşıdım; panoyu yeniden açtığımda cumaya geçmiş. İşte canlı pano bu.` },
          { kosul: 'Pano kendiliğinden güncellenmediyse:', soyle: `Pano eski bilgiyi gösteriyor. Sağ üstteki yenileme düğmesine basıyorum; takvimden yeniden okuyor.` },
        ]],
        ['sonuc', `Google Takvim'e eklenmiş haftalık içerik etkinlikleri ve takvimi her açılışta okuyan canlı içerik takvimi panosu.`],
        ['dikkat', `Canlı panolar (canlı artifact) ücretli paketlerde; Cowork'te ve bağlayıcılarla çalışıyor. Menü adları ve yenileme davranışı çekim günü kontrol edilmeli. [KONTROL ET]`],
      ],
    },
    {
      no: '11.7', baslik: 'Paylaşımları planlamak ve sonucu ölçmek: Meta Business Suite', sure: 9, araclar: 'Meta Business Suite, Buffer, Claude',
      akis: [
        ['goster', 'b117'],
        ['soyle', `İçeriklerimiz hazır, takvimimiz hazır. Şimdi paylaşımları ileri tarihe planlayacağız; böylece her akşam saat yedide telefonun başında olmana gerek kalmayacak.`],
        ['goster', 'planla-akis'],
        ['soyle', [
          `Instagram ve Facebook için Meta'nın ücretsiz aracı Meta Business Suite'i kullanıyoruz. Dört adım.`,
          `Bir: Sol menüden Planlayıcı.`,
          `İki: Reels oluştur. Videonu, açıklamanı ve kapağını eklersin.`,
          `Üç: Tarih ve saat. Takipçilerinin en aktif olduğu saati seç; Meta bunu sana öneriyor.`,
          `Dört: Planla. Gönderi o saatte kendiliğinden yayınlanır.`,
          `Bunun için Instagram hesabın profesyonel hesap olmalı ve bir Facebook sayfasına bağlı olmalı.`,
        ]],
        ['yap', { ekran: 'Meta Business Suite (business.facebook.com)', adimlar: [
          `Sol menüden **Planlayıcı**'yı (Planner) aç; takvimde perşembe gününe gel. [KONTROL ET]`,
          `**Oluştur → Reels**; **kopuk-reels-9x16.mp4**'ü (Modül 9) yükle.`,
          `Açıklamaya 11.3 planındaki metni yapıştır; kapak karesini seç; paylaşım yeri olarak **Instagram** (istersen Facebook da) işaretli olsun.`,
          `**Planla**'yı seç; tarihi ve **19:00**'u gir; **Planla**. Takvimde görünen planlı Reels'i göster.`,
        ] }],
        ['goster', 'buffer'],
        ['soyle', [
          `TikTok ve YouTube Shorts için de bir planlama aracı gerekiyor. Buffer bunlardan biri.`,
          `Tek yerden Instagram, TikTok, YouTube Shorts ve başka platformlara paylaşım planlayabiliyorsun. Ücretsiz pakette üç kanal bağlayabiliyor, her kanalda aynı anda on planlı gönderi tutabiliyorsun. TikTok için işletme hesabı gerekiyor.`,
        ]],
        ['goster', 'metrikler'],
        ['soyle', [
          `Paylaşmak işin yarısı. Diğer yarısı ölçmek. Beş sayıya bak.`,
          `Erişim: Kaç kişiye ulaştı? Düşükse kancana ve paylaşım saatine bak.`,
          `İzlenme süresi: Ne kadar izlendi? Düşükse tempo ve ilk saniye zayıf.`,
          `Beğeni: Takipçilerin sevdi mi? Hangi türü daha çok seviyorlar?`,
          `Gönderme: Arkadaşına gönderen oldu mu? Modül 8'de söylediğimiz gibi, yeni kişilere ulaşmanın anahtarı bu.`,
          `Kaydetme: Sonra tekrar bakmak için kaydeden oldu mu? Fayda içerikleri genelde en çok kaydedilenlerdir.`,
        ]],
        ['yap', { ekran: 'Meta Business Suite', adimlar: [
          `Sol menüden **İstatistikler** (Insights) → **İçerik**'i aç; son 28 günü seç. [KONTROL ET]`,
          `Gönderileri erişime göre sırala; tabloyu göster; ekran görüntüsünü al (hazırlıkta aldıkların da olur).`,
        ] }],
        ['goster', 'analiz-istek'],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `Projede **Yeni sohbet** aç; istatistik ekran görüntülerini yükle; isteği yapıştır, **Enter**.`,
          `En iyi ve en zayıf içerikleri, ortak özellikleri ve üç kuralı sesli oku.`,
          `Üç kuralı kopyala; ChatGPT'deki pazartesi görevini **Düzenle** ile aç ve isteğin sonuna "Şu kurallara uy:" diye ekle; **Kaydet**.`,
        ], istek: ANALIZ_ISTEK }],
        ['dal', [
          { kosul: 'Yorum anlamlıysa:', soyle: `Claude'a göre en iyi üç içeriğin ikisi Baloncuk'lu Reels; hepsi ilk saniyede bir soruyla açılıyor ve akşam yedi ile dokuz arasında paylaşılmış. En zayıflar ise yazı ağırlıklı ürün gönderileri. Üç kural da bundan çıktı: Haftada iki Baloncuk Reels'i, ilk saniyede soru, paylaşım akşam yedide. Bu kuralları pazartesi görevine ekledim; gelecek haftanın planı bu öğrendiklerimizle gelecek.` },
          { kosul: 'Veri azsa:', soyle: `Claude, veri az olduğu için yorumlarının tahmin olduğunu söyledi. Haklı: Dört haftalık ve birkaç gönderilik veriden kesin sonuç çıkmaz. Yine de önerilerini bir ay deneyip tekrar bakacağız.` },
        ]],
        ['goster', 'dongu'],
        ['soyle', [
          `Ve böylece döngü tamamlandı.`,
          `Bir: Pazartesi görev planı hazırlıyor.`,
          `İki: Gönderiler planlanmış saatlerde paylaşılıyor.`,
          `Üç: İstatistikleri ölçüyoruz.`,
          `Dört: Öğrendiklerimizi kural olarak göreve ekliyoruz. Her hafta biraz daha iyi bir plan.`,
        ]],
        ['goster', 'uygulama'],
        ['soyle', `Şimdi sıra sende. Kendi markan için her pazartesi çalışan bir plan görevi kur. Planı takvimine ve panoya aktar. Bir haftalık paylaşımı planla; hafta bitince istatistiklerini Claude'a yorumlat ve kuralları görevine ekle.`],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. Otomasyon tetikleyici, iş ve sonuçtan oluşur; son onay her zaman sende.`,
          `Bağlayıcılar ve MCP, yapay zekânın USB girişi; izinlere dikkat ediyoruz. Zamanlanmış görevle her pazartesi içerik planı hazır geliyor. Cowork klasördeki dosyaları düzenliyor ve Excel'den toplu metin yazıyor; Canva da bunları toplu tasarıma çeviriyor. Takvimden beslenen canlı bir panomuz var. Paylaşımları planlıyor, ölçüyor ve öğreniyoruz.`,
          `Bir sonraki modülde markamız için bir web sitesi kurup yayınlayacağız.`,
        ]],
        ['sonuc', `Meta Business Suite'te planlanmış Reels; istatistiklerden Claude'un çıkardığı üç kural ve bu kurallarla güncellenmiş haftalık plan görevi.`],
        ['dikkat', `Meta Business Suite'in menü adları (Planlayıcı, İstatistikler) ve metrik adları sık değişiyor; Buffer ücretsiz paket koşulları da değişebilir. [KONTROL ET]`],
      ],
    },
  ],
  kaynaklar: [
    `ChatGPT zamanlanmış görevler: [[OpenAI yardım: Scheduled tasks in ChatGPT|https://help.openai.com/en/articles/10291617-scheduled-tasks-in-chatgpt]].`,
    `Claude Cowork ve zamanlanmış görevler: [[Claude yardım: Cowork'e başlarken|https://support.claude.com/en/articles/13345190-get-started-with-claude-cowork]], [[Claude yardım: Cowork'te tekrarlanan görevler|https://support.claude.com/en/articles/13854387-schedule-recurring-tasks-in-claude-cowork]].`,
    `Canlı artifact ve bağlayıcılarla veri yenileme: [[Claude belgeleri: artifacts|https://code.claude.com/docs/en/artifacts]], [[YourStory: Cowork canlı panolar|https://yourstory.com/ai-story/claude-cowork-live-dashboards-ai-bi-disruption]].`,
    `Canva Toplu oluştur: [[Canva yardım: Bulk create|https://www.canva.com/help/bulk-create/]].`,
    `Buffer ücretsiz paket: [[Buffer fiyatlar|https://buffer.com/pricing]], [[Buffer SSS|https://buffer.com/faq/plans-pricing/]].`,
    `Meta Business Suite ile Reels planlama: [[HubSpot rehberi|https://blog.hubspot.com/marketing/scheduling-instagram-reels]]; Instagram sinyalleri için Modül 8 kaynaklarına bak.`,
  ],
};
