// Modül 10 — E-Ticaret İçin İçerik (57 dk)
const ACIKLAMA_ISTEK = `Lavanta sabunumuz için pazaryerinde ve kendi sitemizde kullanacağımız bir ürün açıklaması yaz.
Ürün bilgisi: El yapımı, soğuk işlem; zeytinyağı, hindistancevizi yağı ve kurutulmuş lavanta çiçeği içerir; 100 gram; 4-6 hafta dinlendirilir; palm yağı ve yapay koku içermez. Fiyat: 149 TL.
Şunları hazırla:
1) Ürün başlığı: en fazla 100 karakter; marka, ürün adı ve en çok aranan özellikler.
2) İlk iki cümle: müşteriye sağladığı fayda.
3) 5 maddelik liste: her maddede önce fayda, sonra özellik.
4) Kullanım ve saklama önerisi.
5) İçindekiler ve ağırlık.
Kurallar: Sağlık iddiası yok ("iyileştirir, tedavi eder" gibi). Abartı yok. Sıcak ve samimi bir dil.
Müşterilerin aradığı kelimeler: [arama önerilerinden not aldığın kelimeler]`;

const ACIKLAMA_OZET = `Lavanta sabunumuz için pazaryerinde ve sitemizde kullanacağımız bir ürün açıklaması yaz.
Ürün bilgisi: [malzemeler, ağırlık, üretim şekli, fiyat]
Hazırla: 1) En fazla 100 karakterlik başlık 2) Fayda anlatan ilk iki cümle 3) Önce fayda, sonra özellik: 5 madde 4) Kullanım ve saklama 5) İçindekiler ve ağırlık
Kurallar: Sağlık iddiası yok. Abartı yok. Sıcak ve samimi bir dil.
Müşterilerin aradığı kelimeler: [not aldığın kelimeler]`;

const EK_GORSEL_ISTEK = `Canva'da 1200×1800 piksel, dikey bir pazaryeri ek görseli tasarla.
Üstte başlık: "Neden Köpük Atölyesi?"
Altında 4 fayda, her biri bir ikonla: "El yapımı, soğuk işlem", "Zeytinyağı ve hindistancevizi yağı", "Palm yağı ve yapay koku yok", "100 gram, uzun ömürlü".
Ortada ürün fotoğrafı için boş bir alan bırak. Marka kitimdeki renkleri ve yazı tiplerini kullan. Sade ve okunaklı olsun; 3 seçenek göster.`;

const KAMPANYA_ISTEK = `Anneler Günü için Köpük Atölyesi'nin Üçlü Hediye Kutusu kampanyasını hazırla.
Ürün: Üçlü Hediye Kutusu (lavanta, defne ve zeytinyağlı sabun), normal fiyatı 399 TL.
Kampanya: 1-10 Mayıs arası %15 indirim ve ücretsiz kargo.
Şunları yaz:
1) Instagram gönderi metni: en fazla 60 kelime, 3 etiket.
2) 3 karelik hikâye metni: her karede en fazla 6 kelime.
3) 15 saniyelik Reels fikri: kanca, sahneler, kapanış.
4) Müşterilere kısa bir WhatsApp mesajı.
5) Pazaryeri kampanya görseli için tek satırlık başlık.
İndirimli fiyatı ve son tarihi her metinde doğru yaz.`;

const KAMPANYA_GORSEL = `Anneler Günü kampanya görseli hazırla. Ortada kraft kâğıttan kapaklı bir hediye kutusu; içinde mor lavanta, yeşil defne ve krem rengi zeytinyağlı üç el yapımı sabun. Yanında kurutulmuş lavanta dalları ve üzerinde "Anneme" yazan küçük bir kart.
Üstte büyük ve okunaklı yazı: "Anneler Günü'ne Özel %15 İndirim"
Altta küçük yazı: "1-10 Mayıs · Ücretsiz kargo"
Renkler: lavanta moru, adaçayı yeşili, krem. Yumuşak gün ışığı. Dikey 4:5.`;

const YORUM_ORNEK = `"Sabunu annem için almıştım, kokusuna bayıldı! Paketleme de çok özenliydi, içinden el yazısı bir not çıktı. Kesinlikle tekrar alacağım." Ayşe Yılmaz, Kadıköy, sipariş no 48213`;

const YORUM_ISTEK = `Aşağıdaki müşteri yorumunu, müşterinin izniyle sosyal medyada paylaşacağım.
1) Kişisel bilgileri çıkar: Adın ve soyadın sadece baş harfleri kalsın (örneğin "A. Y."); semt, sipariş numarası, telefon gibi bilgileri sil.
2) Yorumun anlamını ve kelimelerini değiştirme. Gerekirse kısalt; kısalttığın yeri "…" ile göster.
3) Görselde kullanmak için en etkili tek cümleyi seç.
Yorum: [yorumu buraya yapıştır]`;

const YENI_URUN = `Bu görseldeki lavanta sabunuyla aynı ürün ailesinden yeni bir ürün göster: Biberiye ve Nane Sabunu.
Aynı şekil, aynı boyut, aynı ambalaj bandı ve aynı fotoğraf stili olsun. Sadece sabunun rengi açık yeşil olsun, üzerinde küçük biberiye yaprakları görünsün. Bandın üzerinde "BİBERİYE & NANE" yazsın.`;

const AMBALAJ_ISTEK = `Bu logoyu kullanarak Köpük Atölyesi'nin Üçlü Hediye Kutusu için bir ambalaj tasarımı göster: kraft kâğıttan, kapaklı, dikdörtgen bir kutu. Kapağın ortasında logo, altında "Üçlü Hediye Kutusu" yazısı; kenarlarda ince lavanta dalı çizimleri.
Kutu beyaz bir masada, 3/4 açıdan, yumuşak stüdyo ışığında. Gerçekçi bir ürün fotoğrafı (mockup) gibi.`;

const PAKET_ISTEK = `Defne sabunumuz (149 TL; defne yağı ve zeytinyağı, 100 gram, el yapımı) için tam bir içerik paketi hazırlayacağım:
1 ürün açıklaması, 1 pazaryeri ana görseli, 1 ek görsel, 2 Instagram gönderisi (biri ürün, biri müşteri yorumu), 1 animasyon ve 1 kısa video.
Her parça için sırayla yaz: hangi aracı kullanacağım, hangi dosyayla başlayacağım ve kullanacağım isteğin tam metni.
Eğitimde öğrendiğimiz yöntemleri ve projedeki marka bilgilerini kullan. Sonunda bir kontrol listesi ver.`;

module.exports = {
  kod: 'm10',
  baslik: 'E-Ticaret İçin İçerik',
  ozet: `E-ticarette satan içerik türleri ve dengesi öğrenilir. Ürün açıklaması ve anahtar kelimeli başlık yazılır; Trendyol, Hepsiburada ve Amazon kurallarına uygun ürün görselleri hazırlanır. Özel gün kampanyaları, izinli ve kişisel bilgisi çıkarılmış müşteri yorumu görselleri, yeni ürün, ambalaj ve baskı görselleri üretilir; bir ürün için tam içerik paketi çıkarılır.`,
  araclar: 'Claude, ChatGPT, Gemini, Photoroom, Canva',
  hazirlik: [
    `Masaüstünde şu dosyalar olsun: **urun-foto.jpg** (Modül 5, telefonla çekilmiş lavanta sabunu), **seri-1.png** (Modül 5.5), **logo.png** (Modül 4).`,
    `Claude'da **Köpük Atölyesi** projesi ve Canva bağlayıcısı (Modül 2.5, 6.3) hazır olsun. Canva'da marka kiti (Modül 4) dolu olsun.`,
    `10.7 için çekimden önce Defne sabunu içerik paketini kılavuzdaki adımlarla üret ve masaüstünde **defne-paket** klasöründe topla: aciklama.txt, ana-gorsel.jpg, ek-gorsel.png, gonderi-1.png, gonderi-2.png, animasyon.mp4, video.mp4. Derste bu klasörü göstereceksin.`,
    `Pazaryeri görsel kuralları satıcı panelinde değişebiliyor. Çekimden önce Trendyol ve Hepsiburada satıcı panellerindeki güncel görsel kurallarına bak. [KONTROL ET]`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 10', baslik: 'E-Ticaret İçin İçerik', alt: 'Açıklama, pazaryeri görseli, kampanya, yorum ve baskı', bilgi: '7 ders · 57 dakika' },
    // 10.1
    { id: 'b101', tur: 'bolum', no: '10.1', baslik: 'E-ticarette hangi içerikler satar?', sure: 7 },
    { id: 'turler', tur: 'kartlar', ust: 'İçerik türleri', baslik: 'Dört tür içerik', sutun: 4, sik: true, kartlar: [
      { ikon: 'package', baslik: 'Ürün', metin: 'Ne, nasıl kullanılır, kime uygun?' },
      { ikon: 'shield-check', baslik: 'Güven', metin: 'Müşteri yorumu, paketleme, sahne arkası', vurgu: true },
      { ikon: 'lightbulb', baslik: 'Fayda', metin: 'İpucu, bilgi; kaydedilen içerik' },
      { ikon: 'percent', baslik: 'Kampanya', metin: 'İndirim, özel gün, ücretsiz kargo' },
    ] },
    { id: 'guven-neden', tur: 'alinti', zemin: 'koyu', ust: 'Neden güven?', metin: 'Müşteri seni tanımıyor.\n__Önce güvenir, sonra satın alır.__', alt: 'Küçük markada yorum, paketleme ve sahne arkası içerikleri en güçlü satış aracıdır.' },
    { id: 'denge', tur: 'tablo', ust: 'Haftalık denge', baslik: 'Bir haftanın içerik planı', sik: true, basliklar: ['Gün', 'Tür', 'Örnek'], satirlar: [
      ['Pazartesi', 'Fayda', '"Sabunun ömrünü uzatmanın 3 yolu"'],
      ['Çarşamba', 'Ürün', 'Lavanta sabunu Reels (Modül 8-9)'],
      ['Perşembe', 'Güven', 'Paketleme videosu, sahne arkası'],
      ['Cuma', 'Güven', 'Müşteri yorumu görseli'],
      ['Pazar', 'Kampanya', 'Hafta sonu ücretsiz kargo'],
    ], not: 'Her gönderi satış istemez. Kampanya içeriği az olursa daha çok dikkat çeker.' },
    // 10.2
    { id: 'b102', tur: 'bolum', no: '10.2', baslik: 'Ürün açıklaması ve satış yazısı', sure: 9, araclar: 'Claude, pazaryeri arama çubuğu' },
    { id: 'ozellik-fayda', tur: 'karsilastir', ust: 'Özellik ve fayda', baslik: 'Müşteri faydayı satın alır', orta: 'vs',
      sol: { ikon: 'list', baslik: 'Özellik', isaret: 'x', maddeler: ['Soğuk işlem', 'Zeytinyağı içerir', '100 gram'] },
      sag: { ikon: 'heart', baslik: 'Fayda', maddeler: ['Cildini kurutmadan temizler', 'Yumuşacık bir köpük', 'Haftalarca yeter'] },
      not: 'Formül: Önce fayda, sonra özellik. "Cildini kurutmadan temizler; çünkü soğuk işlemle üretilir."' },
    { id: 'aciklama-yapi', tur: 'akis', ust: 'Ürün açıklaması', baslik: 'Beş parça', adimlar: [
      { ikon: 'search', baslik: 'Başlık', metin: 'Aranan kelimelerle' },
      { ikon: 'heart', baslik: 'İlk iki cümle', metin: 'Fayda' },
      { ikon: 'list', baslik: 'Beş madde', metin: 'Fayda + özellik' },
      { ikon: 'droplets', baslik: 'Kullanım', metin: 'Kullanım ve saklama' },
      { ikon: 'package', baslik: 'İçindekiler', metin: 'Malzeme, ağırlık' },
    ] },
    { id: 'baslik-formul', tur: 'alinti', zemin: 'koyu', ust: 'Başlık formülü', metin: 'Marka + ürün + __aranan özellikler__ + ölçü', alt: 'Köpük Atölyesi El Yapımı Doğal Lavanta Sabunu Zeytinyağlı Soğuk İşlem 100 g' },
    { id: 'aciklama-istek', tur: 'istek', ust: 'Ürün açıklaması', arac: 'Claude · Köpük Atölyesi projesi', kucuk: true, metin: ACIKLAMA_OZET, not: 'Tam metin kılavuzda.' },
    { id: 'yazma-kural', tur: 'madde', ust: 'Yazarken', baslik: 'Dört kural', maddeler: [
      { ikon: 'ban', metin: '**Sağlık iddiası yok:** "Egzamayı iyileştirir" gibi cümleler yasak.' },
      { ikon: 'shield-check', metin: '**Doğru bilgi:** İçindekiler ve ağırlık etiketle aynı.' },
      { ikon: 'search', metin: '**Aranan kelimeler** başlıkta ve ilk cümlede.' },
      { ikon: 'copy', metin: '**Her pazaryeri için aynı metin** olabilir; başlığı kurallara göre kısalt.' },
    ] },
    // 10.3
    { id: 'b103', tur: 'bolum', no: '10.3', baslik: 'Pazaryeri ürün görselleri: Trendyol, Hepsiburada, Amazon', sure: 8, araclar: 'Photoroom, Claude, Canva' },
    { id: 'ana-gorsel', tur: 'canli', sahne: 'pazaryeri', ust: 'Ana görsel', baslik: 'Üç ortak kural', etiketler: [
      { ikon: 'square', baslik: 'Saf beyaz arka plan', metin: 'RGB 255, 255, 255 (#FFFFFF)' },
      { ikon: 'ban', baslik: 'Yazı, logo, filigran yok', metin: 'İndirim etiketi ek görsellere' },
      { ikon: 'maximize', baslik: 'Ürün kareyi doldursun', metin: 'Yaklaşık %85; kenarlarda az boşluk' },
    ] },
    { id: 'pazaryeri-tablo', tur: 'tablo', ust: 'Pazaryerine göre', baslik: 'Ölçüler ve kurallar', sik: true, basliklar: ['Pazaryeri', 'Önerilen ölçü', 'Not'], satirlar: [
      ['Trendyol', '1200 × 1800 piksel (dikey 2:3)', 'Ana görselde beyaz zemin; en fazla 8 görsel'],
      ['Hepsiburada', 'En az 600 × 600; önerilen 1200 × 1200 ve üstü', 'Beyaz zemin, JPG'],
      ['Amazon', 'Uzun kenar en az 1000 piksel (yakınlaştırma için)', 'Saf beyaz, ürün %85, gerçek ürün'],
    ], not: 'Kurallar kategoriye göre değişebilir; satıcı panelindeki güncel rehbere bak.' },
    { id: 'gorsel-seti', tur: 'kartlar', ust: 'Görsel seti', baslik: 'Bir ürüne altı görsel', sutun: 3, sik: true, kartlar: [
      { ikon: 'square', baslik: '1. Ana görsel', metin: 'Beyaz zemin, gerçek ürün', vurgu: true },
      { ikon: 'bath', baslik: '2. Kullanım', metin: 'Banyoda, elde' },
      { ikon: 'zoom-in', baslik: '3. Doku', metin: 'Yakın plan ayrıntı' },
      { ikon: 'ruler', baslik: '4. Ölçü', metin: 'Elde ya da yanında bir nesneyle' },
      { ikon: 'list', baslik: '5. Fayda', metin: 'İkonlu ek görsel' },
      { ikon: 'gift', baslik: '6. Paket', metin: 'Kutusu ve kargo paketi' },
    ] },
    { id: 'gercek-urun', tur: 'alinti', zemin: 'kirmizi', ust: 'En önemli kural', metin: 'Ana görselde ürün __gerçek__ olmalı.', alt: 'Arka planı değiştir, ışığı düzelt; ama ürünün rengini, şeklini ve etiketini yapay zekâyla değiştirme.' },
    { id: 'ek-gorsel-istek', tur: 'istek', ust: 'Fayda ek görseli', arac: 'Claude · Canva bağlayıcısı', kucuk: true, metin: EK_GORSEL_ISTEK },
    // 10.4
    { id: 'b104', tur: 'bolum', no: '10.4', baslik: 'Kampanya içerikleri: indirimler ve özel günler', sure: 8, araclar: 'Claude, ChatGPT' },
    { id: 'takvim', tur: 'tablo', ust: 'Kampanya takvimi', baslik: 'Yılın satış dönemleri', sik: true, basliklar: ['Ay', 'Dönem', 'Hazırlığa başla'], satirlar: [
      ['Şubat', 'Sevgililer Günü (14 Şubat)', 'Ocak ortası'],
      ['Mart', 'Kadınlar Günü (8 Mart)', 'Şubat sonu'],
      ['Mayıs', 'Anneler Günü (mayısın 2. pazarı)', 'Nisan ortası'],
      ['Haziran', 'Babalar Günü (haziranın 3. pazarı)', 'Mayıs sonu'],
      ['Ramazan ve Kurban Bayramı', 'Tarihi her yıl değişir', '3 hafta önce'],
      ['Kasım', '11.11, Efsane Kasım, Black Friday (son cuma)', 'Ekim ortası'],
      ['Aralık', 'Yılbaşı hediyeleri', 'Kasım sonu'],
    ], not: 'Pazaryerlerinin kendi kampanya dönemlerine katılım için satıcı panelini takip et.' },
    { id: 'kampanya-istek', tur: 'istek', ust: 'Kampanya paketi', arac: 'Claude · Köpük Atölyesi projesi', kucuk: true, metin: KAMPANYA_ISTEK },
    { id: 'kampanya-gorsel', tur: 'istek', ust: 'Kampanya görseli', arac: 'ChatGPT', kucuk: true, metin: KAMPANYA_GORSEL },
    { id: 'indirim-kural', tur: 'madde', ust: 'İndirim duyurusunda', baslik: 'Dürüst kampanya', maddeler: [
      { ikon: 'tag', metin: '**Eski fiyat gerçek olmalı:** İndirimden önceki 30 günün en düşük fiyatı.' },
      { ikon: 'calendar', metin: '**Başlangıç ve bitiş tarihi** açıkça yazılsın.' },
      { ikon: 'truck', metin: '**Koşullar net:** "Ücretsiz kargo" hangi tutarın üstünde?' },
      { ikon: 'timer', metin: '**Sahte geri sayım** ve "son 2 ürün" gibi uydurma baskı yok.' },
    ] },
    // 10.5
    { id: 'b105', tur: 'bolum', no: '10.5', baslik: 'Gerçek müşteri yorumlarını görsel ve videoya çevirmek', sure: 8, araclar: 'Claude, Canva' },
    { id: 'yorum-kural', tur: 'kartlar', ust: 'Yorum paylaşmanın kuralları', baslik: 'İzin, gizlilik, dürüstlük', sutun: 3, kartlar: [
      { ikon: 'message-circle', baslik: 'İzin al', metin: 'Paylaşmadan önce müşteriye sor' },
      { ikon: 'eye-off', baslik: 'Kişisel bilgiyi çıkar', metin: 'Ad yerine baş harf; adres, telefon, sipariş no yok' },
      { ikon: 'shield-check', baslik: 'Değiştirme', metin: 'Kısaltabilirsin; anlamı değiştiremezsin', vurgu: true },
    ] },
    { id: 'sahte-yorum', tur: 'alinti', zemin: 'kirmizi', ust: '1 Ağustos 2026\'dan beri', metin: 'Sahte yorum __yasak.__', alt: 'E-ticarette ürünü yalnızca satın alan değerlendirebilir; yorum satın almak ve olumsuz yorumu gizlemek yasak. Yapay zekâyla yorum ya da "müşteri fotoğrafı" üretme.' },
    { id: 'yorum-ornek', tur: 'istek', ust: 'Örnek yorum (temsilî)', arac: 'İzin alınmış müşteri mesajı', metin: YORUM_ORNEK },
    { id: 'yorum-istek', tur: 'istek', ust: 'Yorumu paylaşıma hazırla', arac: 'Claude', kucuk: true, metin: YORUM_ISTEK },
    { id: 'yorum-akis', tur: 'akis', ust: 'Yorumdan içeriğe', baslik: 'Görsel ve kısa video', adimlar: [
      { ikon: 'eye-off', baslik: 'Temizle', metin: 'Claude: kişisel bilgiler çıkar' },
      { ikon: 'layout-template', baslik: 'Görsel', metin: 'Canva: yorum şablonu, marka kiti' },
      { ikon: 'sparkles', baslik: 'Hareket', metin: 'Canva: Sihirli Animasyon' },
      { ikon: 'film', baslik: 'Video', metin: 'MP4: hikâye ve Reels' },
    ] },
    // 10.6
    { id: 'b106', tur: 'bolum', no: '10.6', baslik: 'Ürün, ambalaj ve baskı görselleri', sure: 7, araclar: 'Gemini, ChatGPT, Canva' },
    { id: 'uc-is', tur: 'kartlar', ust: 'Üretmeden önce gör', baslik: 'Üç iş', sutun: 3, kartlar: [
      { ikon: 'flask-conical', baslik: 'Yeni ürün fikri', metin: 'Takipçilere sor: "Hangisini üretelim?"' },
      { ikon: 'package', baslik: 'Ambalaj', metin: 'Kutu ve etiket tasarımını önceden gör' },
      { ikon: 'printer', baslik: 'Baskı', metin: 'Etiket, kartvizit, broşür' },
    ] },
    { id: 'yeni-urun', tur: 'istek', ust: 'Yeni ürünü görselleştir', arac: 'Gemini', kucuk: true, metin: YENI_URUN },
    { id: 'ambalaj-istek', tur: 'istek', ust: 'Ambalaj tasarımı', arac: 'ChatGPT', kucuk: true, metin: AMBALAJ_ISTEK },
    { id: 'baski-tablo', tur: 'tablo', ust: 'Baskı ölçüleri', baslik: '300 dpi\'da kaç piksel?', sik: true, basliklar: ['Baskı işi', 'Ölçü', 'Gereken piksel (300 dpi)'], satirlar: [
      ['Kartvizit', '85 × 55 mm', '1004 × 650'],
      ['Ürün etiketi', '60 × 40 mm', '709 × 472'],
      ['A5 broşür', '148 × 210 mm', '1748 × 2480'],
      ['A4 afiş', '210 × 297 mm', '2480 × 3508'],
    ], not: 'Matbaaya taşma paylı (her kenardan 3 mm) PDF gönder. Görsel küçükse önce yükselt (Modül 9.7).' },
    { id: 'baski-kural', tur: 'madde', ust: 'Matbaaya göndermeden önce', baslik: 'Baskı için dört kontrol', maddeler: [
      { ikon: 'ruler', metin: '**Doğru ölçü:** Canva\'da milimetreyle özel boyut.' },
      { ikon: 'maximize', metin: '**Yüksek çözünürlük:** 300 dpi; yapay zekâ görseli küçükse yükselt.' },
      { ikon: 'scissors', metin: '**Taşma payı ve kesim işaretleri:** "PDF Baskı" seçeneğinde.' },
      { ikon: 'palette', metin: '**Renkler ekrandan farklı çıkar:** Önce tek bir deneme baskısı al.' },
    ] },
    // 10.7
    { id: 'b107', tur: 'bolum', no: '10.7', baslik: 'Uygulama: bir ürünün tam içerik paketi', sure: 10, araclar: 'Bütün araçlar' },
    { id: 'paket-istek', tur: 'istek', ust: 'İçerik paketi planı', arac: 'Claude · Köpük Atölyesi projesi', kucuk: true, metin: PAKET_ISTEK },
    { id: 'paket', tur: 'kartlar', ust: 'Defne sabunu', baslik: 'Tam içerik paketi', sutun: 4, sik: true, kartlar: [
      { ikon: 'file-text', baslik: 'Açıklama', metin: 'Aranan kelimeli başlık, fayda' },
      { ikon: 'square', baslik: 'Ana görsel', metin: 'Beyaz zemin, gerçek ürün' },
      { ikon: 'list', baslik: 'Ek görsel', metin: 'Dört fayda, dört ikon' },
      { ikon: 'image', baslik: 'Gönderi: ürün', metin: 'Kanca başlıklı tasarım' },
      { ikon: 'message-circle', baslik: 'Gönderi: yorum', metin: 'İzinli müşteri yorumu' },
      { ikon: 'sparkles', baslik: 'Animasyon', metin: 'Canva ya da Kling' },
      { ikon: 'film', baslik: 'Kısa video', metin: 'Sesli, altyazılı Reels', vurgu: true },
      { ikon: 'list-checks', baslik: 'Kontrol listesi', metin: 'Yayından önce' },
    ] },
    { id: 'uygulama', tur: 'kartlar', ust: 'Uygulama', baslik: 'Kendi ürününün paketini hazırla', sutun: 3, kartlar: [
      { ikon: 'file-text', baslik: 'Yazı', metin: 'Başlık ve açıklama' },
      { ikon: 'image', baslik: 'Görsel', metin: 'Ana görsel, ek görsel, 2 gönderi' },
      { ikon: 'film', baslik: 'Hareket', metin: '1 animasyon, 1 kısa video' },
    ] },
    { id: 'ozet', tur: 'madde', ust: 'Modül 10 özeti', baslik: 'Neler öğrendik?', kucuk: true, maddeler: [
      { ikon: 'shield-check', metin: '**Ürün, güven, fayda, kampanya:** Önce güven, sonra satış.' },
      { ikon: 'search', metin: '**Açıklama:** Aranan kelimeli başlık; önce fayda, sonra özellik.' },
      { ikon: 'square', metin: '**Ana görsel:** Beyaz zemin, yazısız, gerçek ürün.' },
      { ikon: 'calendar', metin: '**Kampanya:** Takvim, dürüst indirim, net koşullar.' },
      { ikon: 'eye-off', metin: '**Yorum:** İzinli, kişisel bilgisiz, değiştirilmemiş; sahte yorum yok.' },
      { ikon: 'printer', metin: '**Baskı:** Doğru ölçü, 300 dpi, taşma payı.' },
    ] },
  ],
  dersler: [
    {
      no: '10.1', baslik: 'E-ticarette hangi içerikler satar?', sure: 7, araclar: 'Sunum',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `Onuncu modüle hoş geldin. Şimdiye kadar görsel, animasyon ve video üretmeyi öğrendik. Bu modülde hepsini doğrudan satışa çevireceğiz.`,
          `Ürün açıklaması yazacağız, pazaryerlerine uygun ürün görselleri hazırlayacağız, kampanya içerikleri ve müşteri yorumu görselleri yapacağız; ambalaj ve baskı işlerine bakacağız. Modülün sonunda da bir ürün için eksiksiz bir içerik paketi çıkaracağız.`,
        ]],
        ['goster', 'b101'],
        ['goster', 'turler'],
        ['soyle', [
          `E-ticarette dört tür içerik var.`,
          `Bir: Ürün içerikleri. Ürün nedir, nasıl kullanılır, kime uygundur?`,
          `İki: Güven içerikleri. Müşteri yorumları, paketleme videoları, ürünün nasıl yapıldığını gösteren sahne arkası.`,
          `Üç: Fayda içerikleri. İpuçları ve bilgiler. "Sabunun ömrünü uzatmanın üç yolu" gibi. Bunlar kaydedilir ve tekrar tekrar bakılır.`,
          `Dört: Kampanya içerikleri. İndirimler, özel günler, ücretsiz kargo.`,
        ]],
        ['goster', 'guven-neden'],
        ['soyle', [
          `Neden güveni öne çıkardım? Çünkü müşteri seni tanımıyor. Büyük bir markadan alışveriş yaparken düşünmeyiz; ama ilk kez gördüğümüz küçük bir markadan almadan önce "Gerçekten gelecek mi? Fotoğraftaki gibi mi?" diye sorarız.`,
          `Bu yüzden küçük bir markanın en güçlü satış aracı, gerçek müşteri yorumları, özenli bir paketleme ve ürünün arkasındaki emeği gösteren içeriklerdir.`,
        ]],
        ['goster', 'denge'],
        ['soyle', [
          `Bu dört türü haftaya dengeli dağıtmak gerekiyor. Örnek bir hafta: Pazartesi bir fayda içeriği, çarşamba ürün videomuz, perşembe paketleme videosu, cuma bir müşteri yorumu, pazar da hafta sonuna özel ücretsiz kargo.`,
          `Dikkat et: Beş içeriğin sadece biri kampanya. Her gönderi "satın al" derse insanlar takibi bırakır. Kampanya içeriği az olursa, paylaştığında daha çok dikkat çeker.`,
          `Bu planı her hafta Claude'a hazırlatmayı Modül 11'de otomatik hâle getireceğiz.`,
        ]],
      ],
    },
    {
      no: '10.2', baslik: 'Ürün açıklaması ve satış yazısı', sure: 9, araclar: 'Claude, pazaryeri arama çubuğu',
      akis: [
        ['goster', 'b102'],
        ['goster', 'ozellik-fayda'],
        ['soyle', [
          `İyi bir ürün açıklamasının sırrı tek bir ayrımda: özellik ve fayda.`,
          `Soldakiler özellik: soğuk işlem, zeytinyağı içerir, yüz gram. Bunlar doğru ama müşteriye bir şey hissettirmiyor.`,
          `Sağdakiler fayda: cildini kurutmadan temizler, yumuşacık bir köpük verir, haftalarca yeter. Müşteri faydayı satın alır.`,
          `Formül basit: Önce faydayı söyle, sonra özellikle kanıtla. "Cildini kurutmadan temizler; çünkü soğuk işlemle üretilir."`,
        ]],
        ['goster', 'aciklama-yapi'],
        ['soyle', [
          `Bir ürün açıklaması beş parçadan oluşur.`,
          `Bir: Başlık. Müşterilerin aradığı kelimelerle.`,
          `İki: İlk iki cümle. Faydayı anlatır; çoğu kişi sadece bunu okur.`,
          `Üç: Beş madde. Her maddede önce fayda, sonra özellik.`,
          `Dört: Kullanım ve saklama.`,
          `Beş: İçindekiler ve ağırlık.`,
        ]],
        ['goster', 'baslik-formul'],
        ['soyle', [
          `Başlık için bir formül: marka, ürün, aranan özellikler ve ölçü. Örneğin: Köpük Atölyesi El Yapımı Doğal Lavanta Sabunu Zeytinyağlı Soğuk İşlem Yüz Gram.`,
          `Peki müşterilerin hangi kelimeleri aradığını nereden bileceğiz? En kolay ve ücretsiz yol pazaryerinin kendi arama çubuğu.`,
        ]],
        ['yap', { ekran: 'Trendyol (ya da Hepsiburada) arama çubuğu', adimlar: [
          `Pazaryerinin sitesini aç; arama çubuğuna yavaşça **lavanta sabun** yaz, aramaya basma.`,
          `Açılan önerileri göster; 4-5 tanesini not al (örneğin "doğal", "el yapımı", "zeytinyağlı").`,
          `Aynısını **doğal sabun** için de yap.`,
        ] }],
        ['soyle', `Arama çubuğunun önerileri, insanların en çok yazdığı kelimeler. Bunları not aldım. Şimdi açıklamayı Claude'a yazdıracağım.`],
        ['goster', 'aciklama-istek'],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `Projede **Yeni sohbet** aç; isteği yapıştır, son satırdaki köşeli parantezin yerine not aldığın kelimeleri yaz, **Enter**.`,
          `Gelen başlığın karakter sayısını göster (Claude'a "başlık kaç karakter?" diye sorabilirsin).`,
          `İlk iki cümleyi ve maddeleri sesli oku.`,
        ], istek: ACIKLAMA_ISTEK }],
        ['dal', [
          { kosul: 'Açıklama kurallara uygunsa:', soyle: `Başlıkta aradığımız kelimeler var ve yüz karakterin altında. İlk iki cümle fayda anlatıyor; her madde fayda ile başlıyor. Sağlık iddiası yok. Bunu doğrudan kullanabiliriz.` },
          { kosul: 'Sağlık iddiası ya da abartı varsa:', soyle: `Bir maddede "cilt sorunlarına iyi gelir" yazmış. Bu bir sağlık iddiası; kozmetik üründe yazılamaz. Claude'a "üçüncü maddeden sağlık iddiasını çıkar" diyorum. Tek değişiklik.` },
        ]],
        ['goster', 'yazma-kural'],
        ['soyle', [
          `Yazarken dört kural.`,
          `Bir: Sağlık iddiası yok. "Egzamayı iyileştirir", "akneyi tedavi eder" gibi cümleler kozmetik ürünlerde yasak ve pazaryerleri bu ürünleri yayından kaldırabilir.`,
          `İki: Doğru bilgi. İçindekiler ve ağırlık, ürünün etiketindekiyle birebir aynı olmalı. Yapay zekâ bazen bilgi uydurabilir; kontrol et.`,
          `Üç: Aranan kelimeler başlıkta ve ilk cümlede olsun.`,
          `Dört: Her pazaryeri için aynı açıklamayı kullanabilirsin; sadece başlığı o pazaryerinin karakter sınırına göre kısalt.`,
        ]],
        ['sonuc', `Aranan kelimelerle yazılmış ürün başlığı ve fayda odaklı, beş parçalı ürün açıklaması.`],
        ['dikkat', `Pazaryerlerinin başlık karakter sınırları farklı ve değişebiliyor; satıcı panelinde kontrol et. [KONTROL ET]`],
      ],
    },
    {
      no: '10.3', baslik: 'Pazaryeri ürün görselleri: Trendyol, Hepsiburada, Amazon', sure: 8, araclar: 'Photoroom, Claude, Canva',
      akis: [
        ['goster', 'b103'],
        ['soyle', `Instagram'da göz alıcı, renkli görseller isteriz. Pazaryerinde ise kurallar farklı; özellikle ana görselde. Ana görsel, arama sonuçlarında ürününün yanında çıkan ilk görsel.`],
        ['goster', 'ana-gorsel'],
        ['soyle', [
          `Soldaki görsel bir Instagram gönderisi olarak güzel. Ama pazaryeri ana görseli olarak üç kuralı çiğniyor.`,
          `[>] Bir: Arka plan saf beyaz olmalı. Kırık beyaz ya da açık gri değil; tam beyaz.`,
          `[>] İki: Yazı, logo, indirim etiketi ve filigran olmamalı. Bunları ek görsellerde kullanırsın.`,
          `[>] Üç: Ürün kareyi doldurmalı; görselin yaklaşık yüzde seksen beşini kaplamalı. Kenarlarda sadece az bir boşluk kalır.`,
        ]],
        ['goster', 'pazaryeri-tablo'],
        ['soyle', [
          `Ölçüler pazaryerine göre değişiyor.`,
          `Trendyol bin iki yüze bin sekiz yüz piksellik dikey görseller öneriyor; ana görselde beyaz zemin istiyor ve bir ürüne en fazla sekiz görsel yüklenebiliyor.`,
          `Hepsiburada en az altı yüze altı yüz piksel istiyor; bin iki yüze bin iki yüz ve üstünü öneriyor.`,
          `Amazon'da uzun kenar en az bin piksel olmalı ki müşteri yakınlaştırabilsin. Arka plan saf beyaz, ürün yüzde seksen beş ve gerçek ürün olmalı.`,
          `Bu kurallar kategoriye göre değişebiliyor; mutlaka satıcı panelindeki güncel rehbere bak.`,
        ]],
        ['goster', 'gercek-urun'],
        ['soyle', [
          `Ve en önemli kural: Ana görselde ürün gerçek olmalı.`,
          `Yapay zekâyla arka planı değiştirebilirsin, ışığı düzeltebilirsin. Ama ürünün rengini, şeklini, etiketini değiştirmemelisin. Müşteriye gelen ürün, görseldekiyle aynı olmalı. Aksi hâlde iade ve kötü yorum gelir; pazaryeri ürününü kaldırabilir.`,
          `Bu yüzden ana görsel için Modül 5'te kullandığımız Photoroom'u seçiyorum. Photoroom ürünü kesip arka planı değiştiriyor; ürünün kendisine dokunmuyor.`,
        ]],
        ['yap', { ekran: 'Photoroom (photoroom.com)', adimlar: [
          `**urun-foto.jpg** dosyasını yükle; arka plan otomatik kaldırılsın.`,
          `**Arka plan** menüsünden **Beyaz** seç. [KONTROL ET]`,
          `**Boyutlandır** menüsünden özel ölçü **1200 × 1800** seç; ürünü kenarlarda az boşluk kalacak şekilde büyüt.`,
          `Gölgeyi **yumuşak** yap; **dışa aktar → JPG**; **ana-gorsel.jpg** olarak kaydet.`,
        ] }],
        ['soyle', `Ana görselimiz hazır: saf beyaz zemin, kareyi dolduran ve olduğu gibi duran bir sabun. Şimdi altı görsellik bir setin geri kalanına bakalım.`],
        ['goster', 'gorsel-seti'],
        ['soyle', [
          `Bir ürün sayfasında altı görsel olsun.`,
          `Bir: Ana görsel; beyaz zemin, gerçek ürün.`,
          `İki: Kullanım görseli; ürün banyoda, elde.`,
          `Üç: Doku; yakın plan, ayrıntı.`,
          `Dört: Ölçü; ürün elde ya da yanında bir nesneyle. Müşteri büyüklüğü anlasın, "küçükmüş" diye iade etmesin.`,
          `Beş: Fayda; ikonlu bir ek görsel.`,
          `Altı: Paket; kutusu ve kargo paketi.`,
          `Kullanım ve doku görsellerini Modül 5'te üretmiştik. Şimdi fayda ek görselini Claude ile Canva'da tasarlatacağız.`,
        ]],
        ['goster', 'ek-gorsel-istek'],
        ['yap', { ekran: 'Claude (Canva bağlayıcısı açık)', adimlar: [
          `Projede **Yeni sohbet** aç; isteği yapıştır, **Enter**.`,
          `Gelen üç seçeneği göster; birini seç, **Canva'da aç**.`,
          `Canva'da boş alana **ana-gorsel.jpg**'yi sürükle; **Paylaş → İndir → PNG**; **ek-gorsel.png** olarak kaydet.`,
        ], istek: EK_GORSEL_ISTEK }],
        ['dal', [
          { kosul: 'Tasarım iyi olduysa:', soyle: `Dört fayda, dört ikon; marka renklerimiz ve yazı tiplerimiz. Müşteri ürün sayfasında kaydırırken tek bakışta neden bizi seçmesi gerektiğini görüyor.` },
          { kosul: 'Yazılar kalabalıksa:', soyle: `Seçenekler biraz kalabalık oldu. Claude'a "her faydayı en fazla dört kelimeye indir" diyorum. Pazaryerinde görseller küçük görünür; az ve büyük yazı her zaman kazanır.` },
        ]],
        ['sonuc', `Photoroom'da pazaryeri kurallarına uygun ana görsel (ana-gorsel.jpg) ve Claude ile Canva'da tasarlanmış fayda ek görseli (ek-gorsel.png).`],
        ['dikkat', `Pazaryeri görsel ölçüleri ve kuralları resmî olmayan kaynaklardan derlendi; çekim günü satıcı panellerinden doğrula. Photoroom ücretsiz pakette filigran ekler. [KONTROL ET]`],
      ],
    },
    {
      no: '10.4', baslik: 'Kampanya içerikleri: indirimler ve özel günler', sure: 8, araclar: 'Claude, ChatGPT',
      akis: [
        ['goster', 'b104'],
        ['goster', 'takvim'],
        ['soyle', [
          `E-ticarette yılın belli dönemlerinde satışlar katlanır. Bu dönemlere hazırlıksız yakalanmamak için bir kampanya takvimi gerekir.`,
          `Şubatta Sevgililer Günü, martta Kadınlar Günü. Mayısın ikinci pazarı Anneler Günü; sabun gibi hediyelik ürünler için yılın en önemli günlerinden biri. Haziranın üçüncü pazarı Babalar Günü.`,
          `Ramazan ve Kurban bayramlarının tarihi her yıl değişir; takvime bakıp üç hafta önceden hazırlan.`,
          `Kasımda 11.11, Efsane Kasım ve kasımın son cuması Black Friday var. Aralıkta da yılbaşı hediyeleri.`,
          `Sağdaki sütuna dikkat: Hazırlığa en az üç hafta önce başla. Kampanya içeriklerini son gün hazırlarsan geç kalırsın.`,
        ]],
        ['soyle', `Anneler Günü için bir kampanya hazırlayalım. Üçlü Hediye Kutumuz, normal fiyatı üç yüz doksan dokuz lira. Bir ile on mayıs arası yüzde on beş indirim ve ücretsiz kargo. Bütün metinleri tek bir istekle Claude'a hazırlatacağım.`],
        ['goster', 'kampanya-istek'],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `Projede **Yeni sohbet** aç; isteği yapıştır, **Enter**.`,
          `Gelen beş metni sırayla göster; indirimli fiyatın her yerde **339,15 TL** olduğunu kontrol et.`,
        ], istek: KAMPANYA_ISTEK }],
        ['dal', [
          { kosul: 'Fiyat doğruysa:', soyle: `Beş metin geldi: gönderi, hikâye, Reels fikri, WhatsApp mesajı ve pazaryeri başlığı. İndirimli fiyatı her yerde üç yüz otuz dokuz lira on beş kuruş yazmış; son tarih de doğru. Yine de fiyatı ve tarihi her zaman kendin kontrol et.` },
          { kosul: 'Fiyat hesabı yanlışsa:', soyle: `Bir metinde indirimli fiyatı yanlış hesaplamış. İşte bu yüzden kontrol ediyoruz. Claude'a "indirimli fiyat 339,15 TL; bütün metinlerde düzelt" diyorum.` },
        ]],
        ['soyle', `Şimdi kampanya görseli. Görselin üstünde Türkçe yazı olacak; Türkçe yazıyı en düzgün yazan araçlardan biri ChatGPT, onu kullanıyorum.`],
        ['goster', 'kampanya-gorsel'],
        ['yap', { ekran: 'ChatGPT', adimlar: [
          `**Yeni sohbet** aç; isteği yapıştır, **Enter**.`,
          `Görsel gelince yazıları harf harf kontrol et (özellikle "Anneler Günü'ne" ve "%15").`,
          `İndir: **anneler-gunu.png**.`,
        ], istek: KAMPANYA_GORSEL }],
        ['dal', [
          { kosul: 'Yazılar doğruysa:', soyle: `Hediye kutusu, üç sabun, lavanta dalları ve "Anneme" kartı. Başlık okunaklı, tarih ve ücretsiz kargo bilgisi altta. Gönderi olarak kullanmaya hazır.` },
          { kosul: 'Yazıda hata varsa:', soyle: `Yazıda bir harf hatası var. Ya ChatGPT'den sadece o yazıyı düzeltmesini isterim ya da yazısız bir sürüm isteyip yazıyı Canva'da eklerim. İkinci yol her zaman garanti.` },
        ]],
        ['goster', 'indirim-kural'],
        ['soyle', [
          `Kampanya yaparken dört kural.`,
          `Bir: Eski fiyat gerçek olmalı. Türkiye'de indirim duyurusunda gösterilen eski fiyat, indirimden önceki otuz günün en düşük fiyatı olmalı. Fiyatı önce artırıp sonra "indirim" yapmak yasak.`,
          `İki: Kampanyanın başlangıç ve bitiş tarihi açıkça yazılsın.`,
          `Üç: Koşullar net olsun. Ücretsiz kargo her siparişte mi, belli bir tutarın üstünde mi?`,
          `Dört: Sahte geri sayım ya da "son iki ürün" gibi uydurma baskı yok. Hem yasal değil hem de güveni yıkar.`,
        ]],
        ['sonuc', `Anneler Günü kampanyası için gönderi, hikâye, Reels fikri, WhatsApp mesajı ve pazaryeri başlığı; ChatGPT'de Türkçe yazılı kampanya görseli (anneler-gunu.png).`],
        ['dikkat', `İndirim duyurusundaki "30 günün en düşük fiyatı" kuralı Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği'ne dayanır; çekim öncesi güncel hâlini ticaret.gov.tr'den kontrol et. [KONTROL ET]`],
      ],
    },
    {
      no: '10.5', baslik: 'Gerçek müşteri yorumlarını görsel ve videoya çevirmek', sure: 8, araclar: 'Claude, Canva',
      akis: [
        ['goster', 'b105'],
        ['soyle', `10.1'de güven içeriklerinin küçük markalar için en güçlü satış aracı olduğunu söylemiştik. En güçlü güven içeriği de gerçek bir müşterinin sözleri. Ama yorum paylaşmanın kuralları var.`],
        ['goster', 'yorum-kural'],
        ['soyle', [
          `Üç kural.`,
          `Bir: İzin al. Müşteri sana mesajla ya da pazaryerinde yorum yazmış olabilir; sosyal medyada paylaşmadan önce ona sor. "Yorumunuzu Instagram'da paylaşabilir miyiz?" demek yeterli.`,
          `İki: Kişisel bilgileri çıkar. Ad ve soyad yerine baş harfler; adres, telefon, sipariş numarası olmasın. Bunlar kişisel veri.`,
          `Üç: Yorumu değiştirme. Uzunsa kısaltabilirsin ama kelimeleri ve anlamı değiştiremezsin.`,
        ]],
        ['goster', 'sahte-yorum'],
        ['soyle', [
          `Ve çok önemli bir yasal değişiklik: 1 Ağustos 2026'dan beri e-ticarette bir ürünü yalnızca onu satın alan kişi değerlendirebiliyor. Yorum satın almak ve olumsuz yorumları gizlemek yasak.`,
          `Yapay zekâyla yorum yazmak ya da sahte "müşteri fotoğrafı" üretmek de aynı şekilde aldatıcı. Bu eğitimde bunu asla yapmıyoruz.`,
        ]],
        ['goster', 'yorum-ornek'],
        ['soyle', `Bu derste temsilî bir yorum kullanıyorum. Sen kendi hesabında sadece gerçek müşteri yorumlarını, izin alarak kullanacaksın. Bu yorumda müşterinin adı, soyadı, semti ve sipariş numarası var; bunları çıkarmamız gerekiyor.`],
        ['goster', 'yorum-istek'],
        ['yap', { ekran: 'Claude', adimlar: [
          `**Yeni sohbet** aç; isteği yapıştır, köşeli parantezin yerine örnek yorumu yapıştır, **Enter**.`,
          `Sonuçta adın "A. Y." olduğunu, semtin ve sipariş numarasının silindiğini göster; seçilen cümleyi oku.`,
        ], istek: YORUM_ISTEK }],
        ['soyle', [
          `Claude kişisel bilgileri çıkardı; ad soyad yerine sadece "A. Y." kaldı. Yorumun kelimelerine dokunmadı. Görsel için en etkili cümleyi de seçti: "Sabunu annem için almıştım, kokusuna bayıldı!"`,
        ]],
        ['goster', 'yorum-akis'],
        ['soyle', [
          `Şimdi bu cümleyi görsele ve kısa bir videoya çevireceğiz. Dört adım: Claude'la temizledik. Canva'da bir yorum şablonuna koyacağız ve marka kitimizi uygulayacağız. Sonra Sihirli Animasyon ile hareketlendirip MP4 olarak indireceğiz; hem hikâyede hem Reels'te kullanılır.`,
        ]],
        ['yap', { ekran: 'Canva', adimlar: [
          `Canva'da aramaya **müşteri yorumu Instagram gönderisi** yaz; sade bir şablon seç.`,
          `Yorum cümlesini ve **A. Y.** imzasını yerleştir; beş yıldız ikonunu bırak.`,
          `Sol menüden **Marka** → **Köpük Atölyesi** kitini uygula; boş alana **ana-gorsel.jpg**'yi koy.`,
          `**Canlandır → Sihirli Animasyon** ile hareket ekle (Modül 7.4); **Paylaş → İndir → MP4**: **yorum.mp4**. [KONTROL ET]`,
        ] }],
        ['dal', [
          { kosul: 'Görsel ve video hazırsa:', soyle: `Yorum kartımız hazır: marka renklerimiz, ürünümüz ve gerçek bir müşterinin sözleri. Video olarak da hareketli. Bu, bir reklamdan çok daha inandırıcı.` },
          { kosul: 'Şablon markaya uymazsa:', soyle: `Şablonun renkleri markamıza uymadı. Marka kitini uygulayınca renkler değişti ama yazı tipi aynı kaldı; yazıyı seçip marka yazı tipimizi kendim seçiyorum.` },
        ]],
        ['sonuc', `Kişisel bilgileri çıkarılmış, değiştirilmemiş müşteri yorumuyla Canva'da yorum görseli ve hareketli video (yorum.mp4).`],
        ['dikkat', `Sahte yorum düzenlemesi 1 Ağustos 2026'da yürürlüğe girdi; ayrıntıları ticaret.gov.tr'den kontrol et. Derste kullanılan yorum temsilîdir; ekranda bunu söyle. [KONTROL ET]`],
      ],
    },
    {
      no: '10.6', baslik: 'Ürün, ambalaj ve baskı görselleri', sure: 7, araclar: 'Gemini, ChatGPT, Canva',
      akis: [
        ['goster', 'b106'],
        ['goster', 'uc-is'],
        ['soyle', [
          `Yapay zekânın en çok zaman ve para kazandırdığı işlerden biri, bir şeyi üretmeden önce görmek. Üç iş var.`,
          `Bir: Yeni ürün fikri. Yeni bir sabun üretmeden önce görselini yapıp takipçilerine sorabilirsin: "Hangisini üretelim?" Hikâyede bir anket, hem fikir verir hem etkileşim getirir.`,
          `İki: Ambalaj. Kutuyu ya da etiketi bastırmadan önce nasıl görüneceğini görürsün.`,
          `Üç: Baskı işleri. Etiket, kartvizit, broşür.`,
        ]],
        ['goster', 'yeni-urun'],
        ['yap', { ekran: 'Gemini', adimlar: [
          `**Yeni sohbet** aç; **seri-1.png** dosyasını yükle; isteği yapıştır, **Enter**.`,
          `Sonucu **yeni-urun.png** olarak indir.`,
        ], istek: YENI_URUN }],
        ['soyle', [
          `Biberiye ve nane sabunumuz, lavanta sabunuyla aynı ailede: aynı şekil, aynı bant, aynı ışık. Sanki gerçekten üretmişiz gibi.`,
          `Bunu hikâyede iki seçenekli bir ankete koyabilirsin. Ama dikkat: Bu bir fikir görseli. Ürün henüz yokken bunu "satışta" diye paylaşamazsın.`,
        ]],
        ['goster', 'ambalaj-istek'],
        ['yap', { ekran: 'ChatGPT', adimlar: [
          `**Yeni sohbet** aç; **logo.png** dosyasını yükle; isteği yapıştır, **Enter**.`,
          `Sonucu **ambalaj.png** olarak indir.`,
        ], istek: AMBALAJ_ISTEK }],
        ['soyle', `Kraft kutu, kapakta logomuz, kenarlarda lavanta dalları. Matbaaya gitmeden kutunun nasıl duracağını gördük. Beğenmediğimiz bir şey varsa şimdi değiştirmek bedava; basıldıktan sonra pahalı.`],
        ['goster', 'baski-tablo'],
        ['soyle', [
          `Baskıda ekrandan farklı bir kural var: çözünürlük. Baskı için inç başına üç yüz nokta, yani üç yüz dpi gerekir.`,
          `Bir kartvizit seksen beşe elli beş milimetre; bunun için yaklaşık bine altı yüz elli piksel gerekir. Bir A4 afiş için iki bin dört yüz seksene üç bin beş yüz sekiz piksel.`,
          `Yapay zekâ görselleri çoğunlukla bin ile iki bin piksel arası. Kartvizit ve etiket için yeterli; ama A4 bir afiş için küçük kalabilir. O zaman Modül 9'daki gibi önce yükseltirsin.`,
        ]],
        ['goster', 'baski-kural'],
        ['soyle', [
          `Matbaaya göndermeden önce dört kontrol.`,
          `Bir: Doğru ölçü. Canva'da özel boyutu milimetre olarak seç.`,
          `İki: Yüksek çözünürlük. Üç yüz dpi.`,
          `Üç: Taşma payı ve kesim işaretleri. Kâğıt kesilirken birkaç milimetre kayabilir; bu yüzden tasarımı her kenardan üç milimetre taşırırız. Canva'da "PDF Baskı" seçeneğinde bunu işaretliyorsun.`,
          `Dört: Renkler ekrandan farklı çıkar. Ekran ışık verir, kâğıt vermez. Yüz tane basmadan önce bir deneme baskısı al.`,
        ]],
        ['yap', { ekran: 'Canva', adimlar: [
          `**Tasarım oluştur → Özel boyut**; birimi **mm** yap; **85 × 55**; marka kitinden bir kartvizit şablonu uygula.`,
          `**Paylaş → İndir → PDF Baskı**; **Kesim işaretleri ve taşma payı** kutusunu işaretle; Pro'da renk profili **CMYK** seçeneğini göster. [KONTROL ET]`,
        ] }],
        ['sonuc', `Yeni ürün fikri görseli (yeni-urun.png), hediye kutusu ambalaj tasarımı (ambalaj.png) ve Canva'da baskıya hazır, taşma paylı kartvizit PDF'i.`],
        ['dikkat', `Canva'da CMYK renk profili ve bazı baskı seçenekleri Pro pakette. Menü adları sürüme göre değişebilir. [KONTROL ET]`],
      ],
    },
    {
      no: '10.7', baslik: 'Uygulama: bir ürünün tam içerik paketi', sure: 10, araclar: 'Bütün araçlar',
      akis: [
        ['goster', 'b107'],
        ['soyle', [
          `Bu modülde ve önceki modüllerde öğrendiğimiz her şeyi bir ürün için birleştireceğiz. Ürünümüz Defne sabunu.`,
          `Bir ürünü satışa çıkarırken ihtiyacın olan her şeyi tek seferde hazırlarsan, aylarca o ürün için içerik derdin olmaz. Buna içerik paketi diyoruz.`,
          `Önce Claude'a bir üretim planı hazırlatacağım; Claude projemizdeki marka bilgilerini ve yöntemlerimizi biliyor.`,
        ]],
        ['goster', 'paket-istek'],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `Projede **Yeni sohbet** aç; isteği yapıştır, **Enter**.`,
          `Gelen planı yukarıdan aşağı kaydırarak göster; her parça için araç, dosya ve istek olduğunu göster; sondaki kontrol listesini oku.`,
        ], istek: PAKET_ISTEK }],
        ['soyle', [
          `Claude sekiz parçalık bir plan çıkardı. Her parçada hangi aracı kullanacağımızı, hangi dosyayla başlayacağımızı ve isteğin tam metnini yazdı. Yani artık sadece sırayla uygulamak kalıyor.`,
          `Ben bu planı çekimden önce uyguladım. Sonuçlara birlikte bakalım.`,
        ]],
        ['goster', 'paket'],
        ['yap', { ekran: 'Masaüstü, defne-paket klasörü', adimlar: [
          `**aciklama.txt**'yi aç; başlığı ve ilk iki cümleyi oku.`,
          `**ana-gorsel.jpg** ve **ek-gorsel.png**'yi göster.`,
          `**gonderi-1.png** ve **gonderi-2.png**'yi göster.`,
          `**animasyon.mp4** ve **video.mp4**'ü oynat.`,
        ] }],
        ['soyle', [
          `İşte Defne sabununun tam içerik paketi.`,
          `Aranan kelimelerle yazılmış bir başlık ve fayda odaklı bir açıklama. Beyaz zeminli, pazaryeri kurallarına uygun bir ana görsel ve ikonlu bir fayda görseli. Biri ürün, biri müşteri yorumu olmak üzere iki gönderi. Bir animasyon ve sesli, altyazılı kısa bir video.`,
          `Bu paketi hazırlamak bana yaklaşık bir buçuk saat sürdü. Bir ajansın bunu hazırlaması günler sürer.`,
        ]],
        ['goster', 'uygulama'],
        ['soyle', [
          `Şimdi sıra sende. Kendi ürünlerinden birini seç ve aynı paketi hazırla.`,
          `Yazı olarak başlık ve açıklama. Görsel olarak ana görsel, ek görsel ve iki gönderi. Hareket olarak bir animasyon ve bir kısa video. Claude'a aynı isteği kendi ürününle ver; planı sırayla uygula.`,
        ]],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. E-ticarette dört tür içerik var: ürün, güven, fayda ve kampanya; küçük markada önce güven gelir.`,
          `Açıklamada aranan kelimeli bir başlık yazıyor, önce faydayı sonra özelliği söylüyoruz. Pazaryeri ana görselinde beyaz zemin, yazısız ve gerçek ürün kullanıyoruz.`,
          `Kampanyaları takvime göre önceden hazırlıyor, indirimi dürüstçe duyuruyoruz. Müşteri yorumlarını izinle, kişisel bilgileri çıkararak ve değiştirmeden paylaşıyoruz; sahte yorum asla. Baskıda doğru ölçü, üç yüz dpi ve taşma payı kullanıyoruz.`,
          `Bir sonraki modülde bu işlerin bir kısmını yapay zekâya otomatik yaptıracağız.`,
        ]],
        ['sonuc', `Defne sabunu için Claude'la planlanmış ve uygulanmış sekiz parçalık içerik paketi.`],
      ],
    },
  ],
  kaynaklar: [
    `Trendyol görsel ölçüsü (1200 × 1800, 2:3) ve kuralları: [[Tenorshare rehberi|https://pixpretty.tenorshare.ai/tr/pazarlama/trendyol-fotograf-yukleme.html]], [[BirFatura: Trendyol ürün yükleme|https://birfatura.com/trendyol-urun-yukleme-nasil-yapilir-sartlari/]]. Resmî rehber satıcı panelinde. [KONTROL ET]`,
    `Hepsiburada görsel kuralları: [[BirFatura: Hepsiburada ürün yükleme|https://birfatura.com/hepsiburada-urun-yukleme-yollari/]]. Resmî rehber satıcı panelinde. [KONTROL ET]`,
    `Amazon ana görsel kuralları: [[Amazon: teknik görsel gereksinimleri|https://sellercentral.amazon.com/gp/help/external/G9FUUH87RBNXGKB7]], [[Helium 10 özeti|https://www.helium10.com/blog/amazon-image-requirements-101/]].`,
    `Sahte yorum düzenlemesi (1 Ağustos 2026): [[Chip Online|https://chip.com.tr/guncel/e-ticarette-sahte-yorum-donemi-kapaniyor-yeni-kurallar-yururlukte_184347.html]], [[Dünya Gazetesi|https://www.dunya.com/ekonomi/ticaret-bakanligi-acikladi-sahte-yorumlara-yaptirim-uygulanacak-haberi-842114]], [[Ticaret Bakanlığı: reklam yönetmeliği değişikliği|https://ticaret.gov.tr/haberler/ticaret-bakanligi-tarafindan-ticari-reklam-ve-haksiz-ticari-uygulamalar-yonetmeliginde-yapilan-degisikliklerle-tuketicilerin-aldatici-reklam-ve-ticari-uygulamalara-karsi-korunmasi-guclendiriliyor]].`,
    `İndirim duyurusu ve 30 günlük en düşük fiyat kuralı: Ticari Reklam ve Haksız Ticari Uygulamalar Yönetmeliği (ticaret.gov.tr). [KONTROL ET]`,
  ],
};
