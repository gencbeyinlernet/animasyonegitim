// Modül 3 — Yapay Zekâyla Konuşmayı Öğrenmek (45 dk)
const IYI_ISTEK = `Sen el yapımı doğal sabunlar satan Köpük Atölyesi markasının sosyal medya sorumlususun. Yeni çıkan lavanta sabunumuz için bir Instagram gönderi metni yaz.
Hedef kitle: 25-40 yaş arası, doğal ürünleri seven ve cildine özen gösteren kişiler.
Dil: Samimi ve sıcak; okura "sen" diye hitap et.
Uzunluk: En fazla 4 cümle. İlk cümle merak uyandırsın ve kaydırmayı durdursun. Sonuna 5 hashtag ekle.
Örnek üslup: "Banyon küçük bir spa'ya dönüşsün mü?"`;

const GONDERI_SABLON = `Sen Köpük Atölyesi markasının sosyal medya sorumlususun. Lavanta sabunumuz için Instagram gönderi metni yaz.
Hedef kitle: Doğal ürün seven, cildine özen gösteren kişiler.
Dil: Samimi; "sen" diye hitap et.
3 farklı seçenek ver. Her seçeneğin ilk cümlesi farklı bir yolla dikkat çeksin: biri soru, biri şaşırtıcı bir bilgi, biri kısa bir hikâye.
Her seçenek en fazla 4 cümle olsun. Sonunda okura cevabı merak edilen gerçek bir soru sor. En sona 5 hashtag ekle.`;

const GORSEL_ISTEK = `Lavanta sabunu için bir ürün görseli oluştur.
Konu: Mor renkli, el yapımı, dikdörtgen bir lavanta sabunu; üzerinde kurutulmuş lavanta taneleri var.
Arka plan: Beyaz mermer bir banyo tezgâhı; yanında küçük bir cam şişe ve birkaç taze lavanta dalı.
Stil: Gerçekçi, profesyonel ürün fotoğrafı.
Işık: Pencereden gelen yumuşak sabah ışığı, hafif gölgeler.
Açı: Göz hizasından yakın çekim; arka plan hafif bulanık.
Ölçü: Dikey.`;

const VIDEO_ISTEK = `Dikey 9:16 video, 8 saniye.
Sahne: Beyaz mermer bir banyo tezgâhında mor bir lavanta sabunu duruyor; yanında taze lavanta dalları var.
Hareket: Sabunun üzerine yukarıdan yavaşça su damlaları düşüyor ve sabunun yüzeyinde hafif köpük oluşuyor.
Kamera: Sabuna doğru çok yavaş yaklaşıyor.
Işık: Yumuşak sabah ışığı.
Ses: Su damlalarının sesi ve uzaktan hafif kuş sesleri. Müzik ve konuşma yok.
Sabunun şekli ve rengi hiç değişmesin.`;

const YAZDIR_ISTEK = `El yapımı doğal sabun satıyorum. Lavanta sabunumun bir ürün fotoğrafı var. Bu fotoğrafı Kling'de 5 saniyelik bir videoya çevirmek istiyorum. Sosyal medyada çok izlenen türden, izleyeni rahatlatan bir video olsun.
Kling'e yazacağım isteği sen hazırla. İsteği yazmadan önce bana en fazla 5 soru sor.`;

const YAZDIR_CEVAP = `Arka plan beyaz mermer bir banyo tezgâhı. Video dikey olsun. Kamera çok yavaş yaklaşsın. Sabunun üzerine su damlaları düşsün, hafif köpük oluşsun. Sabunun şekli, rengi ve üzerindeki desen hiç değişmesin.`;

module.exports = {
  kod: 'm03',
  baslik: 'Yapay Zekâyla Konuşmayı Öğrenmek',
  ozet: `Yapay zekâdan iyi sonuç almanın yolu doğru istek yazmak. Bu modülde yazı, görsel ve video için herkesin uygulayabileceği basit bir istek yazma yöntemi, isteği yapay zekâya yazdırma ve sonucu düzeltme öğretilir.`,
  araclar: 'ChatGPT, Claude',
  hazirlik: [
    `ChatGPT ve Claude'u ayrı sekmelerde aç; her derse **yeni sohbetle** başla.`,
    `3.1'deki "kötü istek" denemesini ChatGPT'de **Geçici sohbet** ile yap (sağ üstteki simge [KONTROL ET]). ChatGPT'nin hafızası önceki Köpük Atölyesi sohbetlerini hatırlarsa kötü istek bile iyi sonuç verir ve gösterim bozulur.`,
    `3.3'te iki görsel, 3.6'da bir görsel üreteceksin. Her biri bir dakika kadar sürebilir; beklerken söyleyeceğin cümleler kılavuzda var.`,
    `3.4 için çekimden önce **Google Flow**'da kılavuzdaki video isteğiyle bir klip üret ve masaüstüne **ornek-video-istegi.mp4** adıyla kaydet. Videoda sadece oynatacaksın; Flow'u Modül 8'de anlatacaksın.`,
    `3.6'da gösterilen şablonları (bu sayfadaki bütün isteklerin metni) katılımcılara ders kaynağı olarak ekle.`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 3', baslik: 'Yapay Zekâyla Konuşmayı Öğrenmek', alt: 'Yazı, görsel ve video için doğru istek yazmak', bilgi: '6 ders · 45 dakika' },
    // 3.1
    { id: 'b31', tur: 'bolum', no: '3.1', baslik: 'İyi bir istek nasıl yazılır?', sure: 8 },
    { id: 'akil', tur: 'alinti', zemin: 'koyu', ust: 'Önce şunu bil', metin: 'Yapay zekâ __aklını okuyamaz.__\nSöylemediğin her şeyi tahmin eder.', alt: 'İyi sonuç = açık istek' },
    { id: 'kotu-iyi', tur: 'karsilastir', ust: 'Aynı iş, iki istek', baslik: 'Kötü istek, iyi istek', orta: 'vs',
      sol: { ikon: 'frown', baslik: 'Kötü istek', alt: '"Sabun için gönderi yaz."', isaret: 'x', maddeler: ['Hangi sabun?', 'Kim okuyacak?', 'Nasıl bir dil?', 'Ne kadar uzun?'] },
      sag: { ikon: 'smile', baslik: 'İyi istek', alt: 'Beş soruya cevap veriyor', maddeler: ['Lavanta sabunu için Instagram metni', '25-40 yaş, doğal ürün seven', 'Samimi, "sen" diye hitap', 'En fazla 4 cümle, 5 hashtag'] },
      not: 'Kötü istekte yapay zekâ boşlukları kendi tahminiyle doldurur; sonuç sıradan olur.' },
    { id: 'bes-soru', tur: 'kartlar', ust: 'Kolay yöntem', baslik: 'İstek yazmadan önce 5 soru', sutun: 5, sik: true, kartlar: [
      { ikon: 'target', baslik: 'Ne istiyorum?', metin: 'Gönderi metni, görsel, video, senaryo…' },
      { ikon: 'users', baslik: 'Kimin için?', metin: 'Yaş, ilgi alanı, ihtiyaç' },
      { ikon: 'message-circle', baslik: 'Nasıl bir dille?', metin: 'Samimi, resmî, esprili, sıcak' },
      { ikon: 'ruler', baslik: 'Hangi ölçüde?', metin: 'Kaç cümle, kaç saniye, hangi boyut' },
      { ikon: 'quote', baslik: 'Örneğim var mı?', metin: 'Beğendiğin bir cümle ya da görsel' },
    ], not: 'Bonus: İsteğe bir rolle başla. "Sen markamın sosyal medya sorumlususun."' },
    { id: 'iyi-istek', tur: 'istek', ust: 'Beş soruya cevap veren istek', arac: 'ChatGPT', kucuk: true, metin: IYI_ISTEK },
    { id: 'kural31', tur: 'alinti', zemin: 'kirmizi', ust: 'Aklında kalsın', metin: 'Yapay zekâya bir __yeni çalışan__ gibi davran:\nNe istediğini açıkça anlat.' },
    // 3.2
    { id: 'b32', tur: 'bolum', no: '3.2', baslik: 'Gönderi yazısı, başlık ve hashtag istemek', sure: 7, araclar: 'ChatGPT, Claude' },
    { id: 'parcalar32', tur: 'akis', ust: 'Etkileşim alan gönderi metni', baslik: 'Dört parça', adimlar: [
      { ikon: 'hand', baslik: 'İlk cümle', metin: 'Kaydırmayı durdurur' },
      { ikon: 'file-text', baslik: 'Gövde', metin: 'Kısa, tek bir fikir' },
      { ikon: 'circle-help', baslik: 'Gerçek bir soru', metin: 'Yorum yazdırır' },
      { ikon: 'hash', baslik: 'Hashtag', metin: 'En fazla 5 tane' },
    ] },
    { id: 'ilk-satir', tur: 'kartlar', ust: 'Neden ilk cümle?', baslik: 'Akışta sadece ilk satırlar görünür', sutun: 2, kartlar: [
      { ikon: 'eye', baslik: 'İlk bir iki satır', metin: 'Gerisi "devamı" bağlantısının arkasında kalır. Merak uyandırmazsa kimse açmaz.', vurgu: true },
      { ikon: 'hash', baslik: 'En fazla 5 hashtag', metin: 'Instagram Aralık 2025\'ten beri gönderi başına en fazla 5 hashtag\'e izin veriyor. Konuya uygun 3-5 tane yeterli.' },
    ] },
    { id: 'tuzak', tur: 'karsilastir', ust: 'Etkileşimi nasıl istemeli?', baslik: 'Dilenmek değil, sormak', orta: 'vs',
      sol: { ikon: 'ban', baslik: 'Etkileşim tuzağı', isaret: 'x', maddeler: ['"Beğen ve arkadaşını etiketle!"', '"Paylaşmazsan şansın kaçar"'], ornek: 'Instagram bu tür gönderileri takipçi olmayanlara önermiyor.' },
      sag: { ikon: 'message-circle', baslik: 'Gerçek soru', maddeler: ['"Sen hangi kokuyu seçerdin: lavanta mı defne mi?"', '"Akşam banyosu mu sabah duşu mu?"'], ornek: 'Cevabı gerçekten merak edilen soru yorum getirir.' } },
    { id: 'sablon32', tur: 'istek', ust: 'Kopyala, kullan', arac: 'ChatGPT ya da Claude', kucuk: true, metin: GONDERI_SABLON },
    { id: 'iki-arac', tur: 'madde', ust: 'İki aracı birlikte kullan', baslik: 'Aynı isteği ikisine de ver', maddeler: [
      { ikon: 'layers', metin: 'Aynı isteği **ChatGPT** ve **Claude**\'a ver; 6 seçenek olur.' },
      { ikon: 'thumbs-up', metin: 'Beğendiğin cümleleri seç, gerekirse birleştir.' },
      { ikon: 'pencil-line', metin: 'Son okumayı **sen** yap: Marka sesine uyuyor mu?' },
    ] },
    // 3.3
    { id: 'b33', tur: 'bolum', no: '3.3', baslik: 'Görsel isteği yazmak', sure: 9, araclar: 'ChatGPT' },
    { id: 'gorsel-parca', tur: 'kartlar', ust: 'Görsel isteğinin parçaları', baslik: 'Altı parça', sutun: 3, sik: true, kartlar: [
      { ikon: 'box', baslik: 'Konu', metin: 'Ne görünüyor? Renk, şekil, malzeme' },
      { ikon: 'house', baslik: 'Arka plan', metin: 'Nerede? Yanında neler var?' },
      { ikon: 'palette', baslik: 'Stil', metin: 'Fotoğraf mı, çizim mi, 3B mi?' },
      { ikon: 'sun', baslik: 'Işık', metin: 'Sabah ışığı, stüdyo, gün batımı' },
      { ikon: 'camera', baslik: 'Açı', metin: 'Yakın çekim, tepeden, göz hizası' },
      { ikon: 'ratio', baslik: 'Ölçü', metin: 'Kare, dikey, yatay' },
    ] },
    { id: 'stiller', tur: 'etiketler', ust: 'Stil için kullanabileceğin ifadeler', baslik: 'Tek kelime, bambaşka sonuç', ogeler: ['!Profesyonel ürün fotoğrafı', 'Gerçekçi', '!Sevimli 3B çizgi film', 'Sulu boya', 'Düz illüstrasyon', 'Minimalist', 'Yağlı boya tablo', '!Minyatür dünya', 'Kâğıt kesme sanatı', 'Kil animasyon', 'Retro poster', 'Pastel tonlar'] },
    { id: 'isik-aci', tur: 'karsilastir', ust: 'Fotoğrafçı gibi düşün', baslik: 'Işık ve açı', orta: '+', sagVurgu: false,
      sol: { ikon: 'sun', baslik: 'Işık', maddeler: ['Yumuşak sabah ışığı: doğal, huzurlu', 'Altın saat: sıcak, romantik', 'Stüdyo ışığı: temiz, katalog', 'Loş, mum ışığı: dinlendirici'] },
      sag: { ikon: 'camera', baslik: 'Açı', maddeler: ['Yakın çekim: doku ve detay', 'Tepeden çekim: masa düzeni', 'Göz hizası: ürün tanıtımı', 'Arka planı bulanık: ürün öne çıkar'] } },
    { id: 'gorsel-istek', tur: 'istek', ust: 'Altı parçalı görsel isteği', arac: 'ChatGPT', kucuk: true, metin: GORSEL_ISTEK },
    { id: 'yazi-ipucu', tur: 'madde', ust: 'Görselde yazı olacaksa', baslik: 'Yazıyı tırnak içinde ver', maddeler: [
      { ikon: 'quote', metin: 'Yazılacak cümleyi **tırnak içinde** ve tam olarak yaz.' },
      { ikon: 'type', metin: 'Yazının **yerini** söyle: üstte, altta, ortada.' },
      { ikon: 'search', metin: 'Sonuçta yazıyı **harf harf** kontrol et.' },
    ] },
    // 3.4
    { id: 'b34', tur: 'bolum', no: '3.4', baslik: 'Video isteği yazmak', sure: 8 },
    { id: 'video-fark', tur: 'alinti', zemin: 'koyu', ust: 'Fark ne?', metin: 'Video isteği = görsel isteği + __zaman__', alt: 'Ne oluyor, kamera ne yapıyor, ne duyuluyor?' },
    { id: 'video-parca', tur: 'kartlar', ust: 'Video isteğinin parçaları', baslik: 'Beş parça', sutun: 5, sik: true, kartlar: [
      { ikon: 'clapperboard', baslik: 'Sahne', metin: 'Ne, nerede? Görsel isteği gibi' },
      { ikon: 'move', baslik: 'Hareket', metin: 'Sahnede ne oluyor?' },
      { ikon: 'video', baslik: 'Kamera', metin: 'Sabit mi, yaklaşıyor mu?' },
      { ikon: 'volume-2', baslik: 'Ses', metin: 'Konuşma, efekt, ortam sesi' },
      { ikon: 'timer', baslik: 'Süre ve ölçü', metin: '5-8 saniye, dikey 9:16' },
    ] },
    { id: 'kamera', tur: 'kartlar', ust: 'Kamera hareketleri', baslik: 'En çok kullanacağın beş hareket', sutun: 5, sik: true, kartlar: [
      { ikon: 'pause', baslik: 'Sabit', metin: 'Kamera durur, sahne hareket eder' },
      { ikon: 'zoom-in', baslik: 'Yaklaşma', metin: 'Ürüne yavaşça yaklaşır' },
      { ikon: 'zoom-out', baslik: 'Uzaklaşma', metin: 'Detaydan genel görüntüye' },
      { ikon: 'rotate-cw', baslik: 'Etrafında dönme', metin: 'Ürünün çevresinde döner' },
      { ikon: 'arrow-right', baslik: 'Kayma', metin: 'Yana doğru yavaşça kayar' },
    ] },
    { id: 'tek-sahne', tur: 'madde', ust: 'Kısa klipte altın kural', baslik: 'Bir klip, bir sahne, bir hareket', maddeler: [
      { ikon: 'clapperboard', metin: 'Video araçları bir seferde **5-10 saniyelik** klip üretir.' },
      { ikon: 'move', metin: 'Bu kadar kısa sürede **tek bir ana hareket** iste.' },
      { ikon: 'speech', metin: 'Konuşma varsa cümleyi **tırnak içinde** yaz; kısa tut.' },
      { ikon: 'shield-check', metin: 'Ürün varsa ekle: **"Şekli ve rengi hiç değişmesin."**' },
    ] },
    { id: 'video-istek', tur: 'istek', ust: 'Beş parçalı video isteği', arac: 'Google Flow', kucuk: true, metin: VIDEO_ISTEK },
    // 3.5
    { id: 'b35', tur: 'bolum', no: '3.5', baslik: 'İsteği yapay zekâya yazdırmak', sure: 7, araclar: 'Claude' },
    { id: 'yazdir-akis', tur: 'akis', ust: 'İş bölümü', baslik: 'Sen anlat, o yazsın', adimlar: [
      { ikon: 'message-circle', baslik: 'Fikrini anlat', metin: 'Türkçe, kendi cümlelerinle' },
      { ikon: 'circle-help', baslik: 'Sorularını cevapla', metin: '"Önce bana soru sor"' },
      { ikon: 'file-text', baslik: 'Hazır isteği al', metin: 'ChatGPT ya da Claude yazar' },
      { ikon: 'clapperboard', baslik: 'Araca yapıştır', metin: 'Görsel ya da video aracına' },
    ] },
    { id: 'soru-sor', tur: 'alinti', zemin: 'kirmizi', ust: 'Sihirli cümle', metin: '"İsteği yazmadan önce\n__bana soru sor.__"', alt: 'Unuttuğun ayrıntıları yapay zekâ sana hatırlatır.' },
    { id: 'ingilizce', tur: 'karsilastir', ust: 'Türkçe mi, İngilizce mi?', baslik: 'Ne zaman İngilizceye çevirmeli?', orta: '→', sagVurgu: false,
      sol: { ikon: 'message-circle', baslik: 'Önce Türkçe dene', maddeler: ['ChatGPT, Gemini, Canva ve Flow Türkçe anlar', 'Sonuç iyiyse çevirmeye gerek yok'] },
      sag: { ikon: 'globe', baslik: 'Gerekirse çevirt', maddeler: ['Sonuç isteğe uymuyorsa', 'Araç Türkçeyi iyi anlamıyorsa (örneğin Kling)', 'Ekrandaki yazı ve konuşma **Türkçe kalsın**'] } },
    // 3.6
    { id: 'b36', tur: 'bolum', no: '3.6', baslik: 'Sonucu düzeltmek ve hazır şablonlar', sure: 6, araclar: 'ChatGPT' },
    { id: 'duzelt', tur: 'karsilastir', ust: 'Beğenmedin mi?', baslik: 'Baştan başlama, düzelt', orta: 'vs',
      sol: { ikon: 'refresh-cw', baslik: 'Baştan başlamak', isaret: 'x', maddeler: ['Beğendiğin kısımlar da kaybolur', 'Her seferinde yeni bir sürpriz'] },
      sag: { ikon: 'pencil-line', baslik: 'Düzeltme istemek', maddeler: ['Aynı sohbette devam et', 'Sadece değişecek şeyi söyle', 'Geri kalanı korunur'] } },
    { id: 'tek-degisiklik', tur: 'madde', ust: 'Düzeltmenin kuralı', baslik: 'Her seferinde tek değişiklik', maddeler: [
      { ikon: 'target', metin: 'Bir mesajda **bir şeyi** değiştirmesini iste.' },
      { ikon: 'lock', metin: 'Neyin aynı kalacağını söyle: **"Geri kalan her şey aynı kalsın."**' },
      { ikon: 'repeat', metin: 'Olmadıysa aynı düzeltmeyi farklı kelimelerle tekrar iste.' },
    ] },
    { id: 'cumleler', tur: 'etiketler', ust: 'Düzeltme için hazır cümleler', baslik: 'Kopyala, kullan', ogeler: ['Daha kısa yap', 'Daha samimi yaz', '!2. seçeneği geliştir', 'İlk cümleyi daha merak uyandırıcı yap', '!Geri kalan her şey aynı kalsın', 'Sadece arka planı değiştir', 'Ürünü hiç değiştirme', 'Yazıyı büyüt', 'Işığı daha sıcak yap', 'Kamerayı sabit tut'] },
    { id: 'sablonlar', tur: 'kartlar', ust: 'Ders kaynaklarında', baslik: 'Hazır istek şablonların', sutun: 3, sik: true, kartlar: [
      { ikon: 'file-text', baslik: 'Gönderi metni', metin: '3 seçenek, gerçek soru, 5 hashtag' },
      { ikon: 'image', baslik: 'Görsel', metin: 'Altı parçalı görsel isteği' },
      { ikon: 'clapperboard', baslik: 'Video', metin: 'Beş parçalı video isteği' },
      { ikon: 'circle-help', baslik: 'İstek yazdırma', metin: '"Önce bana soru sor"' },
      { ikon: 'pencil-line', baslik: 'Düzeltme', metin: 'Hazır düzeltme cümleleri' },
      { ikon: 'bookmark', baslik: 'Kendi şablonun', metin: 'Beğendiğin istekleri bir notta sakla' },
    ] },
    { id: 'uygulama', tur: 'akis', ust: 'Uygulama', baslik: 'Kendi ürünün için üç istek', adimlar: [
      { ikon: 'file-text', baslik: 'Gönderi metni', metin: '5 soruyla yaz, 3 seçenek iste' },
      { ikon: 'image', baslik: 'Görsel isteği', metin: 'Altı parçayı doldur' },
      { ikon: 'clapperboard', baslik: 'Video isteği', metin: 'Beş parçayı doldur' },
    ], not: 'Bu üç isteği sakla; sonraki modüllerde kullanacağız.' },
    { id: 'ozet', tur: 'madde', ust: 'Modül 3 özeti', baslik: 'Neler öğrendik?', maddeler: [
      { ikon: 'list-checks', metin: 'İstekten önce **5 soru**: ne, kimin için, nasıl bir dil, hangi ölçü, örnek.' },
      { ikon: 'hand', metin: 'Gönderide **ilk cümle** kaydırmayı durdurur; etkileşim dilenmez, gerçek soru sorulur.' },
      { ikon: 'image', metin: 'Görsel: konu, arka plan, stil, ışık, açı, ölçü. Video: sahne, hareket, kamera, ses, süre.' },
      { ikon: 'pencil-line', metin: 'İsteği yapay zekâya yazdır; sonucu **tek tek** düzelt.' },
    ] },
  ],
  dersler: [
    {
      no: '3.1', baslik: 'İyi bir istek nasıl yazılır?', sure: 8, araclar: 'ChatGPT', ortak: 'Benzer',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `Üçüncü modüle hoş geldin. Araçlarımız hazır. Şimdi onlarla nasıl konuşacağımızı öğreneceğiz.`,
          `Yapay zekâya yazdığımız her mesaja "istek" diyoruz. İngilizcede buna "prompt" deniyor; bu kelimeyi çok duyacaksın. Bu eğitimde ben "istek" diyeceğim.`,
          `Bu modül, eğitimin en önemli modüllerinden biri. Çünkü yazı, görsel ya da video, ne üretirsen üret, sonucun kalitesi isteğinin kalitesine bağlı.`,
        ]],
        ['goster', 'b31'],
        ['goster', 'akil'],
        ['soyle', [
          `Önce şunu bilmen gerekiyor: Yapay zekâ aklını okuyamaz.`,
          `Sen ona "bir gönderi yaz" dediğinde, aklındaki ürünü, müşterini, markanın üslubunu bilmez. Söylemediğin her şeyi tahmin eder. Tahmin ettiği şey de genellikle en sıradan cevaptır.`,
          `İsteğin ne kadar açıksa, sonuç o kadar sana özel olur.`,
        ]],
        ['goster', 'kotu-iyi'],
        ['soyle', [
          `Bir örnekle görelim. Solda kötü bir istek var: "Sabun için gönderi yaz."`,
          `Hangi sabun? Kim okuyacak? Nasıl bir dille? Ne kadar uzun? Hiçbiri belli değil.`,
          `Sağdaki istek ise bütün bu soruların cevabını veriyor. Şimdi ikisini de deneyelim.`,
        ]],
        ['yap', { ekran: 'ChatGPT (chatgpt.com), Geçici sohbet', adimlar: [
          `ChatGPT'de **Yeni sohbet** aç ve sağ üstten **Geçici sohbet**'i aç. [KONTROL ET]`,
          `Kötü isteği yapıştır, **Enter**.`,
        ], istek: `Sabun için gönderi yaz.` }],
        ['soyle', `Cevaba bak. Fena değil ama hiçbir markaya ait değil. Bu metni dünyadaki herhangi bir sabun markası kullanabilir.`],
        ['goster', 'bes-soru'],
        ['soyle', [
          `İyi bir istek yazmak için sana çok basit bir yöntem vereceğim: İstek yazmadan önce kendine beş soru sor.`,
          `Bir: Ne istiyorum? Gönderi metni mi, görsel mi, video mu?`,
          `İki: Kimin için? Müşterin kim; kaç yaşında, neyi seviyor?`,
          `Üç: Nasıl bir dille? Samimi mi, resmî mi, esprili mi?`,
          `Dört: Hangi ölçüde? Kaç cümle, kaç saniye, hangi boyut?`,
          `Beş: Örneğim var mı? Beğendiğin bir cümleyi ya da görseli örnek olarak verirsen, yapay zekâ ne istediğini çok daha iyi anlar.`,
          `Bir de bonus: İsteğe bir rolle başla. "Sen markamın sosyal medya sorumlususun" gibi. Böylece yapay zekâ o işi bilen biri gibi cevap verir.`,
        ]],
        ['goster', 'iyi-istek'],
        ['soyle', `İşte beş soruya cevap veren isteğimiz. Rolü var, ürünü var, hedef kitlesi var, dili, uzunluğu ve örneği var. Aynı geçici sohbette deneyelim.`],
        ['yap', { ekran: 'ChatGPT, aynı Geçici sohbet', adimlar: [
          `İyi isteği yapıştır, **Enter**.`,
          `İki cevabı göstermek için sayfayı yukarı kaydır, sonra tekrar aşağı in.`,
        ], istek: IYI_ISTEK }],
        ['soyle', [
          `Farkı görüyor musun? Bu metin artık bizim markamıza ait. Lavanta sabunundan bahsediyor, müşterimize "sen" diye sesleniyor ve ilk cümlesi merak uyandırıyor.`,
          `İsteği yazmak bir dakikamı aldı ama sonucu düzeltmek için harcayacağım on dakikayı kurtardı.`,
        ]],
        ['sonuc', `Aynı sohbette iki gönderi metni: sıradan bir metin ve Köpük Atölyesi'ne özel bir metin.`],
        ['goster', 'kural31'],
        ['soyle', `Kısaca: Yapay zekâya yeni işe başlamış bir çalışan gibi davran. Ona ne istediğini açıkça anlatırsan, işini iyi yapar.`],
      ],
    },
    {
      no: '3.2', baslik: 'Gönderi yazısı, başlık ve hashtag istemek', sure: 7, araclar: 'ChatGPT, Claude',
      akis: [
        ['goster', 'b32'],
        ['goster', 'parcalar32'],
        ['soyle', [
          `Şimdi beş soru kuralını sosyal medya gönderisine uygulayalım. Etkileşim alan bir gönderi metninin dört parçası var.`,
          `İlk cümle: Kaydırmayı durduran cümle. Gövde: Kısa ve tek bir fikir. Sonra gerçek bir soru. En sonda da hashtag'ler.`,
        ]],
        ['goster', 'ilk-satir'],
        ['soyle', [
          `İlk cümle neden bu kadar önemli? Çünkü Instagram akışında metnin sadece ilk bir iki satırı görünür. Gerisi "devamı" bağlantısının arkasında kalır. İlk cümle merak uyandırmazsa kimse devamını açmaz.`,
          `Hashtag'lerde de bir değişiklik oldu: Instagram, Aralık 2025'ten beri bir gönderide en fazla beş hashtag kullanılmasına izin veriyor. Konuya gerçekten uygun üç beş hashtag yeterli.`,
        ]],
        ['dikkat', `Hashtag sınırı Aralık 2025'te duyuruldu ve kademeli uygulandı. Çekim günü bir gönderiye altı hashtag yazmayı deneyerek kontrol et. [KONTROL ET]`],
        ['goster', 'tuzak'],
        ['soyle', [
          `Etkileşim istemenin de doğru ve yanlış yolu var.`,
          `"Beğen, arkadaşını etiketle, paylaş" diye dilenen gönderilere Instagram etkileşim tuzağı diyor. Bu gönderiler takipçilerine yine görünür; ama Instagram onları seni henüz takip etmeyen kişilere önermiyor. Yani büyümeni yavaşlatıyor.`,
          `Doğru yol, cevabı gerçekten merak edilen bir soru sormak. "Sen hangi kokuyu seçerdin: lavanta mı, defne mi?" Bu soru yorum getirir; yorumlar da gönderini daha çok kişiye taşır.`,
        ]],
        ['goster', 'sablon32'],
        ['soyle', [
          `Bu bilgileri bir isteğe dönüştürdüm. Dikkat et: Üç farklı seçenek istiyorum ve her birinin ilk cümlesi farklı bir yolla dikkat çeksin istiyorum. Biri soruyla, biri şaşırtıcı bir bilgiyle, biri kısa bir hikâyeyle.`,
          `Aynı isteği hem ChatGPT'ye hem Claude'a vereceğim.`,
        ]],
        ['yap', { ekran: 'ChatGPT ve Claude sekmeleri', adimlar: [
          `ChatGPT'de **Yeni sohbet** aç, şablonu yapıştır, **Enter**.`,
          `Claude sekmesine geç, **Yeni sohbet** aç, aynı şablonu yapıştır, **Enter**.`,
          `İki sonucu sırayla göster; her seçenekte ilk cümlenin üzerinden fareyle geç.`,
          `ChatGPT'ye dön ve düzeltme isteğini yaz, **Enter**.`,
        ], istek: [
          { baslik: 'Şablon', metin: GONDERI_SABLON },
          { baslik: 'Düzeltme (ChatGPT\'de, aynı sohbette)', metin: `2. seçeneği beğendim. İlk cümlesini aynen koru, metni 2 cümleye indir.` },
        ] }],
        ['soyle', [
          `Şimdi elimde altı seçenek var. ChatGPT'nin ikinci seçeneğindeki ilk cümleyi beğendim; Claude'un sorusunu da beğendim. İkisini birleştirebilirim.`,
          `Son olarak ChatGPT'den ikinci seçeneği kısaltmasını istiyorum. Bak, istediğim cümleyi korudu ve metni kısalttı.`,
          `Bir şeyi unutma: Son okumayı her zaman sen yapacaksın. Yapay zekâ markanı senin kadar tanımıyor. Metin senin ağzından çıkmış gibi durmuyorsa, değiştir.`,
        ]],
        ['goster', 'iki-arac'],
        ['sonuc', `ChatGPT ve Claude'da üçer gönderi seçeneği; ChatGPT'de kısaltılmış ikinci seçenek.`],
      ],
    },
    {
      no: '3.3', baslik: 'Görsel isteği yazmak', sure: 9, araclar: 'ChatGPT',
      akis: [
        ['goster', 'b33'],
        ['soyle', [
          `Görsel isteği yazmak, bir fotoğrafçıya ne çekeceğini anlatmaya benzer. Ne kadar ayrıntı verirsen, aklındaki görüntüye o kadar yaklaşırsın.`,
          `Önce ayrıntı vermeden ne olduğunu görelim.`,
        ]],
        ['yap', { ekran: 'ChatGPT', adimlar: [
          `ChatGPT'de **Yeni sohbet** aç.`,
          `Kısa isteği yapıştır, **Enter**. Görsel gelene kadar aşağıdaki slayta geç ve anlatmaya devam et.`,
        ], istek: `Lavanta sabunu görseli oluştur.` }],
        ['goster', 'gorsel-parca'],
        ['soyle', [
          `Görsel beklerken iyi bir görsel isteğinin altı parçasına bakalım.`,
          `Bir: Konu. Ne görünüyor? Rengi, şekli, malzemesi ne?`,
          `İki: Arka plan. Nerede duruyor, yanında neler var?`,
          `Üç: Stil. Gerçek bir fotoğraf mı, çizim mi, üç boyutlu bir çizgi film mi?`,
          `Dört: Işık. Sabah ışığı mı, stüdyo ışığı mı, gün batımı mı?`,
          `Beş: Açı. Yakından mı, tepeden mi, göz hizasından mı?`,
          `Altı: Ölçü. Kare mi, dikey mi, yatay mı? Instagram akışı ve Reels için çoğunlukla dikey kullanacağız.`,
        ]],
        ['goster', 'stiller'],
        ['soyle', [
          `Stil parçası sonucu en çok değiştiren parçadır. Tek bir kelime, bambaşka bir görsel demek.`,
          `"Profesyonel ürün fotoğrafı" dersen katalog gibi bir sonuç alırsın. "Sevimli üç boyutlu çizgi film" dersen animasyon filmlerinden çıkmış gibi bir görsel alırsın. "Minyatür dünya" dersen ürününü küçük insanların yaşadığı bir dünyanın içinde görürsün; bu tarz son dönemde sosyal medyada çok beğeni alıyor.`,
        ]],
        ['goster', 'isik-aci'],
        ['soyle', [
          `Işık görselin duygusunu belirler. Yumuşak sabah ışığı doğal ve huzurlu, altın saat sıcak ve romantik, stüdyo ışığı temiz ve profesyonel bir his verir.`,
          `Açı ise neyi göstereceğini belirler. Sabunun dokusunu göstermek istiyorsan yakın çekim, masanın düzenini göstermek istiyorsan tepeden çekim iste. Arka planın bulanık olmasını istersen ürün öne çıkar.`,
        ]],
        ['soyle', `İlk görselimiz geldi. Bak: Bir lavanta sabunu var ama ortamı, ışığı, açısı tamamen yapay zekânın tahmini. Şimdi altı parçalı isteği deneyelim.`],
        ['goster', 'gorsel-istek'],
        ['yap', { ekran: 'ChatGPT, aynı sohbet', adimlar: [
          `Altı parçalı isteği yapıştır, **Enter**.`,
          `Görsel gelince iki görseli yan yana göstermek için sayfayı kaydır; ikinci görseli tıklayıp büyüt.`,
        ], istek: GORSEL_ISTEK }],
        ['soyle', [
          `Her parçayı ayrı bir satıra yazdım ve başına adını koydum. Böyle yazmak zorunda değilsin; ama hem senin için düzenli olur hem de yapay zekâ hiçbir parçayı atlamaz.`,
        ]],
        ['dal', [
          { kosul: 'Görsel isteğe uygun çıktıysa:', soyle: `İşte fark. Mermer tezgâh, cam şişe, lavanta dalları, sabah ışığı, bulanık arka plan... Hepsi istediğim gibi. Artık bu görsel bir tahmin değil, benim tarifim.` },
          { kosul: 'Bir parça eksik ya da yanlışsa:', soyle: `Görsel genel olarak tarifime uyuyor ama şu kısım istediğim gibi olmadı. Bunu baştan üreterek değil, düzeltme isteyerek çözeceğiz; nasıl yapılacağını bu modülün son dersinde göreceğiz.` },
        ]],
        ['goster', 'yazi-ipucu'],
        ['soyle', `Bir ipucu daha: Görselin üzerinde yazı olacaksa, yazılacak cümleyi tırnak içinde ve tam olarak ver, yerini de söyle. Sonuç gelince de yazıyı harf harf kontrol et.`],
        ['sonuc', `Aynı sohbette iki görsel: tek kelimelik istekle ve altı parçalı istekle üretilmiş lavanta sabunu.`],
        ['dikkat', `İkinci görseli silme; 3.6'da aynı sohbette düzeltme yapacaksın.`],
      ],
    },
    {
      no: '3.4', baslik: 'Video isteği yazmak', sure: 8, araclar: 'Sunum, örnek video',
      akis: [
        ['goster', 'b34'],
        ['goster', 'video-fark'],
        ['soyle', [
          `Video isteği, görsel isteğine bir şey daha ekler: zaman.`,
          `Görselde sadece ne göründüğünü anlatırsın. Videoda ayrıca sahnede ne olduğunu, kameranın ne yaptığını ve ne duyulduğunu anlatman gerekir.`,
        ]],
        ['goster', 'video-parca'],
        ['soyle', [
          `Video isteğinin beş parçası var.`,
          `Bir: Sahne. Görsel isteğinde öğrendiğin her şey burada: konu, arka plan, stil ve ışık.`,
          `İki: Hareket. Sahnede ne oluyor? Su damlıyor mu, köpük mü oluşuyor, maskot el mi sallıyor?`,
          `Üç: Kamera. Kamera sabit mi duruyor, yaklaşıyor mu, ürünün etrafında mı dönüyor?`,
          `Dört: Ses. Google Flow gibi bazı araçlar görüntüyle birlikte ses de üretiyor. Konuşma mı olacak, su sesi mi, kuş sesi mi? Müzik istemiyorsan bunu da yaz.`,
          `Beş: Süre ve ölçü. Kaç saniye, dikey mi yatay mı?`,
        ]],
        ['goster', 'kamera'],
        ['soyle', [
          `Kamera hareketleri videoya profesyonel bir his verir. En çok kullanacağın beş hareket şunlar.`,
          `Sabit kamera: Kamera durur, sadece sahne hareket eder. Yaklaşma: Kamera ürüne yavaşça yaklaşır. Uzaklaşma: Detaydan başlar, genel görüntüye açılır. Etrafında dönme: Kamera ürünün çevresinde döner. Kayma: Kamera yana doğru yavaşça kayar.`,
          `İsteğinde "yavaşça" kelimesini sık kullan. Hızlı kamera hareketlerinde görüntü bozulmaya daha yatkın.`,
        ]],
        ['goster', 'tek-sahne'],
        ['soyle', [
          `Video isteğinde en sık yapılan hata, bir klibe çok fazla şey sığdırmaya çalışmak.`,
          `Video araçları bir seferde genellikle beş ile on saniye arasında bir klip üretir. Bu kadar kısa bir sürede tek bir sahne ve tek bir ana hareket iste. Daha uzun bir video istiyorsan, birden fazla klip üretip birleştireceğiz; bunu Modül 8'de yapacağız.`,
          `Videoda biri konuşacaksa söyleyeceği cümleyi tırnak içinde yaz ve kısa tut.`,
          `Videoda ürünün varsa şu cümleyi mutlaka ekle: "Ürünün şekli ve rengi hiç değişmesin." Video araçları hareket ettirirken ürünü bozmaya meyillidir.`,
        ]],
        ['goster', 'video-istek'],
        ['soyle', [
          `İşte beş parçalı video isteğimiz. Sahne: mermer tezgâhta lavanta sabunu. Hareket: üzerine su damlaları düşüyor, köpük oluşuyor. Kamera: çok yavaş yaklaşıyor. Ses: su damlaları ve uzaktan kuş sesleri, müzik ve konuşma yok. Süre: sekiz saniye, dikey.`,
          `Bu isteği Modül 8'de Google Flow'a birlikte yazacağız. Şimdi sana sonucunu göstereyim.`,
        ]],
        ['yap', { ekran: 'Masaüstü', adimlar: [
          `Masaüstündeki **ornek-video-istegi.mp4** dosyasını tam ekran oynat; sesi açık olsun.`,
        ] }],
        ['soyle', [
          `Su sesi, yavaşça yaklaşan kamera, köpüren sabun... Bu tür rahatlatıcı videolar sosyal medyada çok izleniyor; çünkü insanlar onları sonuna kadar, hatta tekrar tekrar izliyor. İzlenme süresi de Instagram'ın en çok önem verdiği şeylerden biri.`,
        ]],
        ['sonuc', `Beş parçalı video isteği ve bu istekle üretilmiş örnek klip.`],
      ],
    },
    {
      no: '3.5', baslik: 'İsteği yapay zekâya yazdırmak', sure: 7, araclar: 'Claude',
      akis: [
        ['goster', 'b35'],
        ['soyle', [
          `Şimdi sana işini çok kolaylaştıracak bir şey göstereceğim: İsteği yapay zekâya yazdırmak.`,
          `Görsel ve video isteklerinde ayrıntıları hatırlamak zor olabilir. Kamera hareketleri, ışık türleri, stil adları... Bunları ezberlemek zorunda değilsin.`,
        ]],
        ['goster', 'yazdir-akis'],
        ['soyle', [
          `İş bölümü şöyle: Sen fikrini kendi cümlelerinle, Türkçe anlatırsın. ChatGPT ya da Claude, görsel ya da video aracı için hazır bir istek yazar. Sen de o isteği kopyalayıp araca yapıştırırsın.`,
        ]],
        ['goster', 'soru-sor'],
        ['soyle', [
          `Burada sihirli bir cümle var: "İsteği yazmadan önce bana soru sor."`,
          `Bu cümleyi eklediğinde yapay zekâ hemen yazmaya başlamaz. Önce eksik bilgileri sorar. Böylece senin aklına gelmeyen ayrıntıları o sana hatırlatır.`,
          `Deneyelim. Lavanta sabunumun fotoğrafını Kling'de videoya çevirmek istiyorum ve isteği Claude'a yazdıracağım.`,
        ]],
        ['yap', { ekran: 'Claude (claude.ai)', adimlar: [
          `Claude'da **Yeni sohbet** aç, ilk isteği yapıştır, **Enter**.`,
          `Claude'un sorularını tek tek sesli oku.`,
          `Cevapları mesaj kutusuna yaz (örnek cevap aşağıda; Claude'un sorularına göre uyarla), **Enter**.`,
          `Claude isteği yazınca isteğin üzerinden fareyle geç; sahne, hareket, kamera parçalarını göster.`,
          `Çeviri isteğini yaz, **Enter**.`,
        ], istek: [
          { baslik: 'İlk istek', metin: YAZDIR_ISTEK },
          { baslik: 'Örnek cevap', metin: YAZDIR_CEVAP },
          { baslik: 'Çeviri isteği', metin: `Bu isteği İngilizceye çevir.` },
        ] }],
        ['soyle', [
          `Bak, Claude bana arka planı, kamera hareketini, videonun ölçüsünü ve ürünün değişmemesini sordu. Bunların bir kısmını ben unutmuştum.`,
          `Cevaplarımı verdim ve Claude, Kling'e yapıştırabileceğim hazır bir istek yazdı.`,
        ]],
        ['goster', 'ingilizce'],
        ['soyle', [
          `Peki isteği İngilizceye çevirmeli miyiz?`,
          `ChatGPT, Gemini, Canva ve Google Flow Türkçe isteği iyi anlıyor. Önce Türkçe dene; sonuç iyiyse çevirmene gerek yok.`,
          `Ama sonuç isteğine uymuyorsa ya da araç Türkçeyi iyi anlamıyorsa isteği İngilizceye çevirt. Kling bunlardan biri; İngilizce istekte daha iyi sonuç veriyor.`,
          `Tek bir kural var: Görselde yazacak cümleler ve videodaki konuşmalar Türkçe kalsın. Çeviri isterken bunu da söyle: "Tırnak içindeki cümleleri çevirme."`,
        ]],
        ['sonuc', `Claude'un soruları, cevaplar ve Kling için hazır istek; aynı isteğin İngilizcesi.`],
        ['dikkat', `Claude'un soruları her seferinde farklı olabilir. Soruları okurken doğal davran; cevapları kendi cümlelerinle yaz.`],
      ],
    },
    {
      no: '3.6', baslik: 'Sonucu düzeltmek ve hazır şablonlar', sure: 6, araclar: 'ChatGPT',
      akis: [
        ['goster', 'b36'],
        ['goster', 'duzelt'],
        ['soyle', [
          `Sonucu beğenmediğinde ilk aklına gelen şey baştan başlamak olabilir. Yeni bir sohbet açarsın, isteği yeniden yazarsın.`,
          `Ama böyle yapınca beğendiğin kısımlar da kaybolur ve her seferinde yeni bir sürprizle karşılaşırsın.`,
          `Doğru yol, aynı sohbette düzeltme istemek. Sadece değişecek şeyi söylersin, geri kalanı korunur.`,
        ]],
        ['goster', 'tek-degisiklik'],
        ['soyle', [
          `Düzeltmenin bir kuralı var: Her seferinde tek değişiklik.`,
          `Bir mesajda beş şeyi birden değiştirmesini istersen, yapay zekâ bazılarını unutur ya da beğendiğin yerleri de değiştirir. Bir mesajda bir şey iste.`,
          `Bir de neyin aynı kalacağını söyle: "Geri kalan her şey aynı kalsın." Bu cümle, düzeltmede en çok işine yarayacak cümle.`,
          `3.3'te ürettiğimiz görselin stilini değiştirerek deneyelim.`,
        ]],
        ['yap', { ekran: 'ChatGPT, 3.3\'teki sohbet', adimlar: [
          `3.3'te altı parçalı görseli ürettiğin sohbeti sol menüden aç.`,
          `Düzeltme isteğini yaz, **Enter**.`,
          `Yeni görsel gelince önceki görselle karşılaştır: sabunun yeri, mermer, cam şişe, lavanta dalları.`,
        ], istek: `Bu görseldeki her şey aynı kalsın. Sadece stili sevimli 3B çizgi film tarzına çevir.` }],
        ['dal', [
          { kosul: 'Düzen korunduysa:', soyle: `Bak, sahnenin düzeni aynı: sabun aynı yerde, mermer tezgâh, cam şişe ve lavanta dalları duruyor. Sadece stil değişti. İsteğin bir parçasını değiştirdik, sonuç da sadece o parçada değişti.` },
          { kosul: 'Düzen değiştiyse:', soyle: `Görsel genel olarak aynı ama bazı ayrıntılar değişti. Görsel araçları düzeltmede ayrıntıları her zaman yüzde yüz koruyamıyor. Bu durumda aynı düzeltmeyi farklı kelimelerle bir kez daha isteyebilirsin.` },
        ]],
        ['goster', 'cumleler'],
        ['soyle', `Düzeltme için en çok kullanacağın cümleleri bir araya getirdim: "Daha kısa yap", "Daha samimi yaz", "Sadece arka planı değiştir", "Ürünü hiç değiştirme" ve en önemlisi "Geri kalan her şey aynı kalsın".`],
        ['goster', 'sablonlar'],
        ['soyle', [
          `Bu modülde kullandığımız bütün istekleri hazır şablon olarak ders kaynaklarına ekledim. Gönderi metni, görsel, video, istek yazdırma ve düzeltme cümleleri. Kopyalayıp kendi ürününe göre değiştirerek kullanabilirsin.`,
          `Bir de alışkanlık edin: Güzel sonuç veren bir istek yazdığında onu bir not dosyasında sakla. Zamanla kendi şablon kütüphanen oluşur.`,
        ]],
        ['goster', 'uygulama'],
        ['soyle', [
          `Şimdi sıra sende. Kendi ürünün için üç istek yaz: Beş soru kuralıyla bir gönderi metni isteği, altı parçalı bir görsel isteği ve beş parçalı bir video isteği.`,
          `Bu üç isteği sakla. Sonraki modüllerde onları kullanacağız.`,
        ]],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. İstek yazmadan önce beş soru soruyoruz. Gönderide ilk cümle kaydırmayı durdurur; etkileşimi dilenmiyor, gerçek bir soru soruyoruz. Görselin altı, videonun beş parçası var. İsteği yapay zekâya yazdırabiliriz ve sonucu baştan üretmek yerine tek tek düzeltiyoruz.`,
          `Bir sonraki modülde bu bilgilerle markamızın kimliğini oluşturacağız: logo, renkler ve markamızın maskotu Baloncuk.`,
        ]],
        ['sonuc', `3.3'teki görselin 3B çizgi film stilindeki hâli; katılımcıya verilen şablon listesi.`],
      ],
    },
  ],
  kaynaklar: [
    `Instagram'ın hashtag sınırı (gönderi başına 5, Aralık 2025): [[Social Media Today|https://www.socialmediatoday.com/news/instagram-implements-new-limits-on-hashtag-use/808309/]], [[Business Today|https://www.businesstoday.in/technology/news/story/no-more-hashtag-stuffing-instagram-limits-hashtag-usage-to-just-5-per-reel-and-post-507444-2025-12-19]].`,
    `Etkileşim tuzağının takipçi olmayanlara önerilmemesi: [[Instagram Yardım Merkezi: Öneri yönergeleri|https://help.instagram.com/313829416281232]], [[Instagram Creators: Recommendations|https://creators.instagram.com/blog/instagram-recommendations-eligibility-tips-creators]].`,
    `Akışta metnin ilk bir iki satırının (yaklaşık 125 karakter) görünmesi resmî bir sayı değildir, ölçümlere dayanır: [[Sendible|https://www.sendible.com/insights/instagram-character-limit]].`,
    `Instagram'ın en önemli sinyalleri (izlenme süresi, beğeni, gönderme): Adam Mosseri'nin 2025 açıklamaları; ayrıntı Modül 8.1'de.`,
  ],
};
