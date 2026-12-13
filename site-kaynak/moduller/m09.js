// Modül 9 — Ses, Kurgu ve Kalite: Videoyu Bitirmek (66 dk)
const VO_METIN = `Bazen tek bir koku her şeyi değiştirir. Lavanta sabunuyla banyon, küçük bir spa'ya dönüşsün. Köpük Atölyesi. El yapımı, doğal.`;

const VO_ETIKETLI = `[warmly] Bazen tek bir koku... her şeyi değiştirir. [softly] Lavanta sabunuyla banyon, küçük bir spa'ya dönüşsün. [cheerfully] Köpük Atölyesi. El yapımı, doğal.`;

const SUNO_FON = `calm acoustic lo-fi, soft guitar, light piano, warm and relaxing spa mood, 80 bpm, instrumental`;

const JINGLE_ISTEK = `Köpük Atölyesi için 15 saniyelik, Türkçe, neşeli bir marka şarkısı (jingle) sözü yaz.
4 satır olsun; [Verse] ve [Chorus] etiketlerini kullan.
Marka adı nakaratta geçsin. Lavanta, köpük ve el yapımı kelimeleri olsun.
Kısa, söylemesi kolay kelimeler seç.`;

const SUNO_SARKI = `Şarkı sözü:
[Verse]
Lavanta kokusu, köpük köpük
Banyon olsun küçük bir spa
[Chorus]
Köpük Atölyesi, el yapımı
Doğadan gelen mutluluk, ah!

Müzik stili:
cheerful acoustic pop jingle, ukulele, hand claps, bright female vocal, Turkish, catchy, 110 bpm`;

const BALONCUK_PORTRE = `Bu karakter sayfasındaki Baloncuk'u tek başına, ön cepheden ve doğrudan kameraya bakarken göster. Ağzı küçük ama belirgin olsun; hafifçe gülümsüyor. Arka plan sade, krem rengi. Göğüs hizasından yakın plan, dikey 9:16.
Stil: sevimli 3B animasyon. Baloncuk hiç değişmesin.`;

const BALONCUK_SES = `Ses tarifi:
A cute, cheerful little cartoon character with a light, playful, slightly high-pitched voice. Friendly and bubbly, speaking Turkish with clear pronunciation.

Seslendirilecek replik:
Merhaba, ben Baloncuk! Bu lavanta sabununu çok seviyorum. Kokusunu bir duysan... Banyon spa'ya döner!`;

const HEDRA_ISTEK = `Neşeli ve sevimli bir şekilde kameraya konuşuyor; konuşurken gözleri parlıyor, başını hafifçe sallıyor ve sonunda göz kırpıyor. Kamera sabit.`;

const HEYGEN_METIN = `Merhaba! Köpük Atölyesi'nin kış koleksiyonu çıktı. Lavanta, defne ve zeytinyağlı sabunlarımız şimdi hediye kutusunda: üçü bir arada, 399 lira. Sipariş için profildeki bağlantıya tıkla.`;

module.exports = {
  kod: 'm09',
  baslik: 'Ses, Kurgu ve Kalite: Videoyu Bitirmek',
  ozet: `Modül 8'deki klipler ElevenLabs ile Türkçe seslendirilir, Suno ile müzik ve marka şarkısı eklenir. Baloncuk Hedra ile dudakları senkronlu konuşturulur, HeyGen ile konuşan avatar ve çok dilli video yapılır. Video CapCut Pro'da kurgulanır, altyazılanır ve dışa aktarılır; Topaz ile 1080p, 2K ve 4K'ya yükseltilir.`,
  araclar: 'ElevenLabs, Suno, Claude, Gemini, Hedra, Kling, HeyGen, CapCut Pro, Topaz Astra',
  hazirlik: [
    `Masaüstünde Modül 8'in dört klibi olsun: **sahne-1.mp4**, **sahne-2.mp4** (8.8'de seçtiğin), **sahne-3.mp4**, **sahne-4.mp4**. Ayrıca **logo.png** ve **baloncuk-karakter-sayfasi.png**.`,
    `Hesaplar: ElevenLabs, Suno, Hedra, HeyGen ve Topaz Astra'ya giriş yapılmış olsun. CapCut masaüstü (Modül 2.4) kurulu olsun; Pro aboneliği ya da deneme süresi açık olsun. [KONTROL ET]`,
    `**Suno**'da ücretsiz hesapla indirme çok sınırlı. Derste şarkı indireceksen Pro aboneliğini çekimden önce başlat ya da yedek dosyayı hazır tut. [KONTROL ET]`,
    `Her üretim için çekimden önce bir **yedek** hazırla ve masaüstüne kaydet: **seslendirme.mp3**, **muzik.mp3**, **jingle.mp3**, **baloncuk-ses.mp3**, **baloncuk-konusuyor.mp4**, **heygen-duyuru.mp4**, **sahne-3-1080p.mp4**.`,
    `9.5 ve 9.6 aynı CapCut projesi üzerinde çekilir. 9.5'in sonunda projenin bir kopyasını al (**Kopyala**); 9.6 bir kesinti olursa o kopyadan başlar.`,
  ],
  slaytlar: [
    { id: 'kapak', tur: 'kapak', ust: 'Modül 9', baslik: 'Ses, Kurgu ve Kalite: Videoyu Bitirmek', alt: 'Seslendirme, müzik, konuşan karakter, kurgu ve 4K', bilgi: '8 ders · 68 dakika' },
    // 9.1
    { id: 'b91', tur: 'bolum', no: '9.1', baslik: 'ElevenLabs ile Türkçe seslendirme', sure: 8, araclar: 'ElevenLabs' },
    { id: 'ses-katman', tur: 'kartlar', ust: 'Videonun yarısı ses', baslik: 'Üç ses katmanı', sutun: 3, kartlar: [
      { ikon: 'mic', baslik: 'Seslendirme', metin: 'Hikâyeyi anlatır; duyguyu verir', vurgu: true },
      { ikon: 'music', baslik: 'Müzik', metin: 'Havayı ve temposu belirler' },
      { ikon: 'audio-lines', baslik: 'Efekt sesleri', metin: 'Köpük, su, kapı; Veo üretti' },
    ] },
    { id: 'vo-metin', tur: 'istek', ust: 'Seslendirme metni (Modül 8 senaryosundan)', arac: 'ElevenLabs · Metinden sese', metin: VO_METIN },
    { id: 'eleven-akis', tur: 'akis', ust: 'ElevenLabs', baslik: 'Metinden sese dört adım', adimlar: [
      { ikon: 'user-round', baslik: 'Ses seç', metin: 'Ses kütüphanesi, Türkçe filtresi' },
      { ikon: 'cpu', baslik: 'Model seç', metin: 'Eleven v3 ya da Multilingual v2' },
      { ikon: 'type', baslik: 'Metni yapıştır', metin: 'Gerekirse duygu etiketi ekle' },
      { ikon: 'download', baslik: 'Dinle, indir', metin: 'Beğenmezsen yeniden üret' },
    ] },
    { id: 'etiketler', tur: 'etiketler', ust: 'Eleven v3', baslik: 'Duyguyu köşeli parantezle söyle', ogeler: ['![warmly] sıcak', '[softly] yumuşak', '[cheerfully] neşeli', '[whispers] fısıltı', '[excited] heyecanlı', '[laughs] güler', '[sighs] iç çeker', '[pause] durur'], not: 'Etiketler İngilizce yazılır; metin Türkçe kalır.' },
    { id: 'vo-etiketli', tur: 'istek', ust: 'Etiketli seslendirme metni', arac: 'ElevenLabs · Eleven v3', metin: VO_ETIKETLI },
    { id: 'turkce-ipucu', tur: 'madde', ust: 'Türkçe için', baslik: 'Doğru okunması için', maddeler: [
      { ikon: 'hash', metin: '**Sayıları yazıyla yaz:** "399 lira" yerine "üç yüz doksan dokuz lira".' },
      { ikon: 'pause', metin: '**Noktalama duraklamadır:** Virgül kısa, üç nokta uzun durur.' },
      { ikon: 'spell-check', metin: '**Zor kelimeyi okunduğu gibi yaz** ya da cümleyi değiştir.' },
      { ikon: 'gauge', metin: '**Hız:** Ürün videosunda biraz yavaş, sakin bir ses.' },
    ] },
    { id: 'eleven-kosul', tur: 'karsilastir', ust: 'Ücretsiz mi, ücretli mi?', baslik: 'Satış videosunda ücretli paket', orta: 'vs',
      sol: { ikon: 'gift', baslik: 'Ücretsiz', isaret: 'x', maddeler: ['Ayda 10.000 kredi (≈10 dakika)', 'Ticari kullanım yok', 'Kaynak göstermek zorunlu'] },
      sag: { ikon: 'badge-check', baslik: 'Starter ve üstü', maddeler: ['Ticari kullanım hakkı', 'Kaynak göstermek gerekmez', 'Ayda yaklaşık 6 dolar'] },
      not: 'Fiyatlar Aralık 2026; çekim günü elevenlabs.io/pricing sayfasına bak.' },
    // 9.2
    { id: 'b92', tur: 'bolum', no: '9.2', baslik: 'Yapay zekâ ile arka plan müziği ve şarkı: Suno', sure: 8, araclar: 'Suno, Claude' },
    { id: 'muzik-yol', tur: 'kartlar', ust: 'Müzik nereden?', baslik: 'Üç yol', sutun: 3, kartlar: [
      { ikon: 'instagram', baslik: 'Instagram ses koleksiyonu', metin: 'İşletme hesabında ticari kullanıma izinli müzikler' },
      { ikon: 'scissors', baslik: 'CapCut müzikleri', metin: '"Ticari kullanım" filtresi olanlar' },
      { ikon: 'sparkles', baslik: 'Suno', metin: 'Videona özel fon müziği ve marka şarkısı', vurgu: true },
    ], not: 'Popüler bir şarkıyı izinsiz satış videosunda kullanmak telif ihlalidir; video sessize alınabilir.' },
    { id: 'suno-fon', tur: 'istek', ust: 'Fon müziği: sözsüz', arac: 'Suno · Müzik stili', metin: SUNO_FON },
    { id: 'stil-ipucu', tur: 'madde', ust: 'Müzik stilini yazarken', baslik: 'Dört bilgi yeter', maddeler: [
      { ikon: 'guitar', metin: '**Tür ve çalgı:** acoustic, lo-fi, soft guitar, piano' },
      { ikon: 'smile', metin: '**Duygu:** calm, warm, cheerful' },
      { ikon: 'gauge', metin: '**Tempo:** 80 bpm sakin, 110 bpm neşeli' },
      { ikon: 'ban', metin: '**Sanatçı adı yazma;** Suno kabul etmez.' },
    ] },
    { id: 'jingle-istek', tur: 'istek', ust: 'Marka şarkısının sözleri', arac: 'Claude · Köpük Atölyesi projesi', kucuk: true, metin: JINGLE_ISTEK },
    { id: 'suno-sarki', tur: 'istek', ust: 'Marka şarkısı', arac: 'Suno · Özel mod', kucuk: true, metin: SUNO_SARKI },
    { id: 'suno-kosul', tur: 'tablo', ust: 'Suno koşulları', baslik: 'Ücretsiz ve Pro', sik: true, basliklar: ['', 'Ücretsiz', 'Pro'], satirlar: [
      ['Kredi', 'Günde 50 (≈10 şarkı)', 'Ayda 2.500'],
      ['İndirme', 'Çok sınırlı', 'Var'],
      ['Ticari kullanım', 'Yok', 'Var (Pro\'dayken üretilen şarkılar)'],
      ['Fiyat', '0', 'Ayda yaklaşık 10 dolar'],
    ], not: 'Ücretsizken üretilen şarkı, sonradan Pro\'ya geçince ticari olmaz. Fiyatlar Aralık 2026.' },
    // 9.3
    { id: 'b93', tur: 'bolum', no: '9.3', baslik: 'Dudak senkronu: maskotu ve ürünü konuşturmak', sure: 9, araclar: 'Gemini, ElevenLabs, Hedra, Kling' },
    { id: 'dudak-akis', tur: 'akis', ust: 'Dudak senkronu', baslik: 'Görsel ve ses birleşir', adimlar: [
      { ikon: 'image', baslik: 'Görsel', metin: 'Yüzü önden, ağzı görünen' },
      { ikon: 'mic', baslik: 'Ses', metin: 'Karakterin sesi ve repliği' },
      { ikon: 'wand-sparkles', baslik: 'Dudak senkronu', metin: 'Ağız sese göre hareket eder' },
      { ikon: 'smile', baslik: 'Konuşan karakter', metin: 'Mimik, göz, baş hareketi' },
    ] },
    { id: 'dudak-araclar', tur: 'tablo', ust: 'Hangi araç?', baslik: 'Dört yol', sik: true, basliklar: ['Araç', 'Ne verirsin?', 'En iyi olduğu iş'], satirlar: [
      ['Hedra', 'Görsel + ses', 'Maskot, çizim, konuşan ürün'],
      ['Kling', 'Ürettiğin video + ses', 'Hareketli sahnede konuşma'],
      ['Veo 3.1', 'İstekte tırnak içinde replik', 'Kısa diyalog; Türkçe sonucu değişken'],
      ['HeyGen', 'Metin + avatar', 'İnsan görünümlü sunucu'],
    ] },
    { id: 'portre-istek', tur: 'istek', ust: 'Konuşmaya uygun portre', arac: 'Gemini', kucuk: true, metin: BALONCUK_PORTRE },
    { id: 'baloncuk-ses', tur: 'istek', ust: 'Baloncuk\'un sesi', arac: 'ElevenLabs · Ses tasarımı', kucuk: true, metin: BALONCUK_SES },
    { id: 'hedra-istek', tur: 'istek', ust: 'Konuşma sırasında ne yapsın?', arac: 'Hedra · Character-3', metin: HEDRA_ISTEK },
    { id: 'iyi-portre', tur: 'madde', ust: 'İyi sonuç için', baslik: 'Konuşan karakterin dört kuralı', maddeler: [
      { ikon: 'scan-face', metin: '**Yüz önden,** ağız açıkça görünsün.' },
      { ikon: 'user-round', metin: '**Tek karakter,** sade arka plan.' },
      { ikon: 'timer', metin: '**Kısa replik:** 10 saniyenin altında.' },
      { ikon: 'shield-check', metin: '**Gerçek bir kişinin yüzü** ancak kendi izniyle.' },
    ] },
    // 9.4
    { id: 'b94', tur: 'bolum', no: '9.4', baslik: 'Konuşan avatar ve çok dilli uyarlama: HeyGen', sure: 8, araclar: 'HeyGen' },
    { id: 'heygen-neler', tur: 'kartlar', ust: 'HeyGen', baslik: 'Üç kullanım', sutun: 3, kartlar: [
      { ikon: 'user-round', baslik: 'Hazır avatar', metin: 'Metni yaz, avatar Türkçe anlatsın' },
      { ikon: 'scan-face', baslik: 'Dijital ikiz', metin: 'Kendi yüzün ve sesinle, kendi iznin' },
      { ikon: 'languages', baslik: 'Videoyu çevir', metin: 'Aynı video, başka bir dilde' },
    ] },
    { id: 'heygen-metin', tur: 'istek', ust: 'Kampanya duyurusu', arac: 'HeyGen · Avatar videosu', metin: HEYGEN_METIN },
    { id: 'heygen-kosul', tur: 'madde', ust: 'Ücretsiz pakette', baslik: 'Denemek için yeterli', maddeler: [
      { ikon: 'film', metin: 'Ayda **3 video,** her biri en fazla **1 dakika.**' },
      { ikon: 'stamp', metin: 'Videolarda **filigran** var.' },
      { ikon: 'languages', metin: 'Çeviri ve dudak uyumlu çeviri **sınırlı deneme.**' },
      { ikon: 'coins', metin: 'Filigransız ve çok dilli kullanım **ücretli paketlerde.**' },
    ] },
    { id: 'izin', tur: 'alinti', zemin: 'koyu', ust: 'Kişilik hakları', metin: 'Bir başkasının yüzü ve sesi,\n__onun izni olmadan kullanılmaz.__', alt: 'Ünlülerin, müşterilerin, çalışanların yüzü ve sesi dahil. Ayrıntısı Modül 13\'te.' },
    // 9.5
    { id: 'b95', tur: 'bolum', no: '9.5', baslik: 'CapCut Pro ile temel kurgu: klipleri birleştirmek, tempo ve geçiş', sure: 10, araclar: 'CapCut Pro' },
    { id: 'kurgu-izler', tur: 'canli', sahne: 'kurgu', ust: 'Zaman çizelgesi', baslik: 'Dört iz, tek video', toplam: 16, izler: [
      { ad: 'Video', ikon: 'film', tur: 'video', parcalar: [{ bas: 0, son: 3, ad: 'Sahne 1' }, { bas: 3, son: 8, ad: 'Sahne 2' }, { bas: 8, son: 13, ad: 'Sahne 3' }, { bas: 13, son: 16, ad: 'Sahne 4' }] },
      { ad: 'Seslendirme', ikon: 'mic', tur: 'ses', parcalar: [{ bas: 3, son: 7.6, ad: 'Bazen tek bir koku…' }, { bas: 8, son: 12.6, ad: 'Lavanta sabunuyla…' }, { bas: 13, son: 15.6, ad: 'Köpük Atölyesi' }] },
      { ad: 'Müzik', ikon: 'music', tur: 'muzik', parcalar: [{ bas: 0, son: 16, ad: 'Fon müziği · seslendirmenin altında' }] },
      { ad: 'Yazı', ikon: 'type', tur: 'yazi', parcalar: [{ bas: 0, son: 3, ad: 'Kanca yazısı' }, { bas: 3, son: 13, ad: 'Altyazı' }, { bas: 13, son: 16, ad: 'Logo' }] },
    ] },
    { id: 'capcut-ekran', tur: 'kartlar', ust: 'CapCut masaüstü', baslik: 'Ekranın dört bölümü', sutun: 4, sik: true, kartlar: [
      { ikon: 'folder-open', baslik: 'Medya', metin: 'Sol üst: dosyalar, müzik, metin, efekt' },
      { ikon: 'monitor-play', baslik: 'Önizleme', metin: 'Orta: videonun son hâli' },
      { ikon: 'sliders-horizontal', baslik: 'Ayarlar', metin: 'Sağ: seçili parçanın ayarları' },
      { ikon: 'gallery-horizontal', baslik: 'Zaman çizelgesi', metin: 'Alt: izler ve parçalar' },
    ] },
    { id: 'kisayol', tur: 'tablo', ust: 'Kısayollar', baslik: 'Kurguyu hızlandıran tuşlar', sik: true, basliklar: ['İş', 'Windows', 'Mac'], satirlar: [
      ['Oynat / durdur', 'Boşluk', 'Boşluk'],
      ['Oynatma çizgisinden böl', 'Ctrl + B', 'Cmd + B'],
      ['Seçili parçayı sil', 'Delete', 'Delete'],
      ['Geri al', 'Ctrl + Z', 'Cmd + Z'],
      ['Zaman çizelgesini yakınlaştır', 'Ctrl + / Ctrl −', 'Cmd + / Cmd −'],
    ] },
    { id: 'tempo-kural', tur: 'madde', ust: 'Tempo', baslik: 'Kesmenin dört kuralı', maddeler: [
      { ikon: 'timer', metin: '**2-3 saniyede bir** görüntü değişsin.' },
      { ikon: 'scissors', metin: '**Hareketin üstünde kes:** Bir hareket biterken değil, sürerken.' },
      { ikon: 'zap', metin: '**İlk kare en güçlü kare** olsun; boş açılış yok.' },
      { ikon: 'repeat', metin: '**Geçiş az olsun:** Çoğu yerde düz kesme yeter.' },
    ] },
    { id: 'ses-seviye', tur: 'tablo', ust: 'Ses seviyeleri', baslik: 'Kim önde, kim arkada?', sik: true, basliklar: ['Ses', 'Seviye', 'Neden?'], satirlar: [
      ['Seslendirme', '0 dB', 'Her kelime net duyulmalı'],
      ['Efekt sesleri (Veo)', 'Yaklaşık −10 dB', 'Hissedilsin, öne çıkmasın'],
      ['Müzik', 'Yaklaşık −18 dB', 'Seslendirmenin altında kalsın'],
    ], not: 'Müziğin başına ve sonuna kısa ses açılışı ve kapanışı ekle.' },
    // 9.6
    { id: 'b96', tur: 'bolum', no: '9.6', baslik: 'CapCut Pro ile efekt, altyazı ve dışa aktarma', sure: 8, araclar: 'CapCut Pro' },
    { id: 'altyazi-akis', tur: 'akis', ust: 'Otomatik altyazı', baslik: 'Bir dakikada altyazı', adimlar: [
      { ikon: 'captions', baslik: 'Oluştur', metin: 'Otomatik altyazı, dil: Türkçe' },
      { ikon: 'spell-check', baslik: 'Düzelt', metin: 'Marka ve ürün adlarını kontrol et' },
      { ikon: 'type', baslik: 'Stil ver', metin: 'Kalın, büyük, kontrastlı' },
      { ikon: 'target', baslik: 'Yerleştir', metin: 'Güvenli alanın içine' },
    ] },
    { id: 'guvenli', tur: 'canli', sahne: 'guvenli', ust: 'Reels\'te yazı nereye?', baslik: 'Yazı ve altyazı güvenli alanda', yazi: 'Bu banyoya ne oldu?', etiketler: [
      { ikon: 'panels-top-left', baslik: 'Üst ≈250 piksel', metin: 'Profil adı ve süre çubuğu' },
      { ikon: 'message-circle', baslik: 'Alt ≈250 piksel', metin: 'Açıklama, düğmeler ve müzik bilgisi' },
      { ikon: 'target', baslik: 'Orta: güvenli alan', metin: 'Kanca yazısı ve altyazı burada' },
    ] },
    { id: 'efekt', tur: 'kartlar', ust: 'Az ama yerinde', baslik: 'Üç dokunuş', sutun: 3, kartlar: [
      { ikon: 'type', baslik: 'Kanca yazısı', metin: 'İlk 3 saniye: "Bu banyoya ne oldu?"' },
      { ikon: 'activity', baslik: 'Ritim işaretleri', metin: 'Kesimleri müziğin vuruşlarına oturt' },
      { ikon: 'zoom-in', baslik: 'Yavaş yakınlaşma', metin: 'Son sahnede ürüne' },
    ] },
    { id: 'disa-aktar', tur: 'tablo', ust: 'Dışa aktarma', baslik: 'Bu ayarlarla kaydet', sik: true, basliklar: ['Ayar', 'Değer', 'Not'], satirlar: [
      ['Çözünürlük', '1080p', 'Instagram ve TikTok için yeterli'],
      ['Kare hızı', '30 kare/sn', 'Kliplerinle aynı'],
      ['Biçim', 'MP4', 'Her yerde açılır'],
      ['Oran', '9:16, sonra 1:1 ve 16:9', 'Aynı projeden üç video'],
      ['Kapak', 'En güçlü kare', 'Profil ızgarasında görünür'],
    ], not: 'Ücretsiz CapCut 1080p\'ye kadar; 4K dışa aktarma ve bazı efektler Pro\'da.' },
    // 9.7
    { id: 'b97', tur: 'bolum', no: '9.7', baslik: 'Topaz ile video kalitesini yükseltmek: 1080p, 2K, 4K', sure: 7, araclar: 'Topaz Astra, CapCut' },
    { id: 'cozunurluk', tur: 'canli', sahne: 'cozunurluk', ust: 'Çözünürlük', baslik: 'Aynı video, farklı netlik', ogeler: [
      { ad: '720p', w: 720, h: 1280, metin: 'Veo 3.1 Lite ücretsiz çıktısı' },
      { ad: '1080p', w: 1080, h: 1920, metin: 'Reels, TikTok, Shorts için yeterli', vurgu: true },
      { ad: '2K', w: 1440, h: 2560, metin: 'Reklam, keskin ürün ayrıntısı' },
      { ad: '4K', w: 2160, h: 3840, metin: 'YouTube, büyük ekran' },
    ] },
    { id: 'ne-zaman', tur: 'karsilastir', ust: 'Her video yükseltilmez', baslik: 'Ne zaman Topaz?', orta: 'vs',
      sol: { ikon: 'badge-check', baslik: 'Yükselt', maddeler: ['720p klipler', 'Ürün ayrıntısı bulanıksa', 'Reklam ve YouTube videosu'] },
      sag: { ikon: 'ban', baslik: 'Gerek yok', isaret: 'x', maddeler: ['Zaten 1080p ve net', 'Sadece Reels\'te paylaşılacak', 'Hareketi bozuk klip'] },
      not: 'Topaz netleştirir; bozuk hareketi ya da değişen ürünü düzeltmez.' },
    { id: 'topaz-akis', tur: 'akis', ust: 'Topaz Astra', baslik: 'Dört adımda yükseltme', adimlar: [
      { ikon: 'upload', baslik: 'Yükle', metin: '720p klip' },
      { ikon: 'sliders-horizontal', baslik: 'Mod seç', metin: 'Aslına sadık ya da yaratıcı' },
      { ikon: 'maximize', baslik: 'Çözünürlük', metin: '1080p, 2K ya da 4K' },
      { ikon: 'download', baslik: 'Karşılaştır, indir', metin: 'Önce ve sonra' },
    ] },
    { id: 'topaz-kosul', tur: 'madde', ust: 'Maliyet', baslik: 'Krediyi doğru kullan', maddeler: [
      { ikon: 'coins', metin: 'Standart paket ayda **yaklaşık 19 dolar:** 400 kredi, yaklaşık **10 dakika** HD video.' },
      { ikon: 'calendar-x', metin: 'Krediler **ay sonunda silinir,** devretmez.' },
      { ikon: 'scissors', metin: 'Bütün videoyu değil, **sadece gereken klibi** yükselt.' },
      { ikon: 'shield-check', metin: 'Ürün videosunda **aslına sadık** modu seç.' },
    ] },
    // 9.8
    { id: 'b98', tur: 'bolum', no: '9.8', baslik: 'Uygulama: etkileşim almaya uygun 15–20 saniyelik ürün videosu', sure: 10, araclar: 'Bütün modül' },
    { id: 'uretim-hatti', tur: 'akis', ust: 'Üretim sırası', baslik: 'Fikirden yayına', adimlar: [
      { ikon: 'file-text', baslik: 'Planla', metin: 'Senaryo ve storyboard' },
      { ikon: 'clapperboard', baslik: 'Üret', metin: 'Klipler, ses, müzik' },
      { ikon: 'maximize', baslik: 'Yükselt', metin: 'Gereken klipleri' },
      { ikon: 'scissors', baslik: 'Kurgula', metin: 'Altyazı, yazı, dışa aktar' },
    ], not: 'Yükseltme kurgudan önce: Klibi değiştirirsin, altyazı ve yazı bozulmaz.' },
    { id: 'kontrol', tur: 'madde', ust: 'Yayın öncesi', baslik: 'Altı soruluk kontrol', kucuk: true, maddeler: [
      { ikon: 'hand', metin: '**Kanca** ilk saniyede mi?' },
      { ikon: 'captions', metin: '**Altyazı** doğru ve güvenli alanda mı?' },
      { ikon: 'volume-2', metin: '**Seslendirme** müziğin üstünde net duyuluyor mu?' },
      { ikon: 'shield-check', metin: '**Ürün** baştan sona aynı mı?' },
      { ikon: 'stamp', metin: '**Filigran** ve ticari kullanım hakkı tamam mı?' },
      { ikon: 'repeat', metin: '**Son kare** ilk kareye bağlanıyor mu?' },
    ] },
    { id: 'iki-izleme', tur: 'karsilastir', ust: 'Kendin test et', baslik: 'İki kez izle, iki şey bul', orta: '+', ortaIkon: 'plus', sagVurgu: false,
      sol: { ikon: 'volume-x', baslik: 'Sesi kapat, izle', maddeler: ['Görüntü tek başına anlatıyor mu?', 'Altyazı okunuyor mu?', 'Ürün net görünüyor mu?'] },
      sag: { ikon: 'ear', baslik: 'Gözünü kapat, dinle', maddeler: ['Seslendirme net mi?', 'Müzik konuşmayı örtüyor mu?', 'Ses birden kesiliyor mu?'] } },
    { id: 'izleyici-testi', tur: 'madde', ust: 'İzleyici testi', baslik: '"Beğendin mi?" diye sorma', maddeler: [
      { ikon: 'users', metin: 'Videoyu **bilmeyen 2-3 kişiye** bir kez izlet.' },
      { ikon: 'package', metin: '**"Bu video ne satıyor?"** Cevap ürün değilse, ürün az görünüyor.' },
      { ikon: 'tag', metin: '**"Markanın adı neydi?"** Hatırlanmıyorsa, logo sonda daha uzun kalsın.' },
      { ikon: 'hand', metin: '**"İlk saniyede ne gördün?"** Kanca fark edilmediyse, ilk saniyeyi güçlendir.' },
      { ikon: 'pencil', metin: 'Cevaplardan **bir somut düzeltme** seç, sonra yayınla.' },
    ] },
    { id: 'uygulama', tur: 'kartlar', ust: 'Uygulama', baslik: 'Kendi ürün videonu bitir', sutun: 3, kartlar: [
      { ikon: 'mic', baslik: 'Ses', metin: 'Seslendirme ve müzik ekle' },
      { ikon: 'scissors', baslik: 'Kurgu', metin: '15-20 saniye; kanca, altyazı, döngü' },
      { ikon: 'send', baslik: 'Paylaş', metin: 'Reels olarak; sonuçlarını Modül 11\'de ölçeceğiz' },
    ] },
    { id: 'ozet', tur: 'madde', ust: 'Modül 9 özeti', baslik: 'Neler öğrendik?', kucuk: true, maddeler: [
      { ikon: 'mic', metin: '**ElevenLabs:** Türkçe ses, duygu etiketleri, yazıyla sayılar.' },
      { ikon: 'music', metin: '**Suno:** Sözsüz fon müziği ve marka şarkısı.' },
      { ikon: 'smile', metin: '**Hedra ve Kling:** Görsel + ses = konuşan karakter.' },
      { ikon: 'languages', metin: '**HeyGen:** Avatar, çeviri; izinsiz yüz ve ses yok.' },
      { ikon: 'scissors', metin: '**CapCut Pro:** Kurgu, ses seviyesi, altyazı, dışa aktarma.' },
      { ikon: 'maximize', metin: '**Topaz:** Sadece gereken klibi, kurgudan önce yükselt.' },
    ] },
  ],
  dersler: [
    {
      no: '9.1', baslik: 'ElevenLabs ile Türkçe seslendirme', sure: 8, araclar: 'ElevenLabs',
      akis: [
        ['goster', 'kapak'],
        ['soyle', [
          `Dokuzuncu modüle hoş geldin. Modül 8'de dört sahnemizi ürettik. Ama henüz bir video değil; dört ayrı klip.`,
          `Bu modülde onları bitmiş bir videoya dönüştüreceğiz: Seslendirme, müzik ve marka şarkısı ekleyeceğiz; Baloncuk'u konuşturacağız; videoyu CapCut'ta kurgulayıp altyazısını ekleyeceğiz ve en sonda kalitesini yükselteceğiz.`,
        ]],
        ['goster', 'b91'],
        ['goster', 'ses-katman'],
        ['soyle', [
          `Bir videonun yarısı sestir. Sesi kötü bir video, görüntüsü ne kadar güzel olursa olsun kaydırılır. Bir videoda üç ses katmanı olur.`,
          `Bir: Seslendirme. Hikâyeyi anlatır ve duyguyu verir.`,
          `İki: Müzik. Videonun havasını ve temposunu belirler.`,
          `Üç: Efekt sesleri. Köpük, su, kapı gıcırtısı. Bunların bir kısmını Veo bizim için zaten üretti.`,
          `Seslendirmeyle başlayalım.`,
        ]],
        ['goster', 'vo-metin'],
        ['soyle', [
          `Bu, Modül 8'de Claude'un yazdığı senaryodaki seslendirme metni. On dokuz kelime; on üç saniyeye rahatça sığıyor.`,
          `Bu metni ElevenLabs'te doğal bir Türkçe sese çevireceğiz. ElevenLabs, Türkçe dahil yetmişten fazla dilde en doğal bulunan seslerden birini üretiyor.`,
        ]],
        ['goster', 'eleven-akis'],
        ['soyle', [
          `Dört adımda çalışıyor.`,
          `Bir: Ses seç. Ses kütüphanesinde binlerce ses var; dil filtresinden Türkçe'yi seçip dinliyorsun.`,
          `İki: Model seç. Eleven v3 duyguyu en iyi veren model; Multilingual v2 daha dengeli ve tutarlı.`,
          `Üç: Metni yapıştır. İstersen duygu etiketi eklersin; birazdan göstereceğim.`,
          `Dört: Dinle ve indir. Beğenmezsen aynı metni yeniden üretirsin; her üretim biraz farklı olur.`,
        ]],
        ['yap', { ekran: 'ElevenLabs (elevenlabs.io)', adimlar: [
          `Sol menüden **Text to Speech** (Metinden sese) ekranını aç. [KONTROL ET]`,
          `Ses seçme kutusundan **Voice Library**'ye (ses kütüphanesi) geç; dil filtresinden **Turkish** seç; anlatım için sıcak bir kadın sesini dinle ve seç.`,
          `Model olarak **Eleven v3**'ü seç.`,
          `Seslendirme metnini yapıştır, **Generate speech** (Oluştur); sonucu dinlet.`,
        ], istek: VO_METIN }],
        ['soyle', [
          `Dinledin mi? Oldukça doğal. Ama bir ürün videosu için biraz düz. Daha sıcak, daha samimi olsun istiyorum. Bunun için Eleven v3'ün duygu etiketlerini kullanacağız.`,
        ]],
        ['goster', 'etiketler'],
        ['soyle', [
          `Köşeli parantez içinde, cümlenin önüne nasıl söylenmesini istediğini yazıyorsun: sıcak, yumuşak, neşeli, fısıltıyla, heyecanla; hatta gülme ve iç çekme.`,
          `Etiketler İngilizce yazılıyor; metin Türkçe kalıyor. Ses, etiketi okumuyor; sadece o duyguyla konuşuyor.`,
        ]],
        ['goster', 'vo-etiketli'],
        ['yap', { ekran: 'ElevenLabs', adimlar: [
          `Metin kutusundaki metni sil; etiketli metni yapıştır, **Generate speech**.`,
          `İlk sesi ve yeni sesi arka arkaya dinlet.`,
          `Beğendiğin sürümü **Download** (İndir) ile indir; adını **seslendirme.mp3** yap.`,
        ], istek: VO_ETIKETLI }],
        ['dal', [
          { kosul: 'Yeni ses daha iyiyse:', soyle: `Fark büyük: İlk cümle sıcak, ikinci yumuşak, marka adı neşeli. Bir de "koku" kelimesinden sonraki üç nokta, sesin orada kısa bir an durmasını sağladı. Bu sesi kullanacağım.` },
          { kosul: 'Etiketler doğal durmazsa:', soyle: `Bu kez etiketler biraz abartılı oldu. Her üretim farklı; bir kez daha üretiyorum. Hâlâ olmazsa etiketleri azaltırım ya da Multilingual v2 modeline geçerim; o model daha sakin okur.` },
        ]],
        ['goster', 'turkce-ipucu'],
        ['soyle', [
          `Türkçe metinlerde dört ipucu var.`,
          `Bir: Sayıları yazıyla yaz. "399 lira" yazarsan ses bazen rakamları tek tek okuyabilir; "üç yüz doksan dokuz lira" yazarsan doğru okur.`,
          `İki: Noktalama işaretleri duraklamadır. Virgül kısa, üç nokta daha uzun bir duraklama verir.`,
          `Üç: Bir kelime yanlış okunuyorsa onu okunduğu gibi yaz ya da cümleyi değiştir.`,
          `Dört: Hız. Ürün videolarında biraz yavaş ve sakin bir ses daha güven verir. Ayarlardaki hız kaydırıcısıyla biraz yavaşlatabilirsin.`,
        ]],
        ['goster', 'eleven-kosul'],
        ['soyle', [
          `Şimdi önemli bir konu: ticari kullanım.`,
          `Soldaki ücretsiz pakette ayda on bin kredin var; bu yaklaşık on dakikalık ses demek. Ama ücretsiz paketle ürettiğin sesi satış amaçlı bir videoda kullanamazsın ve kaynak olarak ElevenLabs'i göstermen gerekir.`,
          `Sağdaki en düşük ücretli paket, yani Starter, ayda yaklaşık altı dolar ve ticari kullanım hakkı veriyor. Satış videosunda kullanacaksan bu paket gerekiyor.`,
        ]],
        ['sonuc', `ElevenLabs'te Eleven v3 ve duygu etiketleriyle üretilmiş Türkçe seslendirme (seslendirme.mp3).`],
        ['dikkat', [
          `ElevenLabs'in menü adları İngilizce olabilir; arayüz dili ve menü yerleri çekim günü kontrol edilmeli. [KONTROL ET]`,
          `Eleven v3'ün etiketleri Türkçe metinde her zaman aynı etkiyi vermez. Çekimden önce bu metni dene; olmazsa Multilingual v2 ile göster. [KONTROL ET]`,
        ]],
      ],
    },
    {
      no: '9.2', baslik: 'Yapay zekâ ile arka plan müziği ve şarkı: Suno', sure: 8, araclar: 'Suno, Claude',
      akis: [
        ['goster', 'b92'],
        ['goster', 'muzik-yol'],
        ['soyle', [
          `Videomuza müzik ekleyeceğiz. Ama önce şunu bilmelisin: Radyoda çalan popüler bir şarkıyı satış videonda izinsiz kullanamazsın. Bu telif ihlalidir; videonun sesi kapatılabilir ya da kaldırılabilir.`,
          `Peki müzik nereden? Üç yol var.`,
          `Bir: Instagram'ın ses koleksiyonu. İşletme hesabında Instagram sana sadece ticari kullanıma izinli müzikleri gösterir. Paylaşırken oradan seçebilirsin.`,
          `İki: CapCut'ın müzik kütüphanesi. Ticari kullanım için işaretli olanları seçmelisin.`,
          `Üç: Suno. Videona özel, sana ait bir müzik ürettirirsin. Hatta markana özel bir şarkı. Bugün bunu yapacağız.`,
        ]],
        ['goster', 'suno-fon'],
        ['soyle', [
          `Önce sözsüz bir fon müziği. Suno'da müzik stilini İngilizce kelimelerle tarif ediyoruz: sakin, akustik, lo-fi, yumuşak gitar, hafif piyano, sıcak ve rahatlatıcı bir spa havası, dakikada seksen vuruş. Bir de "instrumental", yani sözsüz.`,
        ]],
        ['yap', { ekran: 'Suno (suno.com)', adimlar: [
          `Sol menüden **Create** (Oluştur) ekranını aç; **Custom** (Özel) modunu seç. [KONTROL ET]`,
          `**Instrumental** (Sözsüz) düğmesini aç.`,
          `**Style of Music** (Müzik stili) kutusuna stili yapıştır; başlık olarak **Köpük Atölyesi Fon** yaz; **Create**.`,
          `Gelen iki şarkıyı sırayla dinlet.`,
        ], istek: SUNO_FON }],
        ['goster', 'stil-ipucu'],
        ['soyle', [
          `Suno iki farklı sürüm üretti. Beklerken stil yazmanın dört kuralına bakalım.`,
          `Bir: Tür ve çalgı. Akustik mi, lo-fi mı; gitar mı, piyano mu?`,
          `İki: Duygu. Sakin, sıcak, neşeli.`,
          `Üç: Tempo. Dakikada seksen vuruş sakin; yüz on vuruş neşeli ve hareketli.`,
          `Dört: Sanatçı adı yazma. "Şu şarkıcı gibi" dersen Suno isteği kabul etmez; o tarzı kelimelerle tarif et.`,
        ]],
        ['dal', [
          { kosul: 'Müzik uygunsa:', soyle: `İkinci sürüm tam bir spa havasında: yumuşak gitar, arkada hafif piyano. Seslendirmenin altında güzel duracak. Bunu indiriyorum.` },
          { kosul: 'Müzik fazla hareketliyse:', soyle: `İki sürüm de biraz hareketli oldu. Stile "very calm, slow" ekleyip tempoyu yetmişe indiriyorum ve yeniden üretiyorum. Tek değişiklik.` },
        ]],
        ['soyle', `Şimdi daha eğlenceli bir şey yapalım: markamıza özel kısa bir şarkı, yani jingle. Reklamlarda duyduğun, akılda kalan o kısa marka şarkıları gibi. Sözlerini Claude'a yazdıracağım.`],
        ['goster', 'jingle-istek'],
        ['yap', { ekran: 'Claude, Köpük Atölyesi projesi', adimlar: [
          `Projede **Yeni sohbet** aç; isteği yapıştır, **Enter**.`,
          `Gelen sözleri sesli oku; kopyala.`,
        ], istek: JINGLE_ISTEK }],
        ['goster', 'suno-sarki'],
        ['soyle', [
          `Claude'un yazdığı sözler bunlara çok yakın. [Verse] ve [Chorus] etiketleri Suno'ya hangi bölümün kıta, hangisinin nakarat olduğunu söylüyor.`,
          `Müzik stilini de neşeli yaptım: ukulele, el çırpma, parlak bir kadın sesi, Türkçe, yüz on vuruş.`,
        ]],
        ['yap', { ekran: 'Suno', adimlar: [
          `**Instrumental** düğmesini kapat.`,
          `**Lyrics** (Şarkı sözü) kutusuna Claude'un sözlerini yapıştır.`,
          `**Style of Music** kutusuna stili yapıştır; başlık **Köpük Atölyesi Jingle**; **Create**.`,
          `İki sürümü dinlet; beğendiğini **Download → MP3** ile **jingle.mp3** olarak indir. Fon müziğini de **muzik.mp3** olarak indir. [KONTROL ET]`,
        ], istek: SUNO_SARKI }],
        ['dal', [
          { kosul: 'Şarkı güzel olduysa:', soyle: `Markamızın şarkısı hazır! "Köpük Atölyesi, el yapımı" nakaratı akılda kalıyor. Bu şarkıyı videonun sonunda, logonun göründüğü anda kullanabiliriz; ya da bir kampanya videosunun tamamında.` },
          { kosul: 'Türkçe telaffuz bozuksa:', soyle: `Bazı kelimeler biraz yabancı aksanla söylenmiş. Suno'da Türkçe sözler bazen böyle olur. Bir kez daha üretiyorum; olmazsa sorunlu kelimeyi daha basit bir kelimeyle değiştiririm.` },
        ]],
        ['goster', 'suno-kosul'],
        ['soyle', [
          `Suno'nun koşulları da ElevenLabs'e benziyor. Ücretsiz pakette her gün elli kredi var; bu yaklaşık on şarkı. Ama ücretsiz pakette indirme çok sınırlı ve ticari kullanım hakkı yok.`,
          `Pro paket ayda yaklaşık on dolar; indirme ve ticari kullanım hakkı veriyor. Dikkat: Hak, şarkıyı ürettiğin andaki pakete bağlı. Ücretsizken ürettiğin bir şarkı, sonradan Pro'ya geçsen de ticari olmaz. Satışta kullanacağın şarkıyı Pro'dayken üret.`,
        ]],
        ['sonuc', `Suno'da sözsüz fon müziği (muzik.mp3) ve Claude'un sözleriyle Türkçe marka şarkısı (jingle.mp3).`],
        ['dikkat', `Suno'nun arayüzü ve mod adları (Simple, Custom, Advanced) sık değişiyor; ücretsiz indirme hakkı da 2026'da kısıtlandı. Çekim günü kontrol et; indiremiyorsan yedek dosyaları kullan. [KONTROL ET]`],
      ],
    },
    {
      no: '9.3', baslik: 'Dudak senkronu: maskotu ve ürünü konuşturmak', sure: 9, araclar: 'Gemini, ElevenLabs, Hedra, Kling',
      akis: [
        ['goster', 'b93'],
        ['soyle', `Modül 8'de "konuşan ürün" ve "maskot dizisi" formatlarının çok beğeni aldığını söylemiştik. Şimdi Baloncuk'u konuşturacağız.`],
        ['goster', 'dudak-akis'],
        ['soyle', [
          `Dudak senkronu dört adımda çalışıyor.`,
          `Bir: Bir görsel. Karakterin yüzü önden görünmeli, ağzı belli olmalı.`,
          `İki: Bir ses. Karakterin sesi ve söyleyeceği replik.`,
          `Üç: Yapay zekâ ikisini birleştirir; ağzı sese göre hareket ettirir.`,
          `Dört: Sonuç, konuşan bir karakter. Sadece ağzı değil; gözleri, mimikleri ve başı da hareket eder.`,
        ]],
        ['goster', 'dudak-araclar'],
        ['soyle', [
          `Bunun için dört yol var.`,
          `Hedra'ya bir görsel ve bir ses verirsin; maskotları, çizimleri, hatta konuşan bir sabunu konuşturmakta çok başarılı.`,
          `Kling'de daha önce ürettiğin bir videoya ses verip dudaklarını senkronlayabilirsin; karakter hareket ederken konuşur.`,
          `Veo 3.1'de repliği istekte tırnak içinde yazarsın; görüntüyle sesi birlikte üretir. Kısa diyaloglarda işe yarar ama Türkçe sonuç her seferinde aynı kalitede değil.`,
          `HeyGen ise insan görünümlü sunucular için; onu bir sonraki derste göreceğiz.`,
          `Biz Hedra ile başlayacağız. Önce konuşmaya uygun bir Baloncuk portresine ihtiyacımız var.`,
        ]],
        ['goster', 'portre-istek'],
        ['yap', { ekran: 'Gemini', adimlar: [
          `Gemini'de **Yeni sohbet** aç; **baloncuk-karakter-sayfasi.png** dosyasını yükle.`,
          `İsteği yapıştır, **Enter**; sonucu **baloncuk-portre.png** olarak indir.`,
        ], istek: BALONCUK_PORTRE }],
        ['soyle', [
          `Portrede Baloncuk önden bakıyor, ağzı belirgin ve arka plan sade. Dudak senkronu için ideal.`,
          `Şimdi Baloncuk'un sesine ihtiyacımız var. Seslendirme için kütüphaneden hazır bir ses seçmiştik; ama Baloncuk'un sesi ona özel olmalı. ElevenLabs'in ses tasarımı özelliğiyle sesi tarif ederek üreteceğiz.`,
        ]],
        ['goster', 'baloncuk-ses'],
        ['yap', { ekran: 'ElevenLabs', adimlar: [
          `Sol menüden **Voices → Voice Design** (Ses tasarımı) ekranını aç. [KONTROL ET]`,
          `Ses tarifini kutuya yapıştır; önizleme metni olarak Baloncuk'un repliğini yaz; **Generate**.`,
          `Gelen üç sesi dinlet; birini seç, adını **Baloncuk** koyup kaydet.`,
          `**Text to Speech**'te ses olarak **Baloncuk**'u seç; repliği yapıştır, üret; **baloncuk-ses.mp3** olarak indir.`,
        ], istek: BALONCUK_SES }],
        ['dal', [
          { kosul: 'Ses karaktere uyuyorsa:', soyle: `İşte Baloncuk'un sesi: ince, neşeli ve sevimli. Artık bu ses kayıtlı; Baloncuk'un her videosunda aynı sesi kullanacağız. Tutarlılık sadece görüntüde değil, seste de önemli.` },
          { kosul: 'Ses fazla yetişkin ya da abartılıysa:', soyle: `Bu ses Baloncuk için biraz fazla yetişkin oldu. Tarife "childlike" ekliyorum, yani çocuksu; ve tekrar üretiyorum.` },
        ]],
        ['goster', 'hedra-istek'],
        ['yap', { ekran: 'Hedra (hedra.com)', adimlar: [
          `Hedra'da **Create → Video** ekranını aç; model olarak **Character-3**'ü seç. [KONTROL ET]`,
          `Görsel olarak **baloncuk-portre.png** dosyasını yükle.`,
          `Ses olarak **baloncuk-ses.mp3** dosyasını yükle.`,
          `İsteği metin kutusuna yapıştır; oranı **9:16** seç; harcanacak krediyi göster; **Generate**.`,
          `Video gelince sesi açık oynat; **baloncuk-konusuyor.mp4** olarak indir.`,
        ], istek: HEDRA_ISTEK }],
        ['dal', [
          { kosul: 'Dudak senkronu başarılıysa:', soyle: `Baloncuk konuşuyor! Ağzı kelimelere uyuyor, gözleri parlıyor ve sonunda göz kırpıyor. Bu videoyu tek başına bir Reels olarak paylaşabiliriz; ya da ürün videosunun sonuna ekleyebiliriz.` },
          { kosul: 'Ağız hareketi zayıfsa:', soyle: `Ağız hareketleri biraz zayıf. En sık sebep, ağzın görselde çok küçük olması. Gemini'den ağzı biraz daha belirgin bir portre isteyip yeniden deneyeceğim.` },
        ]],
        ['soyle', [
          `Kling'de de benzer bir özellik var. Kling'de ürettiğin bir videoyu açıp dudak senkronu seçeneğine ses dosyanı yüklersin; karakter hareket ederken konuşur. Örneğin Modül 7'de el sallayan Baloncuk videosuna bu sesi verebilirsin.`,
        ]],
        ['goster', 'iyi-portre'],
        ['soyle', [
          `Konuşan karakterde dört kural.`,
          `Bir: Yüz önden ve ağız açıkça görünsün.`,
          `İki: Görselde tek karakter ve sade bir arka plan olsun.`,
          `Üç: Replik kısa olsun; on saniyenin altında. Uzun konuşmalarda hatalar artar.`,
          `Dört: Gerçek bir kişinin yüzünü ve sesini ancak o kişinin izniyle kullan. Baloncuk bizim maskotumuz; ama bir müşterinin, bir ünlünün fotoğrafını konuşturmak yasal değil.`,
        ]],
        ['sonuc', `Konuşmaya uygun Baloncuk portresi, ElevenLabs'te tasarlanmış Baloncuk sesi ve Hedra'da dudakları senkronlu konuşan Baloncuk videosu (baloncuk-konusuyor.mp4).`],
        ['dikkat', [
          `Hedra'nın ücretsiz kredisi yoğun saatlerde kapanabiliyor; ücretsiz çıktılar filigranlı ve ticari kullanıma kapalı. Çekimden önce aynı görsel ve sesle dene. [KONTROL ET]`,
          `Kling'de dudak senkronu düğmesinin yeri ve Türkçe ses desteği sürüme göre değişiyor. [KONTROL ET]`,
        ]],
      ],
    },
    {
      no: '9.4', baslik: 'Konuşan avatar ve çok dilli uyarlama: HeyGen', sure: 8, araclar: 'HeyGen',
      akis: [
        ['goster', 'b94'],
        ['goster', 'heygen-neler'],
        ['soyle', [
          `Bazen bir maskot değil, bir insanın anlatması gerekir: bir kampanya duyurusu, bir ürün tanıtımı. Kendini kameraya çekmek istemiyorsan HeyGen var. Üç şekilde kullanılır.`,
          `Bir: Hazır avatar. Metni yazarsın; HeyGen'in hazır sunucularından biri onu Türkçe anlatır.`,
          `İki: Dijital ikiz. Kendini kısa bir videoyla kaydedersin; HeyGen senin yüzün ve sesinle konuşan bir avatar yapar. Bunu sadece kendi yüzün ve kendi iznin için yapabilirsin.`,
          `Üç: Videoyu çevir. Türkçe bir videoyu İngilizceye, Almancaya, Arapçaya çevirir; ses aynı kişi gibi kalır, hatta dudaklar yeni dile uyar. Yurt dışına satış yapıyorsan çok işe yarar.`,
        ]],
        ['goster', 'heygen-metin'],
        ['soyle', `Kış kampanyamızı duyuran kısa bir metin yazdım: yirmi yedi kelime, yaklaşık on beş saniye. Hazır bir avatarla videoya çevireceğim.`],
        ['yap', { ekran: 'HeyGen (app.heygen.com)', adimlar: [
          `**Create video** (Video oluştur) → **Avatar video** seç; oranı **9:16 dikey** yap. [KONTROL ET]`,
          `Hazır avatarlar arasından sade, güler yüzlü bir sunucu seç.`,
          `Metni yapıştır; ses olarak **Türkçe** bir ses seç; ön dinlemeyle dinlet.`,
          `"399" yanlış okunursa "üç yüz doksan dokuz" yaz.`,
          `**Submit / Generate** (Oluştur); video gelince oynat, **heygen-duyuru.mp4** olarak indir.`,
        ], istek: HEYGEN_METIN }],
        ['dal', [
          { kosul: 'Video doğal görünüyorsa:', soyle: `Sunucu metnimizi akıcı bir Türkçeyle anlatıyor; mimikleri ve el hareketleri doğal. Kamera, ışık, stüdyo yok; sadece bir metin.` },
          { kosul: 'Telaffuzda sorun varsa:', soyle: `Bir iki kelimede vurgu yanlış. Seslendirmede öğrendiğimiz gibi: Kelimeyi okunduğu gibi yazıp ya da noktalamayı değiştirip yeniden oluşturacağım.` },
        ]],
        ['soyle', [
          `Şimdi çeviriyi deneyelim. Baloncuk'un konuştuğu videoyu İngilizceye çevireceğim; yurt dışındaki müşteriler için.`,
        ]],
        ['yap', { ekran: 'HeyGen', adimlar: [
          `Sol menüden **Translate video** (Videoyu çevir) ekranını aç. [KONTROL ET]`,
          `**baloncuk-konusuyor.mp4** dosyasını yükle; hedef dil **English**; **Translate**.`,
          `Sonuç gelince Türkçe ve İngilizce videoyu arka arkaya oynat.`,
        ] }],
        ['dal', [
          { kosul: 'Çeviri başarılıysa:', soyle: `Baloncuk artık İngilizce konuşuyor ve ses tonu aynı kaldı. Aynı videoyu birkaç dakikada başka bir dile uyarladık.` },
          { kosul: 'Ücretsiz hak yetmezse:', soyle: `Ücretsiz pakette çeviri hakkım bitmiş; bu özellik sınırlı bir deneme olarak veriliyor. Daha önce hazırladığım çeviriyi oynatıyorum.` },
        ]],
        ['goster', 'heygen-kosul'],
        ['soyle', [
          `HeyGen'in ücretsiz paketi denemek için yeterli: ayda üç video, her biri en fazla bir dakika. Ama videolarda filigran var ve dudak uyumlu çeviri sınırlı bir deneme. Filigransız ve düzenli kullanım için ücretli paket gerekiyor.`,
        ]],
        ['goster', 'izin'],
        ['soyle', [
          `Ve bu dersin en önemli cümlesi: Bir başkasının yüzü ve sesi, onun izni olmadan kullanılmaz.`,
          `Bir ünlünün, bir müşterinin, hatta çalışanının yüzünü ya da sesini izinsiz avatar yapamazsın. Bu hem kişilik haklarına hem de kişisel verilerin korunması kanununa aykırı. Ayrıntısını Modül 13'te konuşacağız.`,
        ]],
        ['sonuc', `HeyGen'de hazır avatarla Türkçe kampanya duyurusu (heygen-duyuru.mp4) ve Baloncuk videosunun İngilizce çevirisi.`],
        ['dikkat', `HeyGen ücretsiz pakette ayda 3 video, 1 dakika, filigranlı; çeviri ve dudak uyumlu çeviri sınırlı deneme. Çekim günü kontrol et; hak yoksa yedek videoyu oynat. [KONTROL ET]`],
      ],
    },
    {
      no: '9.5', baslik: 'CapCut Pro ile temel kurgu: klipleri birleştirmek, tempo ve geçiş', sure: 10, araclar: 'CapCut Pro',
      akis: [
        ['goster', 'b95'],
        ['soyle', `Bütün parçalarımız hazır: dört klip, seslendirme, müzik ve logo. Şimdi onları CapCut'ta birleştireceğiz. Önce videonun nasıl kurulacağını görelim.`],
        ['goster', 'kurgu-izler'],
        ['soyle', [
          `Kurgu programlarında video, üst üste dizilen izlerden oluşur. Bizim videomuzda dört iz olacak.`,
          `[>] En temelde video izi: dört sahne, storyboard'daki sürelerle arka arkaya.`,
          `[>] Onun altında seslendirme: Üçüncü saniyede başlıyor; çünkü ilk üç saniye kanca, orada sadece kapı gıcırtısı ve merak var.`,
          `[>] En altta müzik: Baştan sona çalıyor ama seslendirmenin altında, kısık.`,
          `[>] Ve en üstte yazı: İlk üç saniyede kanca yazısı, ortada altyazı, sonda logo.`,
        ]],
        ['goster', 'capcut-ekran'],
        ['soyle', [
          `CapCut masaüstü uygulamasını Modül 2'de kurmuştuk. Ekranın dört bölümü var.`,
          `Bir: Sol üstte medya. Dosyaların, müzikler, metinler ve efektler burada.`,
          `İki: Ortada önizleme. Videonun son hâlini burada izlersin.`,
          `Üç: Sağda ayarlar. Seçtiğin parçanın ses, hız, renk gibi ayarları.`,
          `Dört: Altta zaman çizelgesi. İzler ve parçalar burada.`,
        ]],
        ['yap', { ekran: 'CapCut masaüstü', adimlar: [
          `CapCut'ı aç; **Proje oluştur** (Create project). [KONTROL ET]`,
          `**İçe aktar** (Import) ile masaüstündeki **sahne-1…4.mp4**, **seslendirme.mp3**, **muzik.mp3**, **jingle.mp3** ve **logo.png** dosyalarını seç.`,
          `Dört klibi sırayla zaman çizelgesine sürükle: sahne 1, 2, 3, 4.`,
          `Önizlemenin altındaki **Oran** menüsünden **9:16**'yı seç.`,
        ] }],
        ['goster', 'kisayol'],
        ['soyle', [
          `Kliplerimiz storyboard'daki sürelerden uzun; kısaltacağız. Bunun için birkaç kısayolu bilmen yeterli.`,
          `Boşluk tuşu oynatır ve durdurur. Ctrl B, Mac'te Cmd B, oynatma çizgisinin olduğu yerden klibi böler. Delete seçili parçayı siler. Ctrl Z geri alır. Ctrl artı ve eksi de zaman çizelgesini yakınlaştırıp uzaklaştırır.`,
        ]],
        ['yap', { ekran: 'CapCut', adimlar: [
          `Sahne 1'de oynatma çizgisini **3. saniyeye** getir; **Ctrl + B** ile böl; sağda kalan parçayı seç, **Delete**. Arkadaki klipler kendiliğinden kayar.`,
          `Aynı şekilde sahne 2'yi **5 saniyeye**, sahne 3'ü **5 saniyeye**, sahne 4'ü **3 saniyeye** kısalt; toplam **16 saniye**.`,
          `Bir klibin içinden en iyi kısmı almak için başını da kesebilirsin: kenarından tutup içeri sürükle.`,
        ] }],
        ['goster', 'tempo-kural'],
        ['soyle', [
          `Keserken dört kurala dikkat et.`,
          `Bir: İki üç saniyede bir görüntü değişsin.`,
          `İki: Hareketin üstünde kes. Bir hareket biterken değil, sürerken kesersen geçiş akıcı görünür; göz hareketi takip eder.`,
          `Üç: İlk kare en güçlü kare olsun. Klibin ilk yarım saniyesi boş ya da durağansa kes.`,
          `Dört: Geçiş az olsun. Çoğu yerde düz kesme yeter; her sahneye efektli geçiş koymak amatör görünür.`,
        ]],
        ['yap', { ekran: 'CapCut', adimlar: [
          `Sol üstten **Geçişler** (Transitions) sekmesini aç; **Karışım / Çözülme** (Dissolve) türünde bir geçişi sahne 2 ile 3 arasına sürükle; süreyi **0,3 sn** yap. [KONTROL ET]`,
          `**seslendirme.mp3**'yi video izinin altına, **3. saniyeden** başlayacak şekilde sürükle.`,
          `**muzik.mp3**'yi en alta, başa sürükle; 16. saniyeden sonrasını böl ve sil.`,
        ] }],
        ['soyle', `Sahne 2'den 3'e çözülerek geçiyoruz: Sabundan yükselen köpük, banyoyu dolduran köpüğe karışıyor. Storyboard'da planladığımız eşleşen geçiş bu.`],
        ['goster', 'ses-seviye'],
        ['soyle', [
          `Şimdi ses seviyeleri. Üç sesin hepsi aynı yükseklikte olursa hiçbiri anlaşılmaz.`,
          `Seslendirme en önde; sıfır desibel. Her kelime net duyulmalı.`,
          `Veo'nun ürettiği efekt sesleri biraz arkada; yaklaşık eksi on desibel. Hissedilsin ama öne çıkmasın.`,
          `Müzik en arkada; yaklaşık eksi on sekiz desibel. Seslendirmenin altında kalmalı.`,
        ]],
        ['yap', { ekran: 'CapCut', adimlar: [
          `Müzik parçasını seç; sağdaki **Ses** (Audio) ayarlarında seviyeyi **−18 dB** yap; **Ses açılışı** (Fade in) 0,5 sn, **Ses kapanışı** (Fade out) 1 sn. [KONTROL ET]`,
          `Video kliplerini tek tek seç; ses seviyesini **−10 dB** yap.`,
          `Oynatma çizgisini başa al; **Boşluk** ile baştan sona oynat.`,
          `Projenin bir kopyasını al: ana ekranda projenin üç noktası → **Kopyala**. [KONTROL ET]`,
        ] }],
        ['dal', [
          { kosul: 'Video akıcıysa:', soyle: `İşte videomuz ilk kez bir bütün. Kanca, sabuna sarılma, spa'ya dönüşen banyo ve ürün. Seslendirme net, müzik arkada yumuşacık. Şimdi altyazı ve son dokunuşlar kaldı.` },
          { kosul: 'Seslendirme sahnelere oturmuyorsa:', soyle: `Seslendirmenin ikinci cümlesi sahne 3'ten biraz önce başlıyor. Seslendirmeyi cümle aralarından bölüp her cümleyi kendi sahnesinin başına kaydırıyorum. Kurguda ses de görüntü gibi kesilip taşınabilir.` },
        ]],
        ['sonuc', `CapCut'ta 16 saniyelik, 9:16 kurgu: storyboard sürelerinde dört sahne, eşleşen geçiş, seslendirme ve kısık fon müziği.`],
        ['dikkat', `CapCut'ın Türkçe menü adları sürüme göre değişebilir (Geçişler, Ses, Oran). Çekimden önce aynı adımları bir kez uygula. [KONTROL ET]`],
      ],
    },
    {
      no: '9.6', baslik: 'CapCut Pro ile efekt, altyazı ve dışa aktarma', sure: 8, araclar: 'CapCut Pro',
      akis: [
        ['goster', 'b96'],
        ['goster', 'altyazi-akis'],
        ['soyle', [
          `Pek çok kişi videoları sesi kapalı izliyor. Altyazı olmazsa seslendirmemiz boşa gider. CapCut altyazıyı kendisi çıkarıyor; dört adımda.`,
          `Bir: Oluştur. Otomatik altyazıyı seç, dili Türkçe yap.`,
          `İki: Düzelt. Yapay zekâ özellikle marka ve ürün adlarında hata yapabilir; tek tek kontrol et.`,
          `Üç: Stil ver. Kalın, büyük ve zeminden ayrışan bir yazı.`,
          `Dört: Yerleştir. Güvenli alanın içine.`,
        ]],
        ['yap', { ekran: 'CapCut', adimlar: [
          `Sol üstten **Metin → Otomatik altyazılar** (Auto captions) seç; dil **Türkçe**; **Oluştur**. [KONTROL ET]`,
          `Altyazıları oynatarak kontrol et; yanlış kelimeyi çift tıklayıp düzelt (özellikle **Köpük Atölyesi**).`,
          `Bir altyazıyı seç; sağda yazı tipini kalın yap, rengi beyaz, **Kontur** siyah; boyutu büyüt. "Tümüne uygula" seçeneği açık olsun. [KONTROL ET]`,
        ] }],
        ['goster', 'guvenli'],
        ['soyle', [
          `Altyazıyı nereye koyacağız? Modül 6'da hikâyelerde gördüğümüz güvenli alan, Reels için de geçerli.`,
          `[>] Üstteki yaklaşık iki yüz elli piksel profil adına ve süre çubuğuna ayrılmış.`,
          `[>] Alttaki bant Reels'te daha da kalabalık: açıklama, beğen, yorum, gönder düğmeleri ve müzik bilgisi.`,
          `[>] Kanca yazısı ve altyazı ortadaki güvenli alanda olmalı. Altyazıyı en alta koyarsan açıklamanın altında kalır.`,
        ]],
        ['yap', { ekran: 'CapCut', adimlar: [
          `Altyazıları önizlemede tutup güvenli alanın alt kısmına, ekranın yaklaşık üçte ikisine taşı.`,
          `**Metin → Metin ekle** ile ilk 3 saniyeye **Bu banyoya ne oldu?** yaz; büyük ve kalın; ekranın üst-orta kısmına, güvenli alana yerleştir; **Animasyon → Giriş**'ten bir yazı animasyonu seç.`,
          `**logo.png**'yi 13. saniyeden sona kadar üst ize ekle; ürünün üstüne gelmeyecek şekilde küçült.`,
        ] }],
        ['goster', 'efekt'],
        ['soyle', [
          `Efektte az ama yerinde. Üç dokunuş yeterli.`,
          `Bir: Kanca yazısı; az önce ekledik.`,
          `İki: Ritim işaretleri. CapCut müziğin vuruşlarını işaretleyebiliyor; kesimleri bu işaretlere yaklaştırırsan video müzikle birlikte nefes alır.`,
          `Üç: Son sahnede ürüne yavaş bir yakınlaşma. İzleyicinin gözünü ürüne götürür.`,
        ]],
        ['yap', { ekran: 'CapCut', adimlar: [
          `Müzik parçasını seç; zaman çizelgesinin üstündeki **Ritim** (Beat) düğmesiyle **otomatik ritim işaretlerini** oluştur. [KONTROL ET]`,
          `Sahne geçişlerini en yakın işarete kaydır (en fazla yarım saniye).`,
          `Sahne 4'ü seç; sağda **Animasyon** ya da **Ana kare** ile 1,0'dan 1,15'e yavaş yakınlaşma ekle.`,
          `Baştan sona oynat.`,
        ] }],
        ['goster', 'disa-aktar'],
        ['soyle', [
          `Video hazır. Dışa aktarma ayarlarına bakalım.`,
          `Çözünürlük 1080p; Instagram ve TikTok için yeterli. Kare hızı otuz; kliplerimizle aynı. Biçim MP4; her yerde açılır.`,
          `Oran önce dokuz on altı. Sonra aynı projede oranı bire bir ve on altı dokuz yapıp tekrar dışa aktarırsan, aynı videodan gönderi ve YouTube için iki sürüm daha çıkar.`,
          `Bir de kapak. Profil ızgarasında videonun kapağı görünür; en güçlü kareyi seç.`,
          `Ücretsiz CapCut 1080p'ye kadar dışa aktarıyor; 4K ve bazı efektler Pro pakette.`,
        ]],
        ['yap', { ekran: 'CapCut', adimlar: [
          `Önizlemenin üstündeki **Kapak** alanından sahne 4'ten bir kare seç. [KONTROL ET]`,
          `Sağ üstte **Dışa aktar** (Export); ad **kopuk-reels-9x16**, çözünürlük **1080p**, kare hızı **30**, biçim **MP4**; **Dışa aktar**.`,
          `İstersen oranı **1:1** yap, yazı ve altyazıları kare içinde yeniden konumla, **kopuk-reels-1x1** olarak tekrar dışa aktar.`,
          `Dışa aktarılan videoyu telefonda açıp izle.`,
        ] }],
        ['dal', [
          { kosul: 'Video telefonda iyi görünüyorsa:', soyle: `Telefonda izledim: kanca yazısı ilk saniyede, altyazılar okunaklı ve düğmelerin altında kalmıyor, ses net. Paylaşmaya hazır.` },
          { kosul: 'Yazı ya da altyazı düğmelerin altında kalıyorsa:', soyle: `Telefonda altyazının bir kısmı açıklamanın altında kalıyor. CapCut'ta biraz yukarı taşıyıp yeniden dışa aktaracağım. Her zaman telefonda kontrol et; bilgisayar ekranı yanıltır.` },
        ]],
        ['sonuc', `Altyazılı, kanca yazılı, logolu, müziğin ritmine oturtulmuş ve dışa aktarılmış 16 saniyelik Reels videosu (kopuk-reels-9x16.mp4); isteğe bağlı 1:1 sürümü.`],
        ['dikkat', `CapCut'ın ücretsiz sürümünde otomatik altyazı sınırlanmış olabilir; Türkçe otomatik altyazının ve ritim işaretlerinin hangi pakette olduğu çekim günü kontrol edilmeli. [KONTROL ET]`],
      ],
    },
    {
      no: '9.7', baslik: 'Topaz ile video kalitesini yükseltmek: 1080p, 2K, 4K', sure: 7, araclar: 'Topaz Astra, CapCut',
      akis: [
        ['goster', 'b97'],
        ['soyle', `Üçüncü sahnemizi Google Flow'un ücretsiz modeliyle ürettik; o model 720p veriyor. Telefonda fark etmeyebilirsin, ama ürün ayrıntılarında bir yumuşaklık var. Bu derste kaliteyi yükselteceğiz.`],
        ['goster', 'cozunurluk'],
        ['soyle', [
          `Önce çözünürlük nedir, görelim. Kutular, piksel sayısıyla doğru orantılı.`,
          `[>] 720p: yaklaşık bir milyon piksel. Veo 3.1 Lite'ın ücretsiz çıktısı.`,
          `[>] 1080p: iki milyon piksel. Reels, TikTok ve Shorts için yeterli; Instagram zaten videoyu bu ölçüye göre gösteriyor.`,
          `[>] 2K: üç buçuk milyondan fazla piksel. Reklamlarda ve ürünün yakından görüldüğü videolarda ayrıntı keskinleşir.`,
          `[>] 4K: sekiz milyondan fazla piksel. YouTube ve büyük ekranlar için.`,
        ]],
        ['goster', 'ne-zaman'],
        ['soyle', [
          `Her videoyu yükseltmek gerekmez.`,
          `Soldaki durumlarda yükselt: 720p bir klip, bulanık ürün ayrıntısı, bir reklam ya da YouTube videosu.`,
          `Sağdakilerde gerek yok: Video zaten 1080p ve netse, sadece Reels'te paylaşılacaksa ya da klibin hareketi bozuksa. Topaz netleştirir ama bozulan bir hareketi ya da şekli değişen bir ürünü düzeltmez; o klibi yeniden üretmek gerekir.`,
        ]],
        ['goster', 'topaz-akis'],
        ['soyle', [
          `Topaz Astra, Topaz'ın tarayıcıdan çalışan video yükseltme aracı. Dört adımda çalışıyor.`,
          `Bir: Klibi yükle.`,
          `İki: Modu seç. Aslına sadık mod görüntüyü olduğu gibi netleştirir. Yaratıcı mod ayrıntı ekler; güzel olabilir ama ürünün dokusunu değiştirebilir. Ürün videolarında aslına sadık modu seçiyoruz.`,
          `Üç: Çözünürlüğü seç.`,
          `Dört: Önceki ve sonraki hâli karşılaştır, indir.`,
        ]],
        ['yap', { ekran: 'Topaz Astra (tarayıcı)', adimlar: [
          `Topaz Astra'yı aç; giriş yap. [KONTROL ET]`,
          `**sahne-3.mp4** dosyasını yükle.`,
          `Mod olarak **Precise** (aslına sadık) seç. [KONTROL ET]`,
          `Çözünürlük **1080p**; kare hızı **aynı kalsın**; harcanacak krediyi göster. 4K seçince kredinin nasıl arttığını da göster, sonra 1080p'ye dön.`,
          `**Render / Export**; bitince önce-sonra görünümünde ürünün yakınına bak; **sahne-3-1080p.mp4** olarak indir.`,
        ] }],
        ['dal', [
          { kosul: 'Fark belirginse:', soyle: `Önce ve sonraya bak: Mumların alevi, köpüklerin kenarları ve Baloncuk'un yansımaları artık çok daha net. Telefonda bile fark ediliyor.` },
          { kosul: 'Fark azsa:', soyle: `Fark az; çünkü bu klip zaten oldukça netmiş. Bu da önemli bir ders: Her klibi yükseltmek gerekmiyor; krediyi gerçekten bulanık kliplere sakla.` },
        ]],
        ['yap', { ekran: 'CapCut', adimlar: [
          `Projede sahne 3'e sağ tıkla → **Klibi değiştir** (Replace clip) → **sahne-3-1080p.mp4**. Kesim ve süre aynı kalır. [KONTROL ET]`,
          `Videoyu yeniden dışa aktar.`,
        ] }],
        ['soyle', `Klibi değiştirdik; kesimler, geçiş, altyazı ve ses olduğu gibi kaldı. Bu yüzden en doğru sıra şu: Önce gereken klipleri yükselt, sonra kurgula. Unuttuysan da az önceki gibi klibi değiştirirsin.`],
        ['goster', 'topaz-kosul'],
        ['soyle', [
          `Maliyete bakalım. Topaz Astra'nın standart paketi ayda yaklaşık on dokuz dolar; dört yüz kredi veriyor, bu da yaklaşık on dakikalık HD video demek. 4K'ya yükseltmek daha çok kredi harcar.`,
          `Krediler ay sonunda silinir, sonraki aya geçmez.`,
          `Bu yüzden bütün videoyu değil, sadece gereken klibi yükselt. Ve ürün videolarında aslına sadık modu seç.`,
        ]],
        ['sonuc', `Topaz Astra ile 720p'den 1080p'ye yükseltilmiş sahne 3 (sahne-3-1080p.mp4); CapCut'ta klibi değiştirilmiş ve yeniden dışa aktarılmış video.`],
        ['dikkat', `Topaz Astra'nın mod adları (Precise, Creative), fiyatı ve kredi tüketimi çekim günü resmi sayfadan kontrol edilmeli. [KONTROL ET]`],
      ],
    },
    {
      no: '9.8', baslik: 'Uygulama: etkileşim almaya uygun 15–20 saniyelik ürün videosu', sure: 10, araclar: 'Bütün modül',
      akis: [
        ['goster', 'b98'],
        ['soyle', `Modül 8 ve 9 boyunca bir videoyu fikirden bitmiş hâline kadar götürdük. Şimdi bitmiş videomuzu birlikte izleyelim.`],
        ['yap', { ekran: 'Masaüstü', adimlar: [
          `**kopuk-reels-9x16.mp4** dosyasını tam ekran ve sesi açık oynat; iki kez arka arkaya oynat ki döngü görülsün.`,
        ] }],
        ['soyle', [
          `İlk saniyede Baloncuk kapı aralığından bakıyor ve ekranda "Bu banyoya ne oldu?" yazıyor. Merak ediyorsun. Sonra sabuna sarılıyor, köpük banyoya taşıyor, banyo spa'ya dönüşüyor. Sıcak bir ses hikâyeyi anlatıyor, arkada yumuşak bir müzik var. Ve sonunda ürünümüz, logomuz ve göz kırpan Baloncuk.`,
          `İkinci kez oynadığında fark ettin mi? Son kareden ilk kareye geçiş neredeyse görünmüyor. İşte döngü.`,
        ]],
        ['goster', 'uretim-hatti'],
        ['soyle', [
          `Bütün süreci dört adımda toparlayalım.`,
          `Bir: Planla. Senaryo ve storyboard.`,
          `İki: Üret. Klipler, seslendirme, müzik.`,
          `Üç: Yükselt. Sadece gereken klipleri.`,
          `Dört: Kurgula. Altyazı, yazı ve dışa aktarma.`,
          `Yükseltme kurgudan önce geliyor; klibi değiştirmek kolay, ama altyazılı bir videoyu yükseltirsen yazılar bozulabilir.`,
        ]],
        ['goster', 'kontrol'],
        ['soyle', [
          `Paylaşmadan önce altı soru sor.`,
          `Bir: Kanca ilk saniyede mi?`,
          `İki: Altyazı doğru ve güvenli alanda mı?`,
          `Üç: Seslendirme müziğin üstünde net duyuluyor mu?`,
          `Dört: Ürün baştan sona aynı mı? Şekli, rengi, etiketi.`,
          `Beş: Filigran var mı; kullandığın araçların ticari kullanım hakkı tamam mı?`,
          `Altı: Son kare ilk kareye bağlanıyor mu?`,
          `Bir de yapay zekâ ile üretilmiş içerik etiketi var; Instagram'da paylaşırken bunu nasıl işaretleyeceğimizi Modül 13'te göreceğiz.`,
        ]],
        ['goster', 'iki-izleme'],
        ['soyle', [
          `Listeyi bitirdikten sonra videonu iki kez daha izle; ama farklı bir şekilde.`,
          `[>] Önce sesi kapat ve izle. Instagram'da videoların çoğu sessiz izleniyor. Görüntü ve altyazı tek başına hikâyeyi anlatıyor mu? Ürün net görünüyor mu?`,
          `[>] Sonra gözlerini kapat ve sadece dinle. Seslendirme net mi? Müzik konuşmayı örtüyor mu? Bir yerde ses birden kesiliyor mu?`,
          `İlk izleme görüntüdeki eksikleri, ikincisi sesteki sorunları ortaya çıkarır.`,
        ]],
        ['goster', 'izleyici-testi'],
        ['soyle', [
          `[>] Son test en değerlisi: Videoyu hikâyeyi bilmeyen iki üç kişiye bir kez izlet. Ama "Beğendin mi?" diye sorma; herkes nezaketen "evet" der. Bunun yerine üç soru sor.`,
          `[>] Bir: "Bu video ne satıyor?" Cevap sabun değilse, ürünümüz yeterince görünmüyor demektir.`,
          `[>] İki: "Markanın adı neydi?" Hatırlanmıyorsa, logo ve marka adı sonda biraz daha uzun kalmalı.`,
          `[>] Üç: "İlk saniyede ne gördün?" Kancayı fark etmediyse, ilk saniyeyi güçlendir.`,
          `[>] Ve cevaplardan sadece bir somut düzeltme seç. Her şeyi değiştirmeye çalışma; tek bir düzeltme yap ve yayınla.`,
        ]],
        ['dal', [
          { kosul: 'İzleyici her şeyi anladıysa:', soyle: `Arkadaşıma sordum: "Lavanta sabunu satıyor, markanın adı Köpük Atölyesi, ilk saniyede kapıdan bakan bir köpük gördüm." Üç cevap da doğru. Videomuz yayına hazır.` },
          { kosul: 'Marka adı hatırlanmadıysa:', soyle: `Arkadaşım ürünü hatırladı ama markanın adını hatırlamadı. Tek düzeltmem şu: Son sahnede logoyu bir saniye daha uzun tutuyorum.` },
        ]],
        ['goster', 'uygulama'],
        ['soyle', [
          `Şimdi sıra sende. Modül 8'de kendi ürünün için ürettiğin dört klibi bitmiş bir videoya dönüştür.`,
          `Seslendirme ve müzik ekle. CapCut'ta on beş, yirmi saniyelik bir video kurgula: kanca, altyazı ve döngü sonu olsun. Sonra Reels olarak paylaş. Paylaşımlarının sonuçlarını Modül 11'de birlikte ölçeceğiz.`,
        ]],
        ['goster', 'ozet'],
        ['soyle', [
          `Özetleyelim. ElevenLabs ile Türkçe seslendirme yaptık; duygu etiketlerini ve sayıları yazıyla yazmayı öğrendik. Suno ile sözsüz fon müziği ve markamıza özel bir şarkı ürettik.`,
          `Hedra ile Baloncuk'u konuşturduk; HeyGen ile avatar videosu yapıp videoyu İngilizceye çevirdik ve izinsiz yüz ve ses kullanılmayacağını konuştuk.`,
          `CapCut Pro'da videoyu kurguladık, ses seviyelerini ayarladık, altyazı ekleyip dışa aktardık. Topaz ile de sadece gereken klibi, kurgudan önce yükselttik.`,
          `Bir sonraki modülde öğrendiğimiz her şeyi doğrudan satışa çevireceğiz: e-ticaret için ürün açıklamaları, pazaryeri görselleri ve kampanya içerikleri.`,
        ]],
        ['sonuc', `Seslendirmeli, müzikli, altyazılı, döngü sonlu ve gereken klibi yükseltilmiş 16 saniyelik ürün videosu; yayın öncesi kontrol listesi, iki izleme testi ve izleyici testinden çıkan bir düzeltme.`],
      ],
    },
  ],
  kaynaklar: [
    `ElevenLabs ücretsiz paket ve ticari kullanım: [[ElevenLabs yardım: içeriği yayınlayabilir miyim?|https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform]], [[ElevenLabs fiyatlar|https://elevenlabs.io/pricing]], [[dupple.com özeti|https://dupple.com/learn/is-elevenlabs-free]].`,
    `Suno ücretsiz paket hakları ve fiyatlar: [[Suno yardım: ücretsiz pakette haklarım|https://help.suno.com/en/articles/9601601]], [[Suno fiyatlar|https://www.suno.com/pricing]], [[thedroidguy.com: günlük kredi|https://thedroidguy.com/suno-free-credits-1290328]].`,
    `Hedra Character-3 (maskot ve çizimlerde dudak senkronu): [[Hedra Character-3|https://www.hedra.com/video-models/hedra-character-3]], [[Tom's Guide incelemesi|https://www.tomsguide.com/ai/ai-image-video/hedra-lets-you-give-ai-characters-a-voice-this-new-model-is-a-huge-step-up]].`,
    `HeyGen ücretsiz paket ve çeviri: [[HeyGen fiyatlar|https://www.heygen.com/pricing]], [[HeyGen yardım: paketler|https://help.heygen.com/en/articles/9204682]].`,
    `CapCut ücretsiz ve Pro farkları: [[CapCut Standard ve Pro karşılaştırması|https://capcut.com/resource/capcut-standard-vs-pro]], [[bigvu.tv: 2026 değişiklikleri|https://bigvu.tv/blog/capcut-free-vs-pro-what-2026s-restructure-actually-gives-you/]]. Türkiye fiyatı uygulama içinden kontrol edilmeli. [KONTROL ET]`,
    `Topaz Astra (yapay zekâ videosunu 4K'ya yükseltme), paketler ve krediler: [[Topaz Labs fiyatlar|https://www.topazlabs.com/pricing]]. [KONTROL ET]`,
  ],
};
