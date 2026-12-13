// Modül 8 — Video Öncesi Planlama ve Yapay Zekâ ile Video Üretimi (72 dk)
const ASMR_ISTEK = `Dikey 9:16, 8 saniye. Çok yakın plan: Mor bir lavanta sabunu beyaz mermer tezgâhta duruyor. Parlak bir bıçak sabunu yavaşça ince bir dilim hâlinde kesiyor; dilim yumuşakça yana düşüyor, içinden kurutulmuş lavanta taneleri görünüyor. Kamera sabit. Ses: net ve tatlı bir kesme sesi (ASMR), arkada sessizlik. Müzik ve konuşma yok.`;

const AYRILMA_ISTEK = `Dikey 9:16, 8 saniye. Mor bir lavanta sabunu krem rengi sade bir zeminin önünde havada süzülüyor ve yavaşça içindeki malzemelere ayrılıyor: lavanta çiçekleri, zeytinyağı damlaları ve hindistancevizi yağı parçaları; her malzeme kendi yerinde havada asılı kalıyor. Yumuşak stüdyo ışığı. Kamera yavaşça etrafında dönüyor. Ses: yumuşak bir parıltı sesi. Konuşma yok.`;

const SENARYO_ISTEK = `Köpük Atölyesi'nin lavanta sabunu için 16 saniyelik dikey bir Reels videosu senaryosu yaz.
Fikir: Maskotumuz Baloncuk, loş ve dağınık bir banyoyu lavanta sabunuyla küçük bir spa'ya dönüştürüyor.
Yapı: kanca (ilk 1-2 saniye merak uyandırsın), gelişme ve kapanış.
4 sahne olsun. Her sahne için ayrı ayrı yaz: süre, görüntü, ekrandaki yazı, seslendirme.
Seslendirme toplam en fazla 30 kelime olsun; sıcak ve samimi bir kadın sesiyle okunacak.
Ekrandaki yazılar en fazla 5 kelime olsun.`;

const STORYBOARD_ISTEK = `Bu senaryoyu storyboard tablosuna çevir. Sütunlar: sahne no, süre, plan (geniş, orta, yakın, detay), kamera açısı ve hareketi, aksiyon, seslendirme ya da diyalog, ekrandaki yazı, bir sonraki sahneye geçiş.
Sonra her sahne için, projedeki animasyon stil tarifimizi kullanarak, o sahnenin başlangıç karesini üretecek tek bir görsel isteği yaz.`;

const STORYBOARD_GORSEL = `Bu karakter sayfasındaki Baloncuk'la 4 karelik bir storyboard sayfası hazırla. Dört dikey kare, 2×2 düzende; her karenin altında sahne numarası ve kısa açıklama olsun:
1) Yakın plan: Loş, dağınık bir banyo; aralık kapıdan Baloncuk şaşkın şaşkın bakıyor.
2) Orta plan: Baloncuk mermer tezgâhtaki mor lavanta sabununa sarılıyor; köpükler çıkıyor.
3) Geniş plan: Banyo köpüklerle dolmuş, mumlar yanıyor, ışık yumuşak; küçük bir spa.
4) Detay: Mermer tezgâhta lavanta sabunu; yanında göz kırpan Baloncuk.
Stil: sevimli 3B animasyon; lavanta moru, adaçayı yeşili ve krem tonları. Baloncuk her karede aynı.`;

const SAHNE2_KARE = `Bu karakter sayfasındaki Baloncuk'u şu sahnede göster: Ferah, krem tonlu bir banyoda beyaz mermer tezgâhın üzerinde mor bir lavanta sabunu duruyor; Baloncuk sabunun hemen yanında, ona sarılmak üzere kollarını açmış. Orta plan, göz hizası.
Stil: sevimli 3B animasyon, yumuşak ve sıcak gün ışığı; lavanta moru, adaçayı yeşili ve krem. Baloncuk hiç değişmesin. Dikey 9:16.`;

const FLOW_YAZI = `Dikey 9:16, 8 saniye. Geniş plan: Ferah, krem tonlu bir banyo yavaş yavaş beyaz köpüklerle doluyor. Küvetin kenarında mumlar yanıyor, vazodaki lavanta dalları hafifçe sallanıyor, ışık sıcak ve yumuşak. Küçük, yarı saydam, gökkuşağı yansımalı, sevimli bir sabun köpüğü karakteri köpüklerin üzerinde mutlulukla süzülüyor. Kamera çok yavaş geriye doğru açılıyor.
Ses: yumuşak köpük ve su sesleri, uzaktan hafif bir rüzgâr çanı. Konuşma ve müzik yok.
Stil: sevimli 3B animasyon.`;

const FLOW_KARE = `Baloncuk sabuna sarılıyor; sabunun üzerinden yumuşak beyaz köpükler yükselmeye başlıyor ve Baloncuk mutlulukla gözlerini kapatıyor. Kamera sabit, orta plan.
Ses: hafif köpük sesleri ve küçük, sevimli bir "mmm" sesi. Müzik yok.
Sabunun şekli ve rengi değişmesin.`;

const BANYO_BOS = `Bu görseldeki banyonun aynısını üret ama içinde hiçbir karakter olmasın: aynı küvet, aynı fayanslar, aynı mermer tezgâh, aynı ışık. Dikey format.`;

const KLING_SAHNE1 = `@Baloncuk, @Banyo'nun aralık kapısından içeri başını uzatıyor ve şaşkın şaşkın bakıyor; gözlerini kırpıştırıyor. Banyo loş ve dağınık, ışık soğuk. Yakın plan, göz hizası, kamera sabit. Stil: sevimli 3B animasyon. Dikey 9:16.`;

const KLING_SAHNE4 = `@Sabun, @Banyo'daki beyaz mermer tezgâhın üzerinde duruyor. @Baloncuk sabunun yanına süzülüyor ve kameraya göz kırpıyor. Detay plan; kamera sabuna çok yavaş yaklaşıyor. Sıcak, yumuşak ışık. Sabunun şekli, rengi ve deseni değişmesin. Stil: sevimli 3B animasyon. Dikey 9:16.`;

const OPENART_ISTEK = `Baloncuk sabuna sarılıyor; sabunun üzerinden yumuşak beyaz köpükler yükselmeye başlıyor ve Baloncuk mutlulukla gözlerini kapatıyor. Kamera sabit, orta plan. Sabunun şekli ve rengi değişmesin. Sevimli 3B animasyon.`;

const DUZELT_ISTEK = `Kling'de ürettiğim klipte sabunun şekli eriyormuş gibi değişiyor. Kullandığım istek şuydu:
[isteği buraya yapıştır]
Sorunun en olası sebebini tek cümleyle söyle ve isteği sadece tek bir değişiklikle yeniden yaz. Neyi değiştirdiğini ayrıca belirt.`;

module.exports = {
  kod: 'm08',
  baslik: 'Video Öncesi Planlama ve Yapay Zekâ ile Video Üretimi',
  ozet: `Çok izlenen kısa videonun kuralları ve çok beğeni alan yapay zekâ video formatları öğrenilir. Tek cümlelik fikir senaryoya, senaryo storyboard'a dönüştürülür; sahneler Google Flow (Veo 3.1), Kling O1, Hailuo ve Seedance ile referanslı ve tutarlı biçimde üretilir; beğenilmeyen klip tek değişiklikle düzeltilir.`,
  araclar: 'Claude, Gemini, Google Flow, Kling, OpenArt',
  hazirlik: [
    `8.2 için çekimden önce **Google Flow**'da ASMR ve "malzemelerine ayrılma" isteklerinden birer klip üret; masaüstüne **asmr-ornek.mp4** ve **ayrilma-ornek.mp4** olarak kaydet. Derste sadece oynatacaksın.`,
    `Masaüstünde şu dosyalar olsun: **baloncuk-karakter-sayfasi.png** (Modül 4), **baloncuk-banyo.png** (Modül 5.5), **seri-1.png** (Modül 5.5, lavanta sabunu).`,
    `Claude'daki **Köpük Atölyesi** projesinde Modül 7.2'deki **animasyon stil tarifi** kayıtlı olsun.`,
    `Google Flow (labs.google/flow) için günlük 50 kredin dolu olsun; derste iki klip üreteceksin. Kling'de **Baloncuk** elementi (Modül 5.6) kayıtlı olsun; derste iki element daha ekleyip iki klip üreteceksin. OpenArt'ta iki klip için yeterli kredi olsun. Her klip için çekimden önce aynı istekle bir **yedek** üret. [KONTROL ET]`,
    `Bu modülde üretilen dört klip (sahne-1 … sahne-4) Modül 9'da seslendirilip kurgulanacak; dosya adlarını kılavuzdaki gibi kaydet.`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 8', baslik: 'Video Öncesi Planlama ve Yapay Zekâ ile Video Üretimi', alt: 'Fikirden senaryoya, storyboard\'dan sesli kliplere', bilgi: '9 ders · 75 dakika' },
    // 8.1
    { id: 'b81', tur: 'bolum', no: '8.1', baslik: 'Çok izlenen kısa video nasıl olur?', sure: 7 },
    { id: 'sinyaller', tur: 'kartlar', ust: 'Instagram neye bakıyor?', baslik: 'Üç sinyal', sutun: 3, kartlar: [
      { ikon: 'timer', baslik: 'İzlenme süresi', metin: 'Videonun ne kadarı izlendi? Sonuna kadar mı, tekrar mı?', vurgu: true },
      { ikon: 'heart', baslik: 'Beğeni', metin: 'Takipçiler içeriği seviyor mu?' },
      { ikon: 'send', baslik: 'Gönderme', metin: 'Kaç kişi arkadaşına gönderdi? Yeni kişilere ulaşmanın anahtarı.' },
    ], not: 'Instagram\'ın başı Adam Mosseri\'nin 2025 açıklamalarına göre.' },
    { id: 'sureler', tur: 'tablo', ust: 'Ne kadar uzun?', baslik: 'Platforma göre süre', sik: true, basliklar: ['Platform', 'Üst sınır', 'Ürün videosu için önerim'], satirlar: [
      ['Instagram Reels', '3 dakika', '15–30 saniye'],
      ['TikTok', '60 dakikaya kadar yükleme', '15–45 saniye'],
      ['YouTube Shorts', '3 dakika', '20–45 saniye'],
    ], not: 'Öneriler resmî değil. Sonuna kadar izlenen kısa video, yarıda bırakılan uzun videodan iyidir.' },
    { id: 'reels-yapi', tur: 'canli', sahne: 'zaman', ust: '15 saniyelik Reels', baslik: 'Saniye saniye yapı', toplam: 15, parcalar: [
      { bas: 0, son: 2, ad: 'Kanca', metin: 'Merak ya da şaşkınlık', vurgu: true },
      { bas: 2, son: 5, ad: 'Merak', metin: 'Soru büyür' },
      { bas: 5, son: 11, ad: 'Gösterim', metin: 'Ürün iş başında' },
      { bas: 11, son: 13, ad: 'Sonuç', metin: 'Fayda, çağrı' },
      { bas: 13, son: 15, ad: 'Döngü', metin: 'Başa bağlanır' },
    ] },
    { id: 'kanca', tur: 'kartlar', ust: 'İlk saniye', baslik: 'Dört kanca türü', sutun: 4, sik: true, kartlar: [
      { ikon: 'circle-help', baslik: 'Soru', metin: '"Bu banyoya ne oldu?"' },
      { ikon: 'sparkles', baslik: 'Şaşırtıcı görüntü', metin: 'Dağa dönüşmüş dev bir sabun' },
      { ikon: 'scissors', baslik: 'Yarım hareket', metin: 'Bıçak sabuna değmek üzere' },
      { ikon: 'repeat', baslik: 'Önce / sonra', metin: '"Önce" karesiyle aç' },
    ], not: 'Logo, "merhaba" ve uzun giriş ilk saniyeye konmaz.' },
    { id: 'tempo', tur: 'madde', ust: 'İzletmek için', baslik: 'Tempo, yazı ve son', maddeler: [
      { ikon: 'zap', metin: '**Tempo:** 2-3 saniyede bir görüntü değişsin.' },
      { ikon: 'type', metin: '**Ekrana yazı:** Sesi kapalı izleyen de anlasın.' },
      { ikon: 'captions', metin: '**Altyazı:** Seslendirme varsa mutlaka (Modül 9).' },
      { ikon: 'repeat', metin: '**Döngü sonu:** Son kare ilk kareye bağlansın.' },
    ] },
    // 8.2
    { id: 'b82', tur: 'bolum', no: '8.2', baslik: 'Çok beğeni alan yapay zekâ video formatları', sure: 8 },
    { id: 'formatlar', tur: 'kartlar', ust: 'Altı format', baslik: 'Yapay zekâ videolarında çok tutanlar', sutun: 3, sik: true, kartlar: [
      { ikon: 'message-circle', baslik: 'Konuşan ürün', metin: 'Sabun kendini anlatıyor' },
      { ikon: 'audio-lines', baslik: 'Yapay zekâ ASMR', metin: 'Kesilen sabun, köpük sesi' },
      { ikon: 'house', baslik: 'Minyatür dünya', metin: 'Dev ürün, minik insanlar' },
      { ikon: 'layers', baslik: 'Malzemelerine ayrılma', metin: 'Ürün içindekilere ayrılıyor' },
      { ikon: 'repeat', baslik: 'Önce / sonra', metin: 'Dağınık banyo, spa banyosu' },
      { ikon: 'smile', baslik: 'Maskot dizisi', metin: 'Her hafta aynı karakter' },
    ] },
    { id: 'neden-format', tur: 'tablo', ust: 'Neden işe yarıyor?', baslik: 'Her format bir sinyale çalışır', sik: true, basliklar: ['Format', 'Neden işe yarar?', 'Sinyal'], satirlar: [
      ['Yapay zekâ ASMR', 'Rahatlatır; sonuna kadar, tekrar tekrar izlenir', 'İzlenme süresi'],
      ['Minyatür dünya', 'Ayrıntıya bakılır, şaşırtır', 'Gönderme'],
      ['Malzemelerine ayrılma', 'Merak ve bilgi birlikte', 'Kaydetme'],
      ['Önce / sonra', 'Sonucu görmek için izlenir', 'İzlenme süresi'],
      ['Konuşan ürün', 'Eğlenceli ve karakterli', 'Gönderme'],
      ['Maskot dizisi', 'Bir sonraki bölümü merak ettirir', 'Takip'],
    ] },
    { id: 'asmr-istek', tur: 'istek', ust: 'Hazır istek: yapay zekâ ASMR', arac: 'Google Flow', kucuk: true, metin: ASMR_ISTEK },
    { id: 'ayrilma-istek', tur: 'istek', ust: 'Hazır istek: malzemelerine ayrılma', arac: 'Google Flow', kucuk: true, metin: AYRILMA_ISTEK },
    // 8.3
    { id: 'b83', tur: 'bolum', no: '8.3', baslik: 'Hikâye fikrinden senaryoya', sure: 8, araclar: 'Claude' },
    { id: 'hikaye-yapi', tur: 'akis', ust: 'Kısa videonun hikâyesi', baslik: 'Kanca, gelişme, kapanış', adimlar: [
      { ikon: 'hand', baslik: 'Kanca', metin: 'İlk 1-2 saniye: merak' },
      { ikon: 'trending-up', baslik: 'Gelişme', metin: 'Sorun ve çözüm: ürün iş başında' },
      { ikon: 'flag', baslik: 'Kapanış', metin: 'Sonuç, marka, çağrı' },
    ] },
    { id: 'fikir', tur: 'alinti', zemin: 'koyu', ust: 'Fikir tek cümle', metin: 'Baloncuk, dağınık bir banyoyu\n__küçük bir spa\'ya dönüştürüyor.__', alt: 'Tek cümleyle anlatamıyorsan fikir henüz hazır değil.' },
    { id: 'senaryo-istek', tur: 'istek', ust: 'Fikirden senaryoya', arac: 'Claude · Köpük Atölyesi projesi', kucuk: true, metin: SENARYO_ISTEK },
    { id: 'senaryo-zaman', tur: 'canli', sahne: 'zaman', ust: 'Senaryomuz', baslik: '16 saniye, dört sahne', toplam: 16, parcalar: [
      { bas: 0, son: 3, ad: 'Sahne 1', metin: 'Kapıdan bakan Baloncuk' },
      { bas: 3, son: 8, ad: 'Sahne 2', metin: 'Sabuna sarılma, köpük' },
      { bas: 8, son: 13, ad: 'Sahne 3', metin: 'Banyo spa\'ya dönüşüyor', vurgu: true },
      { bas: 13, son: 16, ad: 'Sahne 4', metin: 'Ürün ve göz kırpma' },
    ] },
    { id: 'kelime-sure', tur: 'madde', ust: 'Seslendirme ölçüsü', baslik: 'Saniye kadar kelime', maddeler: [
      { ikon: 'timer', metin: 'Türkçe konuşmada saniyede yaklaşık **2-2,5 kelime.**' },
      { ikon: 'clapperboard', metin: '16 saniyelik video: en fazla **30-35 kelime.**' },
      { ikon: 'type', metin: 'Ekrandaki yazı seslendirmenin **tekrarı değil, özeti.**' },
      { ikon: 'quote', metin: 'Diyalog varsa **kısa** ve tırnak içinde.' },
    ] },
    // 8.4
    { id: 'b84', tur: 'bolum', no: '8.4', baslik: 'Storyboard: plan, açı, süre, geçiş, aksiyon ve diyalog notları', sure: 11, araclar: 'Claude, Gemini' },
    { id: 'planlar', tur: 'canli', sahne: 'planlar', ust: 'Plan türleri', baslik: 'Kamera ne kadar yakın?', ogeler: [
      { ad: 'Geniş plan', metin: 'Ortamı gösterir', olcek: 1 },
      { ad: 'Orta plan', metin: 'Karakter ve ürün birlikte', olcek: 1.8, x: '40%', y: '68%' },
      { ad: 'Yakın plan', metin: 'Duygu ve ifade', olcek: 2.8, x: '28%', y: '66%' },
      { ad: 'Detay', metin: 'Doku ve ayrıntı', olcek: 3.1, x: '50%', y: '72%' },
    ] },
    { id: 'acilar', tur: 'kartlar', ust: 'Kamera açısı', baslik: 'Nereden bakıyoruz?', sutun: 4, sik: true, kartlar: [
      { ikon: 'eye', baslik: 'Göz hizası', metin: 'Doğal, samimi' },
      { ikon: 'arrow-down', baslik: 'Tepeden', metin: 'Masa düzeni; karakter sevimli görünür' },
      { ikon: 'arrow-up', baslik: 'Alttan', metin: 'Ürün büyük ve güçlü görünür' },
      { ikon: 'scan-face', baslik: 'Karakterin gözünden', metin: 'İzleyici sahnenin içinde' },
    ] },
    { id: 'gecisler', tur: 'kartlar', ust: 'Geçişler', baslik: 'Sahneden sahneye', sutun: 4, sik: true, kartlar: [
      { ikon: 'scissors', baslik: 'Kesme', metin: 'En yaygın; doğrudan yeni sahne' },
      { ikon: 'repeat', baslik: 'Eşleşen geçiş', metin: 'Benzer şekil ya da hareketle bağlanır' },
      { ikon: 'arrow-right', baslik: 'Kayma', metin: 'Kamera kayarak yeni sahneye' },
      { ikon: 'moon', baslik: 'Kararma', metin: 'Zamanın geçtiğini anlatır' },
    ] },
    { id: 'storyboard-tablo', tur: 'tablo', ust: 'Storyboard tablosu', baslik: 'Her sahne bir satır', sik: true, basliklar: ['Sahne', 'Süre', 'Plan ve kamera', 'Aksiyon', 'Ses ve yazı', 'Geçiş'], satirlar: [
      ['1', '0–3 sn', 'Yakın, göz hizası, sabit', 'Baloncuk kapıdan bakıyor', 'Kapı gıcırtısı · "Bu banyoya ne oldu?"', 'Kesme'],
      ['2', '3–8 sn', 'Orta, göz hizası, sabit', 'Sabuna sarılıyor, köpük çıkıyor', '"Bazen tek bir koku her şeyi değiştirir."', 'Eşleşen: köpük'],
      ['3', '8–13 sn', 'Geniş, yavaşça açılan', 'Banyo spa\'ya dönüşüyor', '"…banyon küçük bir spa\'ya dönüşsün."', 'Kesme'],
      ['4', '13–16 sn', 'Detay, yavaşça yaklaşan', 'Baloncuk göz kırpıyor', '"Köpük Atölyesi." · logo', 'Döngü'],
    ] },
    { id: 'storyboard-istek', tur: 'istek', ust: 'Senaryodan storyboard\'a', arac: 'Claude', kucuk: true, metin: STORYBOARD_ISTEK },
    { id: 'storyboard-gorsel', tur: 'istek', ust: 'Storyboard\'u görsel olarak hazırla', arac: 'Gemini', kucuk: true, metin: STORYBOARD_GORSEL },
    { id: 'sesli-taslak', tur: 'akis', ust: 'Sesli taslak', baslik: 'Kredi harcamadan videoyu izle', adimlar: [
      { ikon: 'image', baslik: 'Kareleri ayır', metin: 'Dört kare, dört dosya' },
      { ikon: 'scissors', baslik: 'CapCut\'a diz', metin: '3, 5, 5, 3 saniye' },
      { ikon: 'mic', baslik: 'Sesli oku', metin: 'Telefonla geçici kayıt' },
      { ikon: 'eye', baslik: 'İzle ve düzelt', metin: 'Önce sessiz, sonra sesli' },
    ], not: 'Ses geçici, kareler taslak. Amaç hatayı video üretmeden bulmak.' },
    // 8.5
    { id: 'b85', tur: 'bolum', no: '8.5', baslik: 'Video modelleri haritası: Veo 3.1, Kling O1, Hailuo, Seedance ve OpenArt', sure: 7 },
    { id: 'model-harita', tur: 'tablo', ust: 'Video modelleri', baslik: 'Kim, nerede, neyde güçlü?', sik: true, basliklar: ['Model', 'Nerede?', 'Güçlü yanı'], satirlar: [
      ['Veo 3.1', 'Google Flow, Gemini', 'Görüntüyle birlikte ses: efekt, ortam, konuşma'],
      ['Kling O1 ve sonrası', 'kling.ai, OpenArt', 'Referanslı üretim: karakter, ürün, mekân'],
      ['Hailuo', 'hailuoai.video, OpenArt', 'Canlı hareket ve fizik: su, köpük, düşme'],
      ['Seedance 2.0', 'Dreamina, CapCut, OpenArt', 'Çok çekimli anlatım, sinematik kamera'],
      ['OpenArt', 'openart.ai', 'Hepsi tek yerde; karakter ve storyboard'],
    ] },
    { id: 'model-sec', tur: 'madde', ust: 'Hangi işe hangi model?', baslik: 'İşe göre seç', maddeler: [
      { ikon: 'volume-2', metin: '**Sesli tek sahne:** Veo 3.1' },
      { ikon: 'smile', metin: '**Aynı karakter, birçok sahne:** Kling O1' },
      { ikon: 'droplets', metin: '**Su, köpük, hızlı hareket:** Hailuo' },
      { ikon: 'clapperboard', metin: '**Birden fazla çekim tek videoda:** Seedance' },
      { ikon: 'layers', metin: '**Kararsızsan:** OpenArt\'ta aynı isteği dene' },
    ] },
    { id: 'kosullar', tur: 'tablo', ust: 'Ücretsiz kullanım', baslik: 'Kredi, filigran, ticari kullanım', sik: true, basliklar: ['Araç', 'Ücretsiz', 'Dikkat'], satirlar: [
      ['Google Flow', 'Günde 50 kredi', 'Veo 3.1 Lite: 8 sn, 720p'],
      ['Kling', 'Kredi (düzeni değişiyor)', 'Filigran; ticari kullanım ücretli'],
      ['Hailuo', 'Tek seferlik deneme kredisi', 'Filigran'],
      ['Seedance', 'Dreamina\'da günlük kredi', 'Filigran; gerçek yüz yüklenemez'],
      ['OpenArt', 'Deneme kredisi', 'Ticari kullanım ücretli'],
    ], not: 'Koşullar sık değişir; çekim ve abonelik öncesi fiyat sayfasına bak.' },
    { id: 'sora', tur: 'alinti', zemin: 'koyu', ust: 'Araçlar değişir', metin: 'Sora, 26 Nisan 2026\'da __kapandı.__', alt: 'Mantık kalır: iyi istek, referans görsel, kontrol. Model adı değişse de yöntem aynı.' },
    // 8.6
    { id: 'b86', tur: 'bolum', no: '8.6', baslik: 'Google Flow ile Veo 3.1: yazıdan ve kareden sesli klip', sure: 10, araclar: 'Google Flow, Gemini' },
    { id: 'flow-modlar', tur: 'kartlar', ust: 'Google Flow', baslik: 'Üç yoldan video', sutun: 3, kartlar: [
      { ikon: 'type', baslik: 'Yazıdan video', metin: 'Sahneyi yazarak tarif et' },
      { ikon: 'image', baslik: 'Karelerden video', metin: 'Başlangıç (ve bitiş) karesinden' },
      { ikon: 'layers', baslik: 'Malzemelerden video', metin: 'En fazla 3 referans: karakter, ürün, mekân' },
    ], not: 'Aralık 2026: Flow\'da Veo 3.1 Lite ve Omni Flash var; günde 50 ücretsiz kredi.' },
    { id: 'flow-yazi-istek', tur: 'istek', ust: 'Sahne 3: yazıdan sesli video', arac: 'Google Flow · Veo 3.1', kucuk: true, metin: FLOW_YAZI },
    { id: 'flow-kare-istek', tur: 'istek', ust: 'Sahne 2: başlangıç karesinden video', arac: 'Google Flow · Veo 3.1', kucuk: true, metin: FLOW_KARE },
    { id: 'video-formul', tur: 'kartlar', ust: 'Video isteminin yapısı', baslik: 'İlk kareden sonra ne olacak?', sutun: 3, sik: true, kartlar: [
      { ikon: 'image', baslik: 'İlk kare', metin: 'Hareketten hemen önce' },
      { ikon: 'move', baslik: 'Ana hareket', metin: 'Sabuna sarılıyor' },
      { ikon: 'sparkles', baslik: 'Tepki', metin: 'Köpük, gözler kapanır' },
      { ikon: 'video', baslik: 'Kamera', metin: 'Sabit, orta plan' },
      { ikon: 'volume-2', baslik: 'Ses', metin: 'Köpük, müzik yok' },
      { ikon: 'lock', baslik: 'Korunacak', metin: 'Sabunun şekli, rengi' },
    ] },
    { id: 'flow-ipucu', tur: 'madde', ust: 'İyi sonuç için', baslik: 'Flow\'da dört ipucu', maddeler: [
      { ikon: 'clapperboard', metin: '**Tek sahne, tek ana hareket.**' },
      { ikon: 'volume-2', metin: 'Sesi **ayrı bir cümlede** tarif et.' },
      { ikon: 'ban', metin: 'Konuşma istemiyorsan yaz: **"Konuşma ve müzik yok."**' },
      { ikon: 'coins', metin: 'Önce **tek çıktı** üret; beğenirsen çoğalt.' },
    ] },
    // 8.7
    { id: 'b87', tur: 'bolum', no: '8.7', baslik: 'Kling O1 ile referanslı üretim: karakter, ortam ve sahne sürekliliği', sure: 10, araclar: 'Gemini, Kling' },
    { id: 'element-akis', tur: 'akis', ust: 'Kling elementleri', baslik: 'Bir kez kaydet, her sahnede kullan', adimlar: [
      { ikon: 'bookmark', baslik: 'Kaydet', metin: 'Baloncuk, Sabun, Banyo' },
      { ikon: 'at-sign', baslik: 'İstekte çağır', metin: '@Baloncuk, @Sabun' },
      { ikon: 'clapperboard', baslik: 'Sahneyi üret', metin: 'Aynı karakter, aynı mekân' },
      { ikon: 'repeat', baslik: 'Devam et', metin: 'Son kare, sonraki sahnenin ilk karesi' },
    ] },
    { id: 'sureklilik', tur: 'madde', ust: 'Sahne sürekliliği', baslik: 'Sahneler aynı dünyada geçmeli', maddeler: [
      { ikon: 'sun', metin: '**Aynı ışık** ve günün aynı saati.' },
      { ikon: 'arrow-right', metin: '**Aynı yön:** Karakter sağa çıktıysa sonraki sahneye soldan girsin.' },
      { ikon: 'sparkles', metin: '**Aynı ayrıntı:** Baloncuk\'un lavanta dalı her sahnede.' },
      { ikon: 'film', metin: '**Son kare = ilk kare:** Bir sahnenin son karesiyle sonrakini başlat.' },
    ] },
    { id: 'kling-sahne1', tur: 'istek', ust: 'Sahne 1: elementlerle', arac: 'Kling O1', kucuk: true, metin: KLING_SAHNE1 },
    { id: 'kling-sahne4', tur: 'istek', ust: 'Sahne 4: elementlerle', arac: 'Kling O1', kucuk: true, metin: KLING_SAHNE4 },
    { id: 'yan-yana', tur: 'madde', ust: 'Tutarlılık testi', baslik: 'Dört sahneyi yan yana koy', maddeler: [
      { ikon: 'smile', metin: '**Karakter:** Yüz, gözler, lavanta dalı ve boyut aynı mı?' },
      { ikon: 'package', metin: '**Ürün:** Şekli, rengi ve deseni aynı mı?' },
      { ikon: 'sun', metin: '**Dünya:** Işık, renkler ve yön birbirini tutuyor mu?' },
      { ikon: 'users', metin: '**Göz testi:** Bilmeyen birine sor: "Hepsi aynı karakter mi?"' },
    ] },
    // 8.8
    { id: 'b88', tur: 'bolum', no: '8.8', baslik: 'OpenArt\'ta Hailuo ve Seedance: aynı sahne, farklı modeller', sure: 8, araclar: 'OpenArt, CapCut' },
    { id: 'olcutler', tur: 'kartlar', ust: 'Nasıl karşılaştırırız?', baslik: 'Dört ölçüt', sutun: 4, kartlar: [
      { ikon: 'move', baslik: 'Hareket', metin: 'Akıcı mı, doğal mı?' },
      { ikon: 'sun', baslik: 'Işık', metin: 'Stil tarifine uyuyor mu?' },
      { ikon: 'shield-check', baslik: 'Ürün', metin: 'Sabun baştan sona aynı mı?', vurgu: true },
      { ikon: 'smile', baslik: 'Karakter', metin: 'Baloncuk tanınıyor mu?' },
    ] },
    { id: 'openart-istek', tur: 'istek', ust: 'Aynı sahne, iki model', arac: 'OpenArt · Hailuo ve Seedance', kucuk: true, metin: OPENART_ISTEK },
    { id: 'model-sonuc', tur: 'tablo', ust: 'Genel tablo', baslik: 'Sonuçlar genellikle şöyle', sik: true, basliklar: ['Model', 'Genellikle güçlü', 'Dikkat'], satirlar: [
      ['Hailuo', 'Akıcı hareket, su ve köpük', 'Ürün ayrıntısı değişebilir'],
      ['Seedance', 'Sinematik kamera, çok çekim', 'Gerçek insan yüzü yüklenemez'],
      ['Kling', 'Karakter ve ürün tutarlılığı', 'Kredi maliyeti yüksek'],
      ['Veo 3.1', 'Sesle birlikte üretim', 'Ücretsizde 720p'],
    ], not: 'Sonuçlar her denemede değişir; kendi sahnende karşılaştır.' },
    { id: 'capcut-seedance', tur: 'madde', ust: 'Seedance başka nerede?', baslik: 'CapCut ve Dreamina', maddeler: [
      { ikon: 'scissors', metin: '**CapCut**\'ta yapay zekâ video aracının içinde: kurguya geçmeden klip üret.' },
      { ikon: 'gift', metin: '**Dreamina**\'da günlük ücretsiz kredi.' },
      { ikon: 'ban', metin: 'Ücretsiz çıktılar filigranlı; gerçek insan yüzü yüklenemiyor.' },
    ] },
    // 8.9
    { id: 'b89', tur: 'bolum', no: '8.9', baslik: 'Beğenilmeyen klibi düzeltmek', sure: 6, araclar: 'Claude, Kling' },
    { id: 'sorun-cozum', tur: 'tablo', ust: 'Sorun, sebep, tek değişiklik', baslik: 'Klip neden olmadı?', sik: true, basliklar: ['Sorun', 'En olası sebep', 'Tek değişiklik'], satirlar: [
      ['Ürün bozuluyor', 'Çok fazla hareket', '"Ürün sabit kalsın"'],
      ['Karakter değişiyor', 'Referans yok', 'Element ya da başlangıç karesi ekle'],
      ['Kamera savruluyor', 'Kamera tarif edilmedi', '"Kamera sabit"'],
      ['Karakterler iç içe geçiyor', 'İlk karede çok yakınlar', 'Aradaki mesafeyi aç'],
      ['Eller bozuluyor', 'Hareket karmaşık', 'Hareketi sadeleştir'],
      ['Işık her sahnede farklı', 'Stil tarifi yok', 'Stil tarifini ekle'],
      ['Yazı bozuk', 'Modeller yazıda zayıf', 'Yazıyı CapCut\'ta ekle'],
      ['İstenmeyen ses', 'Ses tarif edilmedi', '"Konuşma ve müzik yok"'],
    ] },
    { id: 'kredi', tur: 'madde', ust: 'Kredi tasarrufu', baslik: 'Az denemeyle doğru klip', maddeler: [
      { ikon: 'coins', metin: 'Önce **en ucuz modelde** ve **tek çıktıyla** dene.' },
      { ikon: 'timer', metin: 'Önce **kısa süre** (5 saniye) iste.' },
      { ikon: 'target', metin: 'Her denemede **tek değişiklik.**' },
      { ikon: 'badge-check', metin: 'Beğenince **kaliteli sürümü** üret.' },
    ] },
    { id: 'duzelt-istek', tur: 'istek', ust: 'Sorunu Claude\'a çözdür', arac: 'Claude', kucuk: true, metin: DUZELT_ISTEK },
    { id: 'uygulama', tur: 'akis', ust: 'Uygulama', baslik: 'Kendi ürünün için 4 sahnelik video', adimlar: [
      { ikon: 'lightbulb', baslik: 'Fikir', metin: 'Tek cümle' },
      { ikon: 'file-text', baslik: 'Senaryo', metin: 'Kanca, gelişme, kapanış' },
      { ikon: 'layout-grid', baslik: 'Storyboard', metin: 'Plan, açı, süre, geçiş' },
      { ikon: 'clapperboard', baslik: '4 klip', metin: 'Flow, Kling, OpenArt' },
    ], not: 'Kliplere Modül 9\'da ses, müzik ve kurgu ekleyeceğiz.' },
    { id: 'ozet', tur: 'madde', ust: 'Modül 8 özeti', baslik: 'Neler öğrendik?', kucuk: true, maddeler: [
      { ikon: 'timer', metin: '**İzlenme süresi, beğeni, gönderme;** ilk saniyede kanca.' },
      { ikon: 'audio-lines', metin: '**Altı format:** ASMR, minyatür, ayrılma, önce/sonra…' },
      { ikon: 'file-text', metin: 'Fikir → senaryo → **storyboard.**' },
      { ikon: 'layers', metin: 'Modeli **işe göre seç:** ses, referans, hareket, çok çekim.' },
      { ikon: 'film', metin: 'Elementler ve son kareyle **sahne sürekliliği.**' },
      { ikon: 'pencil-line', metin: 'Beğenmediğin klibi **tek değişiklikle** düzelt; krediyi koru.' },
    ] },
  ],
  dersler: [
    {
      no: '8.1', baslik: 'Çok izlenen kısa video nasıl olur?', sure: 7, araclar: 'Sunum',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `Sekizinci modüle hoş geldin. Bu modül, eğitimin en heyecanlı bölümlerinden biri: Hikâyesi olan videolar üreteceğiz.`,
          `Ama önce planlayacağız. Çünkü yapay zekâ videosunda en pahalı şey, plansız üretilen klip. Her deneme kredi harcar. İyi bir plan, krediyi de zamanı da korur.`,
          `Önce çok izlenen bir kısa videonun nasıl olduğuna bakacağız; sonra fikirden senaryoya, senaryodan storyboard'a geçeceğiz; en sonda da dört farklı video modeliyle sahnelerimizi üreteceğiz.`,
        ]],
        ['goster', 'b81'],
        ['goster', 'sinyaller'],
        ['soyle', [
          `Instagram'ın başındaki isim Adam Mosseri, 2025'te sıralamada en çok baktıkları üç sinyali açıkladı.`,
          `Bir: İzlenme süresi. Videonun ne kadarı izlendi; sonuna kadar mı, hatta tekrar mı izlendi?`,
          `İki: Beğeni. Özellikle takipçilerinin içeriği sevip sevmediğini gösterir.`,
          `Üç: Gönderme. Videoyu kaç kişi arkadaşına gönderdi? Seni henüz tanımayan kişilere ulaşmanın anahtarı bu.`,
          `Yani videomuz hem sonuna kadar izlenmeli hem de "bunu görmelisin" dedirtmeli.`,
        ]],
        ['goster', 'sureler'],
        ['soyle', [
          `Peki ne kadar uzun olmalı? Instagram Reels ve YouTube Shorts üç dakikaya kadar, TikTok çok daha uzun videolara izin veriyor.`,
          `Ama izin verilen süre, olması gereken süre değil. Ürün videoları için benim önerim on beş ile otuz saniye arası.`,
          `Kural basit: Sonuna kadar izlenen kısa video, yarıda bırakılan uzun videodan her zaman daha iyidir.`,
        ]],
        ['goster', 'reels-yapi'],
        ['soyle', [
          `On beş saniyelik bir Reels'i saniye saniye kuralım.`,
          `[>] İlk iki saniye kanca. İzleyiciyi durduran an: bir soru, bir şaşkınlık.`,
          `[>] İkinci ile beşinci saniye arası merak büyür. "Ne olacak?" sorusu izleyiciyi tutar.`,
          `[>] Sonra gösterim. Ürünümüz iş başında: köpürüyor, kokuyor, dönüştürüyor.`,
          `[>] Ardından sonuç: fayda ve kısa bir çağrı. "Profildeki bağlantıdan" gibi.`,
          `[>] Ve son iki saniye: döngü. Son kare ilk kareye bağlanırsa video başa sardığında izleyici fark etmez ve bir kez daha izler.`,
        ]],
        ['goster', 'kanca'],
        ['soyle', [
          `İlk saniye için dört kanca türü var.`,
          `Bir: Soru. "Bu banyoya ne oldu?"`,
          `İki: Şaşırtıcı görüntü. Dağa dönüşmüş dev bir sabun gibi.`,
          `Üç: Yarım kalan hareket. Bıçak sabuna değmek üzere; izleyici kesilişi görmek için bekler.`,
          `Dört: Önce ve sonra. Videoyu "önce" hâliyle açarsın; izleyici "sonra"yı görmek için kalır.`,
          `Bir de şunu unutma: Logo, "merhaba" ya da uzun bir giriş ilk saniyeye konmaz. İlk saniye içeriğe aittir.`,
        ]],
        ['goster', 'tempo'],
        ['soyle', [
          `Son olarak dört kural.`,
          `Bir: Tempo. İki üç saniyede bir görüntü değişsin; aynı kare uzun süre kalırsa izleyici kaydırır.`,
          `İki: Ekrana yazı. Pek çok kişi videoları sesi kapalı izliyor; yazı olmadan ne anlattığını anlamazlar.`,
          `Üç: Seslendirme varsa altyazı. Modül 9'da CapCut'ta otomatik ekleyeceğiz.`,
          `Dört: Döngü sonu. Mümkünse son kareyi ilk kareye bağla.`,
        ]],
      ],
    },
    {
      no: '8.2', baslik: 'Çok beğeni alan yapay zekâ video formatları', sure: 8, araclar: 'Sunum, örnek videolar',
      akis: [
        ['goster', 'b82'],
        ['goster', 'formatlar'],
        ['soyle', [
          `Yapay zekâ videolarında son dönemde çok tutan altı format var. Hepsi küçük markalar için çok uygun; çünkü gerçekte çekmesi zor ya da pahalı.`,
          `Bir: Konuşan ürün. Sabunumuz kendini anlatıyor; "Merhaba, ben lavanta sabunuyum" diyor. Bunu Modül 9'da yapacağız.`,
          `İki: Yapay zekâ ASMR. Yavaşça kesilen bir sabun, köpük sesleri, tatlı ve net sesler.`,
          `Üç: Minyatür dünya. Modül 5'te görselini yaptık: dev ürün, minik insanlar.`,
          `Dört: Malzemelerine ayrılma. Ürün havada içindekilere ayrılıyor; izleyici hem şaşırıyor hem bilgi alıyor.`,
          `Beş: Önce ve sonra. Dağınık bir banyo, spa banyosuna dönüşüyor.`,
          `Altı: Maskot dizisi. Her hafta aynı karakterle yeni bir bölüm. Baloncuk'un maceraları gibi.`,
        ]],
        ['goster', 'neden-format'],
        ['soyle', [
          `Bu formatların her biri, 8.1'de gördüğümüz sinyallerden birine çalışıyor.`,
          `ASMR rahatlatır; insanlar sonuna kadar, hatta tekrar tekrar izler. Bu da izlenme süresi demek.`,
          `Minyatür dünya şaşırtır; ayrıntılara bakılır ve arkadaşa gönderilir.`,
          `Malzemelerine ayrılma merak ve bilgiyi birleştirir; kaydedilir.`,
          `Önce ve sonra, sonucu görmek için izletir. Konuşan ürün eğlencelidir, gönderilir. Maskot dizisi ise bir sonraki bölümü merak ettirir; takip ettirir.`,
        ]],
        ['goster', 'asmr-istek'],
        ['soyle', [
          `Her format için hazır bir istek yazdım. Bu, ASMR isteği. Dikkat et: Kamerayı sabit tuttum, sesi ayrıca ve çok net tarif ettim; müzik ve konuşma istemedim. ASMR'de her şey sesle ilgili.`,
          `Bu isteği Google Flow'da ürettim. Sesi açıyorum.`,
        ]],
        ['yap', { ekran: 'Masaüstü', adimlar: [
          `**asmr-ornek.mp4** dosyasını tam ekran ve sesi açık oynat; bir kez daha oynat.`,
        ] }],
        ['soyle', `Fark ettin mi? İkinci kez izlerken bile kesilme anını bekliyorsun. İşte izlenme süresi böyle uzar.`],
        ['goster', 'ayrilma-istek'],
        ['soyle', `Bu da malzemelerine ayrılma isteği. Sabun havada lavanta çiçeklerine, zeytinyağı damlalarına ve diğer malzemelere ayrılıyor; kamera etrafında dönüyor.`],
        ['yap', { ekran: 'Masaüstü', adimlar: [
          `**ayrilma-ornek.mp4** dosyasını tam ekran oynat.`,
        ] }],
        ['soyle', [
          `Bu video hem görsel bir şölen hem de ürünün içinde ne olduğunu anlatıyor.`,
          `Ama burada çok önemli bir kural var: Videoda gösterdiğin malzemeler, ürününün gerçek içeriğiyle birebir aynı olmalı. İçinde olmayan bir malzemeyi göstermek müşteriyi yanıltmak olur ve reklam kurallarına aykırıdır. Bunu Modül 13'te ayrıntılı konuşacağız.`,
        ]],
        ['sonuc', `Altı formatın tanıtımı; ASMR ve malzemelerine ayrılma formatlarının hazır istekleri ve örnek videoları.`],
        ['dikkat', `Malzeme listesini kendi ürününe göre değiştir; Köpük Atölyesi örneğindeki malzemeler (lavanta, zeytinyağı, hindistancevizi yağı) temsilîdir.`],
      ],
    },
    {
      no: '8.3', baslik: 'Hikâye fikrinden senaryoya', sure: 8, araclar: 'Claude',
      akis: [
        ['goster', 'b83'],
        ['goster', 'hikaye-yapi'],
        ['soyle', [
          `On beş saniye bile olsa, iyi bir video bir hikâye anlatır. Kısa videonun hikâyesi üç parçadır.`,
          `Bir: Kanca. İlk bir iki saniyede merak uyandırır.`,
          `İki: Gelişme. Bir sorun ve çözümü; çözüm de ürünümüz.`,
          `Üç: Kapanış. Sonuç, marka ve kısa bir çağrı.`,
        ]],
        ['goster', 'fikir'],
        ['soyle', [
          `Her şey tek cümlelik bir fikirle başlar. Bizim fikrimiz: Baloncuk, dağınık bir banyoyu küçük bir spa'ya dönüştürüyor.`,
          `Bir kural: Fikrini tek cümleyle anlatamıyorsan henüz hazır değil demektir. Önce cümleyi netleştir, sonra senaryoya geç.`,
          `Senaryoyu Claude'a yazdıracağım. Modül 4'te açtığımız Köpük Atölyesi projesinin içinde çalışacağım; böylece Claude markamızı, Baloncuk'u ve stil tarifimizi zaten biliyor.`,
        ]],
        ['goster', 'senaryo-istek'],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `Claude'da sol menüden **Projeler → Köpük Atölyesi**'ni aç; proje içinde **Yeni sohbet** başlat.`,
          `Senaryo isteğini yapıştır, **Enter**.`,
          `Gelen senaryoyu sahne sahne sesli oku; seslendirme metninin kelime sayısını göster.`,
        ], istek: SENARYO_ISTEK }],
        ['soyle', [
          `Claude bize dört sahnelik bir senaryo yazdı. Her sahnenin süresi, görüntüsü, ekrandaki yazısı ve seslendirmesi ayrı ayrı belli.`,
          `İlk sahne merakla açılıyor: Baloncuk kapı aralığından şaşkın şaşkın bakıyor ve ekranda "Bu banyoya ne oldu?" yazıyor. Sonra Baloncuk sabuna sarılıyor, banyo spa'ya dönüşüyor ve en sonda ürünümüzü görüyoruz.`,
        ]],
        ['dal', [
          { kosul: 'Senaryo istenen yapıdaysa:', soyle: `Seslendirme toplam otuz kelimenin altında ve kanca ilk saniyede. Tam istediğimiz gibi. Bir şeyi değiştirmek istersem yine tek değişiklik isteyeceğim.` },
          { kosul: 'Seslendirme uzunsa ya da kanca zayıfsa:', soyle: `Seslendirme biraz uzun olmuş. Aynı sohbette tek bir düzeltme istiyorum: "Seslendirmeyi 25 kelimeye indir; geri kalan her şey aynı kalsın."` },
        ]],
        ['goster', 'senaryo-zaman'],
        ['soyle', [
          `Senaryomuzu zaman çizgisinde görelim.`,
          `[>] Birinci sahne, sıfırdan üçüncü saniyeye: kapıdan bakan Baloncuk.`,
          `[>] İkinci sahne, üçten sekize: sabuna sarılma ve köpükler.`,
          `[>] Üçüncü sahne, sekizden on üçe: banyo spa'ya dönüşüyor. Videonun doruk noktası bu.`,
          `[>] Dördüncü sahne, on üçten on altıya: ürünümüz ve göz kırpan Baloncuk.`,
        ]],
        ['goster', 'kelime-sure'],
        ['soyle', [
          `Seslendirme yazarken bir ölçü kullan: Türkçe konuşmada saniyede yaklaşık iki, iki buçuk kelime söyleriz. On altı saniyelik bir video için en fazla otuz, otuz beş kelime.`,
          `Yazdığın metni mutlaka sesli oku ve telefonunun kronometresiyle süre tut. Kâğıtta kısa görünen bir cümle, sesli okununca sahneye sığmayabilir.`,
          `Ekrandaki yazı seslendirmenin aynısı olmasın; özeti olsun. Sesi kapalı izleyen de ana fikri anlasın.`,
          `Videoda bir karakter konuşacaksa söyleyeceği cümleyi kısa tut ve tırnak içinde yaz.`,
        ]],
        ['sonuc', `Claude'da, Köpük Atölyesi projesinde yazılmış 4 sahnelik, 16 saniyelik senaryo: süre, görüntü, ekrandaki yazı ve seslendirme.`],
        ['dikkat', `Claude'un senaryosu her seferinde farklı olabilir. Storyboard tablosundaki örnek (8.4) bu derste kullanılan senaryoya göre yazıldı; kendi sonucunu kullanırken sahneleri ona göre anlat.`],
      ],
    },
    {
      no: '8.4', baslik: 'Storyboard: plan, açı, süre, geçiş, aksiyon ve diyalog notları', sure: 11, araclar: 'Claude, Gemini, CapCut',
      akis: [
        ['goster', 'b84'],
        ['soyle', [
          `Senaryo neyin anlatılacağını söyler. Storyboard ise nasıl görüneceğini. Film setlerinde çekimden önce her sahne kâğıda çizilir; buna storyboard denir.`,
          `Bizim için storyboard iki işe yarar: Video modeline ne isteyeceğimizi netleştirir ve sahnelerin birbirine uyup uymadığını üretimden önce görmemizi sağlar. Yani kredi harcamadan hataları yakalarız.`,
          `Storyboard'un dilini öğrenelim: plan, açı ve geçiş.`,
        ]],
        ['goster', 'planlar'],
        ['soyle', [
          `Plan, kameranın konuya ne kadar yakın olduğudur.`,
          `[>] Geniş plan ortamı gösterir: banyonun tamamı.`,
          `[>] Orta plan karakteri ve ürünü birlikte gösterir.`,
          `[>] Yakın plan duyguyu gösterir: Baloncuk'un yüzü, şaşkınlığı.`,
          `[>] Detay ise dokuyu ve ayrıntıyı: sabunun yüzeyi, üzerindeki lavanta taneleri. Ürün videolarının vazgeçilmezi.`,
        ]],
        ['goster', 'acilar'],
        ['soyle', [
          `Açı, kameranın nereden baktığıdır.`,
          `Bir: Göz hizası. Doğal ve samimi.`,
          `İki: Tepeden. Masa düzenini gösterir; karakterleri daha sevimli gösterir.`,
          `Üç: Alttan. Ürünü büyük ve güçlü gösterir.`,
          `Dört: Karakterin gözünden. İzleyici sahnenin içindeymiş gibi hisseder.`,
        ]],
        ['goster', 'gecisler'],
        ['soyle', [
          `Geçiş de bir sahneden diğerine nasıl gittiğimizdir.`,
          `Bir: Kesme. En yaygını; doğrudan yeni sahneye geçersin.`,
          `İki: Eşleşen geçiş. Bir sahnedeki şekil ya da hareket, diğer sahnede devam eder. Örneğin sabundan yükselen köpük, bir sonraki sahnede banyoyu dolduran köpüğe dönüşür. Çok etkileyici ve yapay zekâ videolarında kolay.`,
          `Üç: Kayma. Kamera kayarak yeni sahneye geçer.`,
          `Dört: Kararma. Ekran kararır ve açılır; zamanın geçtiğini anlatır.`,
        ]],
        ['goster', 'storyboard-tablo'],
        ['soyle', [
          `Şimdi bunları bir tabloda toplayalım. Her sahne bir satır: süre, plan ve kamera, aksiyon, ses ve yazı, geçiş.`,
          `İkinci sahneden üçüncüye eşleşen geçişle gidiyoruz: Sabundan yükselen köpük, banyoyu dolduran köpüğe dönüşüyor. Son sahneden de videonun başına döngüyle dönüyoruz.`,
          `Bu tabloyu elle yazmana gerek yok; Claude'a hazırlatacağız.`,
        ]],
        ['goster', 'storyboard-istek'],
        ['yap', { ekran: 'Claude, aynı proje sohbeti', adimlar: [
          `Storyboard isteğini yapıştır, **Enter**.`,
          `Gelen tabloyu göster; plan ve geçiş sütunlarını fareyle işaretle.`,
          `Tablonun altındaki dört görsel isteğinden **ikinci sahneninkini** kopyala (8.6'da kullanacaksın).`,
        ], istek: STORYBOARD_ISTEK }],
        ['soyle', [
          `Claude senaryoyu storyboard tablosuna çevirdi ve her sahne için bir başlangıç karesi isteği yazdı. Projede kayıtlı stil tarifimizi de kendiliğinden kullandı.`,
          `Şimdi storyboard'u görsel olarak görelim. Gemini'den dört karelik bir storyboard sayfası isteyeceğim.`,
        ]],
        ['goster', 'storyboard-gorsel'],
        ['yap', { ekran: 'Gemini', adimlar: [
          `Gemini'de **Yeni sohbet** aç; **baloncuk-karakter-sayfasi.png** dosyasını yükle.`,
          `Storyboard görsel isteğini yapıştır, **Enter**.`,
          `Sonuç gelince dört kareyi sırayla göster.`,
          `Aynı sohbette ikinci sahnenin başlangıç karesi isteğini yapıştır (aşağıda); sonucu **sahne2-kare.png** olarak indir.`,
        ], istek: [
          { baslik: 'Storyboard sayfası', metin: STORYBOARD_GORSEL },
          { baslik: 'Sahne 2 başlangıç karesi', metin: SAHNE2_KARE },
        ] }],
        ['dal', [
          { kosul: 'Storyboard anlaşılırsa:', soyle: `İşte videomuz, daha tek kredi harcamadan önümüzde. Dört kare, dört plan: yakın, orta, geniş ve detay. Sahneler birbirini izliyor ve Baloncuk her karede aynı. Bir sahneyi beğenmeseydim, şimdi değiştirmek çok ucuz olurdu.` },
          { kosul: 'Kareler karışıksa:', soyle: `Storyboard'un bir karesi senaryodan farklı olmuş. Sorun değil; storyboard bir taslak. Önemli olan sahnelerin sırasını ve planlarını görmek. Bu kareyi düzeltmek için tek bir düzeltme isteyebilirim.` },
        ]],
        ['soyle', [
          `İkinci sahnenin başlangıç karesini de hazırladım. Bu karede Baloncuk sabuna henüz sarılmadı; kollarını açmış, sarılmak üzere. Bilerek böyle istedim. Başlangıç karesinde hareket henüz başlamamış olmalı. Baloncuk sabuna çoktan sarılmış olsaydı, videoda sarılma hareketini gösteremezdik.`,
          `Bu kareyi bir sonraki derste Google Flow'da videoya çevireceğiz. OpenArt'ın da hazır bir storyboard aracı var; senaryonu yapıştırıp kareleri orada da üretebilirsin.`,
        ]],
        ['goster', 'sesli-taslak'],
        ['soyle', [
          `Video üretmeye başlamadan önce son bir adım: sesli taslak. Profesyonel stüdyolar buna animatik der. Storyboard karelerini zaman çizelgesine dizip seslendirmeyi üstüne okuyoruz. Böylece videoyu daha tek kredi harcamadan izliyoruz.`,
          `Bir: Kareleri ayır. Storyboard sayfasındaki dört kareyi ayrı dosyalar olarak kaydet.`,
          `İki: CapCut'a diz. Her kareye, storyboard tablosundaki süresini ver: üç, beş, beş ve üç saniye.`,
          `Üç: Sesli oku. Seslendirme metnini kendi sesinle, telefonla ya da bilgisayarın mikrofonuyla kaydet. Bu ses geçici; Modül 9'da gerçeğini yapacağız.`,
          `Dört: İzle ve düzelt. Önce sesi kapatıp izle, sonra sesi açıp izle.`,
        ]],
        ['yap', { ekran: 'Masaüstü ve CapCut', adimlar: [
          `Storyboard sayfasını aç; ekran alıntısıyla (Windows: **Win + Shift + S**, Mac: **Cmd + Shift + 4**) dört kareyi tek tek **kare-1.png … kare-4.png** olarak kaydet.`,
          `CapCut'ta **Yeni proje** aç; dört kareyi **İçe aktar** ile ekle ve sırayla zaman çizelgesine sürükle.`,
          `Her karenin sağ kenarını sürükleyerek süresini ayarla: **3 – 5 – 5 – 3 saniye** (toplam 16).`,
          `Zaman çizelgesinin üstündeki **mikrofon** simgesiyle (Seslendirme kaydet) senaryodaki metni okuyarak kaydet. [KONTROL ET]`,
          `Önce sesi kapalı, sonra sesi açık oynat.`,
        ] }],
        ['dal', [
          { kosul: 'Taslak akıyorsa:', soyle: `Sesi kapalıyken bile ne olduğu anlaşılıyor: Baloncuk bakıyor, sabuna sarılıyor, banyo değişiyor, ürün görünüyor. Sesi açınca da seslendirme on altı saniyeye sığıyor. Bu plan videoya hazır.` },
          { kosul: 'Bir sahne anlaşılmıyorsa:', soyle: `Sesi kapalı izlediğimde ikinci sahnede ne olduğunu anlamak zor; Baloncuk küçük kalmış. Bunu şimdi fark etmek büyük şans: Planı orta plandan yakına çevirmek bir cümlelik düzeltme. Video ürettikten sonra fark etseydim, her denemede kredi harcardım.` },
        ]],
        ['sonuc', `Storyboard tablosu (plan, açı, süre, aksiyon, ses ve yazı, geçiş), Gemini'de 4 karelik storyboard sayfası, sahne 2'nin başlangıç karesi (sahne2-kare.png) ve CapCut'ta 16 saniyelik sesli taslak.`],
      ],
    },
    {
      no: '8.5', baslik: 'Video modelleri haritası: Veo 3.1, Kling O1, Hailuo, Seedance ve OpenArt', sure: 7, araclar: 'Sunum',
      akis: [
        ['goster', 'b85'],
        ['soyle', `Planımız hazır. Şimdi sahneleri hangi modelle üreteceğimize karar verelim. Video modelleri çok hızlı değişiyor; bu yüzden isimlerden çok her birinin neyde güçlü olduğunu öğrenelim.`],
        ['goster', 'model-harita'],
        ['soyle', [
          `Beş isim var.`,
          `Veo 3.1, Google'ın modeli. Google Flow'da ve Gemini'de kullanılıyor. En büyük gücü, görüntüyle birlikte sesi de üretmesi: köpük sesi, su sesi, konuşma.`,
          `Kling O1 ve sonraki sürümleri, referanslı üretimde güçlü. Karakterini, ürününü ve mekânını kaydedip her sahnede aynı tutabiliyorsun.`,
          `Hailuo, canlı hareket ve fizikte başarılı. Su, köpük, düşen nesneler.`,
          `Seedance 2.0, birden fazla çekimi tek videoda birleştiren, sinematik kamera hareketleri yapan bir model. Dreamina'da, CapCut'ta ve OpenArt'ta var.`,
          `OpenArt ise Modül 5'te tanıdığımız çatı platform: Bu modellerin birçoğu tek hesapta.`,
        ]],
        ['goster', 'model-sec'],
        ['soyle', [
          `Hangi işe hangisi? Sesli tek bir sahne istiyorsan Veo 3.1. Aynı karakteri birçok sahnede tutarlı tutman gerekiyorsa Kling O1. Su, köpük ve hızlı hareket varsa Hailuo. Birden fazla çekimi tek seferde istiyorsan Seedance. Kararsızsan OpenArt'ta aynı isteği birkaç modelde dene.`,
          `Bizim dört sahnemizi de buna göre dağıtacağız: Sesli ve atmosferik sahneler Flow'da, Baloncuk'un tutarlı olması gereken sahneler Kling'de, karşılaştırma OpenArt'ta.`,
        ]],
        ['goster', 'kosullar'],
        ['soyle', [
          `Ücretsiz kullanım koşulları da farklı. Google Flow her gün elli kredi veriyor; ücretsiz modeli sekiz saniyelik, 720p klipler üretiyor. Kling'in kredisi var ama videolar filigranlı ve ticari kullanım ücretli. Hailuo tek seferlik deneme kredisi veriyor. Seedance'i Dreamina'da günlük kredilerle deneyebilirsin. OpenArt'ta deneme kredisi var, ticari kullanım ücretli.`,
          `Bu koşullar çok sık değişiyor. Abone olmadan önce mutlaka güncel fiyat sayfasına bak.`,
        ]],
        ['goster', 'sora'],
        ['soyle', [
          `Bunu en iyi anlatan örnek Sora. OpenAI'ın bir dönem en çok konuşulan video uygulaması Sora, 26 Nisan 2026'da kapatıldı.`,
          `Yani bugün öğrendiğin model yarın değişebilir. Ama bu eğitimde öğrendiğin mantık değişmez: iyi istek, referans görsel ve kontrol. Yeni bir model çıktığında aynı yöntemi orada da kullanırsın.`,
        ]],
        ['dikkat', `Model adları ve ücretsiz koşullar Aralık 2026 araştırmasına göre. Çekim günü Flow'daki model listesini ve Kling'in güncel sürümünü kontrol et; değiştiyse tabloyu sözlü olarak güncelle. [KONTROL ET]`],
      ],
    },
    {
      no: '8.6', baslik: 'Google Flow ile Veo 3.1: yazıdan ve kareden sesli klip', sure: 10, araclar: 'Google Flow',
      akis: [
        ['goster', 'b86'],
        ['goster', 'flow-modlar'],
        ['soyle', [
          `Google Flow, Google'ın video üretim ortamı. Üç yoldan video üretebiliyoruz.`,
          `Bir: Yazıdan video. Sahneyi yazarak tarif edersin.`,
          `İki: Karelerden video. Bir başlangıç karesi, istersen bir de bitiş karesi verirsin; arasını Flow doldurur.`,
          `Üç: Malzemelerden video. En fazla üç referans görsel verirsin: karakter, ürün ve mekân.`,
          `Biz önce üçüncü sahneyi yazıdan, sonra ikinci sahneyi başlangıç karesinden üreteceğiz.`,
        ]],
        ['goster', 'flow-yazi-istek'],
        ['soyle', [
          `Üçüncü sahne videonun doruk noktası: Banyo köpüklerle doluyor, mumlar yanıyor, Baloncuk köpüklerin üzerinde süzülüyor.`,
          `Yazıdan videoda karakteri referans göremediği için Baloncuk'u tarif ettim: küçük, yarı saydam, gökkuşağı yansımalı, sevimli bir sabun köpüğü. Sesi de ayrı bir cümlede tarif ettim.`,
        ]],
        ['yap', { ekran: 'Google Flow (labs.google/flow)', adimlar: [
          `Flow'da **Yeni proje** oluştur; adını **Köpük Atölyesi Reels** koy. [KONTROL ET]`,
          `Alttaki istek kutusunun solundan modu **Yazıdan video** (Text to Video) yap. [KONTROL ET]`,
          `Ayarlar simgesinden modeli **Veo 3.1 Lite** (ya da listedeki ücretsiz Veo modeli), oranı **9:16 dikey**, çıktı sayısını **1** seç; harcanacak krediyi göster. [KONTROL ET]`,
          `İsteği yapıştır, **Oluştur**.`,
          `Video üretilirken bir sonraki istek slaytına geç.`,
        ], istek: FLOW_YAZI }],
        ['goster', 'flow-kare-istek'],
        ['soyle', [
          `Video hazırlanırken ikinci sahnenin isteğine bakalım. Bu kez başlangıç karesi elimizde: 8.4'te Gemini'de ürettiğimiz kare.`,
          `Kare olduğu için sahneyi, Baloncuk'u ve sabunu tekrar tarif etmeme gerek yok. Sadece ne olacağını yazıyorum: Baloncuk sabuna sarılıyor, köpükler yükseliyor. Bir de "sabunun şekli ve rengi değişmesin".`,
        ]],
        ['goster', 'video-formul'],
        ['soyle', [
          `Şu farkı aklında tut: Görsel istemi karenin nasıl göründüğünü anlatır. Video istemi ise o karede zamanla ne olacağını. Bir video istemi altı parçadan oluşur.`,
          `Bir: İlk kare. Hareketten hemen önceki an; bizim karemizde Baloncuk sarılmak üzere.`,
          `İki: Ana hareket. Tek bir hareket: sabuna sarılıyor.`,
          `Üç: Tepki. Hareketin sonucu: köpükler yükseliyor, Baloncuk mutlulukla gözlerini kapatıyor.`,
          `Dört: Kamera. Sabit, orta plan. Kamera ne kadar az hareket ederse karakter o kadar az bozulur.`,
          `Beş: Ses. Köpük sesi, küçük bir "mmm"; müzik yok.`,
          `Altı: Korunacak olan. Sabunun şekli ve rengi değişmesin.`,
        ]],
        ['soyle', `Üçüncü sahnemiz geldi; sesini açıyorum.`],
        ['dal', [
          { kosul: 'Klip başarılıysa:', soyle: `Banyo köpüklerle doluyor, mumlar titriyor, Baloncuk süzülüyor. Ve sesi duyuyor musun? Köpük sesleri, uzaktan rüzgâr çanı. Bunları ayrıca eklemedim; Veo görüntüyle birlikte üretti.` },
          { kosul: 'Karakter tarife uymuyorsa:', soyle: `Banyo güzel ama karakter Baloncuk'a pek benzemiyor. Yazıdan videonun sınırı bu: Referans olmadan karakteri birebir tutturmak zor. Bu yüzden karakterin önemli olduğu sahnelerde başlangıç karesi ya da referans kullanacağız.` },
        ]],
        ['yap', { ekran: 'Google Flow', adimlar: [
          `Klibi **İndir** ile kaydet: **sahne-3.mp4**. [KONTROL ET]`,
          `Modu **Karelerden video** (Frames to Video) yap; başlangıç karesi olarak **sahne2-kare.png** dosyasını yükle. [KONTROL ET]`,
          `İsteği yapıştır, **Oluştur**.`,
          `Klip gelince oynat ve **sahne-2.mp4** olarak indir.`,
          `Sağ üstte kalan krediyi göster.`,
        ], istek: FLOW_KARE }],
        ['soyle', [
          `İkinci sahne de hazır: Baloncuk tam başlangıç karesindeki gibi sabunun yanında; sabuna sarılıyor ve köpükler yükseliyor. Karakter, ışık ve stil, storyboard'daki gibi.`,
          `Karelerden video, karakterin ve ürünün önemli olduğu sahnelerde en güvenli yol. Çünkü ilk kare senin onayladığın görsel.`,
        ]],
        ['goster', 'flow-ipucu'],
        ['soyle', [
          `Flow'da iyi sonuç için dört ipucu.`,
          `Bir: Tek sahne, tek ana hareket. Sekiz saniyeye bir hikâye sığdırmaya çalışma.`,
          `İki: Sesi ayrı bir cümlede tarif et.`,
          `Üç: Konuşma ya da müzik istemiyorsan açıkça yaz. Yoksa Veo kendiliğinden ekleyebilir. Seslendirmeyi ve müziği Modül 9'da biz ekleyeceğiz.`,
          `Dört: Önce tek çıktı üret. Beğenirsen çoğaltırsın; böylece krediyi korursun.`,
        ]],
        ['sonuc', `Google Flow'da Veo 3.1 ile üretilmiş iki sesli klip: yazıdan sahne 3 (sahne-3.mp4) ve başlangıç karesinden sahne 2 (sahne-2.mp4).`],
        ['dikkat', [
          `Flow'un menü adları ve model listesi sık değişiyor. 5 Aralık 2026'da Veo 3.1 Fast ve Quality Flow'dan kaldırıldı; Veo 3.1 Lite ve Omni Flash kaldı. Çekim günü kontrol et. [KONTROL ET]`,
          `Video geç gelirse yedek klibi oynat ve "Bunu az önce aynı istekle ürettim" de.`,
        ]],
      ],
    },
    {
      no: '8.7', baslik: 'Kling O1 ile referanslı üretim: karakter, ortam ve sahne sürekliliği', sure: 10, araclar: 'Gemini, Kling',
      akis: [
        ['goster', 'b87'],
        ['soyle', [
          `Birinci ve dördüncü sahnede Baloncuk'un yüzü yakından görünecek. Yani karakter tutarlılığı çok önemli. Bunun için Kling O1'in element özelliğini kullanacağız.`,
        ]],
        ['goster', 'element-akis'],
        ['soyle', [
          `Mantık şu: Karakterini, ürününü ve mekânını bir kez element olarak kaydedersin. Sonra isteğinde @ işaretiyle onları çağırırsın: @Baloncuk, @Sabun, @Banyo. Kling her sahnede aynı karakteri, aynı ürünü ve aynı mekânı kullanmaya çalışır.`,
          `Baloncuk'u Modül 5'te kaydetmiştik. Şimdi sabunu ve banyoyu ekleyeceğiz. Banyonun boş bir görseline ihtiyacımız var; onu Gemini'de hazırlayalım.`,
        ]],
        ['yap', { ekran: 'Gemini', adimlar: [
          `Gemini'de **Yeni sohbet** aç; **baloncuk-banyo.png** dosyasını yükle.`,
          `İsteği yapıştır, **Enter**; sonucu **banyo.png** olarak indir.`,
        ], istek: BANYO_BOS }],
        ['yap', { ekran: 'Kling (kling.ai)', adimlar: [
          `Kling'de **Element** kütüphanesini aç; **Yeni element** ile **seri-1.png** dosyasını yükle, adını **Sabun** koy, kaydet. [KONTROL ET]`,
          `Aynı şekilde **banyo.png** dosyasını yükle, adını **Banyo** koy, kaydet.`,
          `Kütüphanede üç elementi göster: Baloncuk, Sabun, Banyo.`,
        ] }],
        ['goster', 'kling-sahne1'],
        ['soyle', [
          `Birinci sahnenin isteğinde elementleri @ işaretiyle çağırıyorum: @Baloncuk, @Banyo'nun aralık kapısından başını uzatıyor.`,
          `Banyo aynı banyo; ama ışığı loş ve soğuk istedim. Çünkü hikâyemiz dağınık ve sıkıcı bir banyoyla başlıyor, spa'ya dönüşüyor. Mekân aynı kalıyor, havası değişiyor.`,
        ]],
        ['yap', { ekran: 'Kling', adimlar: [
          `**Video** bölümünde modeli **O1** (ya da elementleri destekleyen güncel model) seç. [KONTROL ET]`,
          `İstek kutusuna isteği yapıştır; **@** yazınca açılan listeden **Baloncuk** ve **Banyo** elementlerini seç. [KONTROL ET]`,
          `Oranı **9:16**, süreyi **5 saniye** seç; **Oluştur**.`,
          `Video üretilirken **sureklilik** slaytına geç.`,
        ], istek: KLING_SAHNE1 }],
        ['goster', 'sureklilik'],
        ['soyle', [
          `Video hazırlanırken sahne sürekliliğini konuşalım. Dört ayrı klip, izleyiciye tek bir video gibi görünmeli. Bunun dört kuralı var.`,
          `Bir: Aynı ışık. Bir sahne sabah, diğeri gece gibi görünmesin; değişiyorsa hikâyenin bir parçası olsun.`,
          `İki: Aynı yön. Karakter bir sahnede sağa doğru çıktıysa, sonraki sahneye soldan girsin. Yoksa izleyicinin kafası karışır.`,
          `Üç: Aynı ayrıntı. Baloncuk'un başındaki lavanta dalı her sahnede olmalı. Küçük ayrıntılar kaybolunca izleyici fark eder.`,
          `Dört: Bir sahnenin son karesi, sonraki sahnenin ilk karesi olabilir. Klibi son karede durdurup kaydedersin ve bir sonraki klibin başlangıç karesi yaparsın. Böylece geçiş kusursuz olur.`,
        ]],
        ['dal', [
          { kosul: 'Klip başarılıysa:', soyle: `Baloncuk aralık kapıdan başını uzatıyor ve şaşkın şaşkın bakıyor. Yüzü, gözleri, başındaki lavanta dalı; hepsi kaydettiğimiz Baloncuk. Banyo da aynı banyo, sadece loş. Tam storyboard'daki kanca.` },
          { kosul: 'Baloncuk farklıysa:', soyle: `Baloncuk'un bazı ayrıntıları değişmiş. Element kaydına farklı açılardan bir iki görsel daha eklersem Kling karakteri daha iyi tanır. Ya da bu sahneyi Gemini'de ürettiğim bir başlangıç karesinden yaparım.` },
        ]],
        ['goster', 'kling-sahne4'],
        ['yap', { ekran: 'Kling', adimlar: [
          `Birinci klibi **sahne-1.mp4** olarak indir.`,
          `Dördüncü sahnenin isteğini yapıştır; **Sabun**, **Banyo** ve **Baloncuk** elementlerini seç; **Oluştur**.`,
          `Klip gelince oynat; sabuna yakınlaştır ve **sahne-4.mp4** olarak indir.`,
        ], istek: KLING_SAHNE4 }],
        ['soyle', [
          `Dördüncü sahnede üç element birden var: Sabun, banyo ve Baloncuk. Sabunumuz mermer tezgâhta, kamera ona yavaşça yaklaşıyor ve Baloncuk göz kırpıyor.`,
          `Sabuna bakıyorum: şekli, rengi, deseni aynı mı? Bu sahne ürünümüzün son göründüğü yer; burada hata olmamalı.`,
          `Artık dört sahnemiz de hazır: birinci ve dördüncü Kling'den, ikinci ve üçüncü Flow'dan.`,
        ]],
        ['goster', 'yan-yana'],
        ['yap', { ekran: 'Masaüstü', adimlar: [
          `Kliplerin olduğu klasörü aç; görünümü **Büyük simgeler** yap. Dört klibin küçük resimlerini yan yana göster.`,
        ] }],
        ['soyle', [
          `Dört sahneyi farklı araçlarda ürettik. Şimdi yan yana koyup dört soru soruyoruz.`,
          `Bir: Karakter aynı mı? Yüz, gözler, lavanta dalı ve boyut.`,
          `İki: Ürün aynı mı? Şekli, rengi ve deseni.`,
          `Üç: Dünya aynı mı? Işık, renkler ve hareket yönü birbirini tutuyor mu?`,
          `Dört: Göz testi. Hikâyeyi bilmeyen birine göster ve sor: "Bu dört karedeki karakter aynı mı?" Tereddüt ediyorsa, neyin değiştiğini bul: Yüz mü, renk mi, aksesuar mı?`,
          `Bir fark bulursan sadece o özelliği düzelt. Örneğin: "Baloncuk'un lavanta dalını referanstaki gibi yap; sahnenin geri kalanını koru." Bir sonraki derste aynı sahneyi farklı modellerde deneyip karşılaştıracağız.`,
        ]],
        ['sonuc', `Kling'de üç element (Baloncuk, Sabun, Banyo); elementlerle üretilmiş sahne 1 ve sahne 4 klipleri (sahne-1.mp4, sahne-4.mp4).`],
        ['dikkat', [
          `Kling'de elementlerin istekte nasıl çağrıldığı (@ işareti, liste ya da sürükle-bırak) sürüme göre değişiyor. Çekim günü kontrol et. [KONTROL ET]`,
          `Kling ücretsiz paketinde elementli üretim kapalı ya da sınırlı olabilir. Kapalıysa ekranı göster, yedek klipleri oynat. [KONTROL ET]`,
        ]],
      ],
    },
    {
      no: '8.8', baslik: 'OpenArt\'ta Hailuo ve Seedance: aynı sahne, farklı modeller', sure: 8, araclar: 'OpenArt, CapCut',
      akis: [
        ['goster', 'b88'],
        ['soyle', `İkinci sahneyi Flow'da ürettik. Şimdi aynı sahneyi OpenArt'ta iki farklı modelle üretip karşılaştıracağız: Hailuo ve Seedance. Böylece hangi modelin hangi işte daha iyi olduğunu kendi gözünle göreceksin.`],
        ['goster', 'olcutler'],
        ['soyle', [
          `Karşılaştırırken dört şeye bakacağız.`,
          `Bir: Hareket. Akıcı ve doğal mı?`,
          `İki: Işık. Stil tarifimize uyuyor mu?`,
          `Üç: Ürün. Sabun baştan sona aynı mı? Bu en önemlisi.`,
          `Dört: Karakter. Baloncuk tanınıyor mu?`,
        ]],
        ['goster', 'openart-istek'],
        ['yap', { ekran: 'OpenArt (openart.ai)', adimlar: [
          `OpenArt'ta **Create → Video** (Video oluştur) ekranını aç; **Image to Video** (görselden video) seç. [KONTROL ET]`,
          `**sahne2-kare.png** dosyasını yükle; isteği yapıştır.`,
          `Model listesinden **Hailuo** seç; oranı **9:16** yap; harcanacak krediyi göster; **Create**.`,
          `Aynı görsel ve istekle modeli **Seedance** yap; **Create**. [KONTROL ET]`,
          `İki klip gelince yan yana (ya da arka arkaya) oynat; Flow'daki **sahne-2.mp4** ile de karşılaştır.`,
        ], istek: OPENART_ISTEK }],
        ['soyle', [
          `Üç klibimiz var: Flow'dan, Hailuo'dan ve Seedance'ten. Dört ölçüte göre bakalım.`,
          `Hareketlere bakıyorum: Köpüklerin yükselişi hangisinde daha doğal? Işığa bakıyorum: Hangisi stil tarifimize daha yakın? Sabuna yakınlaşıyorum: Hangisinde sabun hiç değişmemiş? Ve Baloncuk: Hangisinde daha çok Baloncuk?`,
        ]],
        ['dal', [
          { kosul: 'Belirgin bir kazanan varsa:', soyle: `Bu sahnede kazanan belli: Sabun ve Baloncuk en çok bu klipte korunmuş, hareket de doğal. Bu klibi videomuzda kullanacağım.` },
          { kosul: 'Sonuçlar birbirine yakınsa:', soyle: `Üç sonuç birbirine çok yakın. Bu durumda en ucuzunu, yani Flow'daki klibi kullanırım. Pahalı model her zaman daha iyi değil.` },
        ]],
        ['goster', 'model-sonuc'],
        ['soyle', [
          `Benim denemelerimde genel tablo şöyle: Hailuo akıcı harekette, su ve köpükte güçlü; ama ürün ayrıntısı değişebiliyor. Seedance sinematik kamera hareketlerinde ve çok çekimli anlatımda güçlü; gerçek insan yüzü yüklemene izin vermiyor. Kling karakter ve ürün tutarlılığında güçlü ama kredisi pahalı. Veo 3.1 ise sesle birlikte ürettiği için zamandan kazandırıyor.`,
          `Bu tablo kesin değil. Modeller her ay güncelleniyor ve sonuçlar her denemede değişiyor. Bu yüzden önemli bir sahnede iki model denemek, kredini iyi harcamak demek.`,
        ]],
        ['goster', 'capcut-seedance'],
        ['soyle', [
          `Seedance'i başka yerlerde de bulabilirsin. CapCut'ın yapay zekâ video aracının içinde var; yani kurgu programından çıkmadan klip üretebilirsin. Dreamina'da da her gün ücretsiz kredi veriyor.`,
          `Ücretsiz çıktılarda filigran var ve gerçek bir insanın yüzünü yükleyemiyorsun; bu, sahte video üretimini önlemek için konmuş bir kural.`,
        ]],
        ['sonuc', `Aynı başlangıç karesi ve istekle OpenArt'ta Hailuo ve Seedance ile üretilmiş iki klip; Flow klibiyle dört ölçüte göre karşılaştırma ve seçilen sahne 2 klibi.`],
        ['dikkat', `OpenArt'taki model adları ve fiyatları sık değişiyor (Hailuo 02, Hailuo 2.3; Seedance 1.0, 2.0 gibi). Listede hangisi varsa onu seç. Kredin yetmiyorsa tek modelle göster. [KONTROL ET]`],
      ],
    },
    {
      no: '8.9', baslik: 'Beğenilmeyen klibi düzeltmek', sure: 6, araclar: 'Claude, Kling',
      akis: [
        ['goster', 'b89'],
        ['soyle', [
          `Yapay zekâ videosunda her klip ilk denemede olmaz. Önemli olan, beğenmediğin klibi rastgele yeniden üretmek değil, sorunun sebebini bulup tek değişiklikle düzeltmek.`,
        ]],
        ['goster', 'sorun-cozum'],
        ['soyle', [
          `En sık karşılaşacağın sekiz sorun ve çözümü bu tabloda.`,
          `Ürün bozuluyorsa genellikle çok fazla hareket istemişsindir; ürünü sabit tut, sadece çevresi hareket etsin.`,
          `Karakter değişiyorsa referans yoktur; element ya da başlangıç karesi ekle.`,
          `Kamera savruluyorsa kamerayı tarif etmemişsindir; "kamera sabit" ya da "çok yavaş yaklaşıyor" de.`,
          `İki karakter ya da karakterle ürün birbirinin içine geçiyorsa, başlangıç karesinde çok yakın duruyorlardır; kareyi aralarında boşluk kalacak şekilde yeniden üret.`,
          `Eller ya da kollar bozuluyorsa, hareket karmaşıktır; "el sallıyor, döner, zıplar" yerine tek ve sade bir hareket iste.`,
          `Işık sahneden sahneye farklıysa stil tarifini ekle.`,
          `Videodaki yazı bozuksa uğraşma; video modelleri yazıda zayıf. Yazıyı Modül 9'da CapCut'ta ekleyeceğiz.`,
          `İstemediğin bir konuşma ya da müzik varsa "konuşma ve müzik yok" yaz.`,
        ]],
        ['goster', 'kredi'],
        ['soyle', [
          `Düzeltirken kredini de koru. Dört kural.`,
          `Bir: Önce en ucuz modelde ve tek çıktıyla dene.`,
          `İki: Önce kısa süre iste; beş saniye yeterli.`,
          `Üç: Her denemede tek değişiklik. İki şeyi birden değiştirirsen hangisinin işe yaradığını bilemezsin.`,
          `Dört: Doğru isteği bulunca kaliteli sürümü üret.`,
        ]],
        ['goster', 'duzelt-istek'],
        ['soyle', `Sorunun sebebini bulamıyorsan Claude'a sor. Elimde, sabunun eridiği hatalı bir klip var; isteğimi Claude'a veriyorum.`],
        ['yap', { ekran: 'Claude ve Kling', adimlar: [
          `Claude'da Köpük Atölyesi projesinde **Yeni sohbet** aç; düzeltme isteğini yaz, köşeli parantezin yerine hatalı klipte kullandığın isteği yapıştır (örnek: Modül 7.5'teki kış sahnesi isteği), **Enter**.`,
          `Claude'un söylediği sebebi ve değiştirdiği tek şeyi sesli oku.`,
          `Yeni isteği kopyala; Kling'de aynı görselle **Oluştur**.`,
          `Eski ve yeni klibi arka arkaya oynat.`,
        ], istek: DUZELT_ISTEK }],
        ['dal', [
          { kosul: 'Yeni klip düzeldiyse:', soyle: `Claude sorunun çok fazla hareket olduğunu söyledi ve isteği tek bir değişiklikle yazdı: Kamera yaklaşmasını çıkardı, ürünün sabit kalmasını vurguladı. Sonuç: Sabun artık erimiyor. Tek bir değişiklik, tek bir deneme.` },
          { kosul: 'Hâlâ sorun varsa:', soyle: `Daha iyi ama hâlâ tam değil. Aynı yöntemle bir adım daha gideceğim: Claude'a yeni sonucu anlatıp bir sonraki tek değişikliği isteyeceğim. Üç denemede olmuyorsa modeli değiştiririm.` },
        ]],
        ['goster', 'uygulama'],
        ['soyle', [
          `Şimdi sıra sende. Kendi ürünün için dört sahnelik bir video hazırla.`,
          `Tek cümlelik bir fikirle başla. Claude'a senaryo yazdır; kanca, gelişme ve kapanış olsun. Storyboard tablosunu hazırla; plan, açı, süre ve geçişleri belirle. Sonra dört sahneyi Flow, Kling ya da OpenArt'ta üret.`,
          `Bu klipleri sakla. Modül 9'da seslendirme, müzik ve altyazı ekleyip kurgulayacağız.`,
        ]],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. Kısa videoda izlenme süresi, beğeni ve gönderme önemli; ilk saniyede kanca, iki üç saniyede bir yeni görüntü.`,
          `Çok tutan formatlar var: ASMR, minyatür, malzemelerine ayrılma, önce ve sonra, konuşan ürün, maskot dizisi.`,
          `Tek cümlelik fikri senaryoya, senaryoyu storyboard'a çeviriyoruz. Modeli işe göre seçiyoruz: ses için Veo 3.1, referans için Kling O1, hareket için Hailuo, çok çekim için Seedance. Elementler ve son kareyle sahneleri birbirine bağlıyoruz; beğenmediğimiz klibi tek değişiklikle düzeltiyoruz.`,
          `Bir sonraki modülde videomuzu bitireceğiz: seslendirme, müzik, konuşan Baloncuk, kurgu ve kalite.`,
        ]],
        ['sonuc', `Claude'un bulduğu sebep ve tek değişiklikle yeniden yazılan istek; düzeltilmiş klip.`],
      ],
    },
  ],
  kaynaklar: [
    `Instagram sıralama sinyalleri (izlenme süresi, beğeni, gönderme): [[Social Media Today|https://www.socialmediatoday.com/news/instagram-shares-algorithm-insights-2025/738034/]], [[Buffer rehberi|https://buffer.com/resources//instagram-algorithms/]].`,
    `Süre sınırları: Instagram Reels 3 dakika (Ocak 2025), YouTube Shorts 3 dakika (Ekim 2024), TikTok 60 dakikaya kadar yükleme. Çekim günü kontrol et. [KONTROL ET]`,
    `Yapay zekâ video formatları (ASMR, konuşan nesne): [[opus.pro|https://www.opus.pro/blog/viral-ai-video-styles-2026]], [[Fast Company: AI ASMR|https://www.fastcompany.com/91353440/ai-generated-asmr-is-taking-over-tiktok]].`,
    `Google Flow modları, modeller ve 5 Aralık 2026 değişikliği: [[Google Flow yardım: modeller|https://support.google.com/flow/answer/16352836?hl=en]], [[nereo.io|https://www.nereo.io/blog/google-flow-model-changes-december-2026]]; günlük kredi: [[yz.org.tr rehberi|https://yz.org.tr/rehberler/google-flow-nasil-kullanilir]].`,
    `Kling O1 elementleri: [[Kling O1 kullanım kılavuzu|https://kling.ai/quickstart/klingai-video-o1-user-guide]], [[Kling element kütüphanesi|https://kling.ai/release-note/release-notes/u3o4p73f2h]].`,
    `OpenArt video modelleri ve storyboard: [[OpenArt storyboard|https://openart.ai/features/ai-storyboard-generator/]]; Hailuo: [[framesurfer.com|https://framesurfer.com/blogs/hailuo-ai-video]]; Seedance 2.0: [[Dreamina|https://dreamina.capcut.com/tools/seedance-2-0]], [[CapCut duyurusu|https://x.com/capcutapp/status/2037653218751295831]].`,
    `Sora'nın kapanışı: [[OpenAI: Sora 2|https://openai.com/index/sora-2/]] (26 Nisan 2026 itibarıyla Sora ürünü kullanılamıyor). [KONTROL ET]`,
    `Türkçe konuşma hızı (dakikada yaklaşık 120-150 kelime) genel bir ölçüdür; seslendirme süresini ElevenLabs'te dinleyerek doğrula.`,
  ],
};
