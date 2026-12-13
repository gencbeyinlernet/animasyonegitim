// Tek Kişilik Stüdyo — kılavuz ve sunum sayfası üretici
// Kullanım: node site-kaynak/uret.js   (çıktı: docs/)
'use strict';
const fs = require('fs');
const path = require('path');

const KOK = path.join(__dirname, '..', 'docs');
const IK = require('./ikonlar.json');
const EGITIM = 'Tek Kişilik Stüdyo';
const EGITIM_TAM = 'Tek Kişilik Stüdyo: Yapay Zekâ ile Tasarım, Animasyon, Video Üretimi ve Sosyal Medya İçerik Tasarımı';

// Plandaki bölümler (egitim-plani.md ile aynı)
const PLAN = [
  ['m00', 'Giriş', 'Eğitime Başlarken', 10, 2],
  ['m01', 'Modül 1', 'Yapay Zekâyı Anlamak', 47, 6],
  ['m02', 'Modül 2', 'Araç Haritası ve Hesaplar', 36, 5],
  ['m03', 'Modül 3', 'Prompt Mühendisliği: Yapay Zekâyla Konuşmayı Öğrenmek', 50, 6],
  ['m04', 'Modül 4', 'Marka Kimliği: Logo, Renk ve Maskot', 50, 6],
  ['m05', 'Modül 5', 'Yapay Zekâ ile Görsel Üretimi ve Düzenleme', 72, 8],
  ['m06', 'Modül 6', 'Sosyal Medya Tasarımı', 55, 7],
  ['m07', 'Modül 7', 'Animasyon: Görselleri Hareketlendirmek', 49, 6],
  ['m08', 'Modül 8', 'Video Öncesi Planlama ve Yapay Zekâ ile Video Üretimi', 72, 9],
  ['m09', 'Modül 9', 'Ses, Kurgu ve Kalite: Videoyu Bitirmek', 66, 8],
  ['m10', 'Modül 10', 'E-Ticaret İçin İçerik', 57, 7],
  ['m11', 'Modül 11', 'Otomasyon: Yapay Zekâ Senin Yerine Çalışsın', 55, 7],
  ['m12', 'Modül 12', 'Web Sitesi Kurmak ve Yayınlamak', 42, 6],
  ['m13', 'Modül 13', 'Güvenlik, KVKK, Telif ve Etik', 35, 5],
];

// ---------- yardımcılar ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
let kontrolSayac = 0;
function md(s) {
  if (s === undefined || s === null) return '';
  let t = esc(s);
  t = t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  t = t.replace(/__(.+?)__/g, '<em>$1</em>');
  t = t.replace(/`(.+?)`/g, '<code>$1</code>');
  t = t.replace(/\[KONTROL ET\]/g, () => { kontrolSayac++; return '<span class="kontrol" title="Çekimden önce güncel ekranda kontrol et">KONTROL ET</span>'; });
  t = t.replace(/\[\[(.+?)\|(.+?)\]\]/g, '<a href="$2" target="_blank" rel="noopener">$1</a>');
  t = t.replace(/\n/g, '<br>');
  return t;
}
const duz = (s) => String(s || '').replace(/\*\*|__|`|\[KONTROL ET\]/g, '').replace(/\[\[(.+?)\|.+?\]\]/g, '$1');
function ikon(ad, cls) {
  if (!IK[ad]) throw new Error('Ikon yok: ' + ad);
  return `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IK[ad]}</svg>`;
}
const ikonKutu = (ad, renk) => ad ? (renk && renk[0] === '#'
  ? `<span class="ikon-kutu" style="background:${renk};color:#fff">${ikon(ad)}</span>`
  : `<span class="ikon-kutu${renk ? ' ' + renk : ''}">${ikon(ad)}</span>`) : '';
const liste = (a) => (Array.isArray(a) ? a : [a]);
const ust = (s) => s.ust ? `<div class="s-ust">${md(s.ust)}</div>` : '';
const bas = (s) => s.baslik ? `<h2>${md(s.baslik)}</h2>` : '';
// Adım adım gösterim: en fazla ESIK öğeye kadar her öğe ayrı adımda gelir; fazlası sırayla kendiliğinden gelir
const ESIK = 6;
const adimA = (s, i, n) => (s.adim === false || n > ESIK ? ` style="--i:${i}"` : ` data-adim="${i + 1}" style="--i:${i}"`);
const not = (s) => s.not ? `<div class="s-not">${ikon(s.notIkon || 'lightbulb')}<span>${md(s.not)}</span></div>` : '';

// ---------- hareketli sahneler (canli) ----------
const telefon = (ic, cls = '', ek = '') => `<div class="telefon ${cls}"${ek}><div class="tel-ekran">${ic}</div><i class="tel-centik"></i></div>`;
const gonderi = (cls, resim) => `<div class="g-post ${cls}"><div class="g-bas"><i></i><b></b></div>${resim}<div class="g-alt">${ikon('heart')}${ikon('message-circle')}${ikon('send')}<span></span>${ikon('bookmark')}</div></div>`;
const urunGorseli = (yazi, cls = '') => `<div class="urun-gorsel ${cls}"><span class="ug-yazi">${md(yazi)}</span><i class="ug-sabun"><b>LAVANTA</b></i><i class="ug-dal"></i></div>`;
const SAHNE = {
  // Hızla kayan akış; 1. adımda güçlü gönderide durur
  akis: (s) => {
    const soluk = [0, 1, 2, 0, 1, 2, 0, 1, 2].map((r) => gonderi('soluk r' + r, '<div class="g-resim"><i></i><i></i></div>')).join('');
    const guclu = gonderi('guclu', `<div class="g-resim">${urunGorseli(s.guclu || 'Banyon küçük bir spa\'ya dönüşsün')}</div>`);
    return `<div class="canli-sol"><div class="canli-buyuk">${md(s.metin)}</div>${s.alt ? `<div class="canli-alt" data-adim="1">${md(s.alt)}</div>` : ''}</div>
${telefon(`<i class="durdu" data-adim="1"></i><div class="akis-serit">${soluk}${guclu}${gonderi('soluk r1', '<div class="g-resim"><i></i><i></i></div>')}</div><div class="parmak">${ikon('hand')}</div><span class="durdu-rozet" data-adim="1">Durdu!</span>`, 'akis-tel')}`;
  },
  // Aynı genişlik (1080), farklı yükseklik: oranlar ölçekli çizilir
  oranlar: (s) => {
    const H = 400, enBuyuk = Math.max(...s.ogeler.map((o) => o.h / o.w)), W = Math.round(H / enBuyuk);
    return `<div class="oranlar">${s.ogeler.map((o, i) => `<div class="oran${o.vurgu ? ' vurgu' : ''}" data-adim="${i + 1}" style="--i:${i}">
<div class="oran-kutu" style="width:${W}px;height:${Math.round(W * o.h / o.w)}px"><span>${esc(o.oran)}</span></div><b>${esc(o.w)} × ${esc(o.h)}</b><small>${md(o.ad)}</small></div>`).join('')}</div>`;
  },
  // Profil ızgarası 3:4; 4:5 ve 1:1 gönderiler kenarlardan kırpılır
  izgara: (s) => {
    const kare = (i) => `<i class="iz-kare r${i % 3}${i === 0 ? ' ilk' : ''}">${i === 0 ? urunGorseli('Spa günü', 'mini') : ''}</i>`;
    const ornek = (o, k) => {
      const kirp = Math.max(0, +(50 * (1 - (o.h * 3) / (o.w * 4))).toFixed(1)); // 3:4 kutuyu yükseklikle doldurunca her yandan kırpılan yüzde
      return `<div class="iz-ornek" data-adim="${k}"><div class="iz-gorsel" style="aspect-ratio:${o.w}/${o.h};--kirp:${kirp}%">${urunGorseli(o.yazi || 'Spa günü')}<i class="kirp sol"></i><i class="kirp sag"></i></div><b>${esc(o.oran)}</b><small>${md(o.ad)}</small></div>`;
    };
    return `<div class="iz-sahne">${telefon(`<div class="iz-profil"><i class="iz-avatar"></i><div><b>kopukatolyesi</b><span></span><span></span></div></div><div class="iz-izgara">${Array.from({ length: 9 }, (_, i) => kare(i)).join('')}</div>`, 'iz-tel', ' data-adim="1"')}
<div class="iz-ornekler">${s.ogeler.map((o, i) => ornek(o, i + 2)).join('')}</div></div>`;
  },
  // Hikâye/Reels güvenli alanı: üst ve alt bantlar, ortada yazı
  guvenli: (s) => {
    const [ustB, altB, orta] = s.etiketler;
    const hikaye = `<div class="hk-zemin">${urunGorseli(s.yazi || '%20 indirim', 'buyuk')}</div>
<div class="hk-ust"><div class="hk-cubuk"><i></i><i></i><i></i></div><div class="hk-profil"><i></i><b>kopukatolyesi</b><span>2 sa</span></div></div>
<div class="hk-alt"><span>Mesaj gönder</span>${ikon('heart')}${ikon('send')}</div>
<i class="bant ust" data-adim="1"><em>≈250 px</em></i><i class="bant alt" data-adim="2"><em>≈250 px</em></i><i class="guvenli-alan" data-adim="3"></i>`;
    const etiket = (e, k, cls) => `<div class="gv-etiket ${cls}" data-adim="${k}">${ikonKutu(e.ikon, cls === 'orta' ? 'yesil' : '')}<div><b>${md(e.baslik)}</b><span>${md(e.metin)}</span></div></div>`;
    return `${telefon(hikaye, 'hk-tel')}<div class="gv-etiketler">${etiket(ustB, 1, 'ust')}${etiket(orta, 3, 'orta')}${etiket(altB, 2, 'alt')}</div>`;
  },
  // Tarih çizelgesi: yıllar soldan sağa adım adım gelir
  tarih: (s) => `<div class="tarih"><i class="tarih-cizgi"></i>${s.ogeler.map((o, i) => `<div class="tarih-oge${o.vurgu ? ' vurgu' : ''}" data-adim="${i + 1}" style="--i:${i}"><b>${esc(o.yil)}</b><i class="tarih-nokta"></i><h3>${md(o.baslik)}</h3><span>${md(o.metin)}</span></div>`).join('')}</div>`,
  // Kompozisyon: üçte bir ızgarası, ürünün yeri, yazı için boş alan, arayüz payı
  kompozisyon: (s) => {
    const kat = `<div class="kmp-kare"><div class="kmp-zemin"></div>
<i class="kmp-izgara" data-adim="1"><i></i><i></i><i></i><i></i><b></b><b></b><b></b><b></b></i>
<i class="kmp-tetik" data-adim="2"></i><i class="kmp-urun"><i class="ug-sabun"><b>LAVANTA</b></i><i class="ug-dal"></i></i>
<div class="kmp-yazi" data-adim="3"><b>${md(s.yazi || 'Banyona spa gelsin')}</b></div>
<i class="kmp-bos" data-adim="4"></i></div>`;
    return `<div class="kmp">${kat}<ol class="kmp-liste">${s.maddeler.map((m, i) => `<li data-adim="${i + 1}">${ikonKutu(m.ikon)}<div><b>${md(m.baslik)}</b><span>${md(m.metin)}</span></div></li>`).join('')}</ol></div>`;
  },
  // Plan türleri: aynı sahne, kamera giderek yaklaşır (geniş, orta, yakın, detay)
  planlar: (s) => `<div class="planlar">${s.ogeler.map((o, i) => `<div class="plan" data-adim="${i + 1}"><div class="plan-kare"><div class="plan-sahne" style="--k:${o.olcek};--x:${o.x || '50%'};--y:${o.y || '50%'}"><i class="ps-pencere"></i><i class="ps-tezgah"></i><i class="ps-balon"><i></i><i></i></i><i class="ug-sabun"><b>LAVANTA</b></i><i class="ug-dal"></i></div></div><b>${md(o.ad)}</b><small>${md(o.metin)}</small></div>`).join('')}</div>`,
  // Pazaryeri ana görseli: zemin beyazlar, yazı ve filigran kalkar, ürün kareyi doldurur
  pazaryeri: (s) => {
    const etiket = (e, k) => `<div class="pz-etiket" data-adim="${k}">${ikonKutu(e.ikon)}<div><b>${md(e.baslik)}</b><span>${md(e.metin)}</span></div></div>`;
    return `<div class="pazaryeri"><div class="pz-kare"><i class="pz-t1" data-adim="1"></i><i class="pz-t2" data-adim="2"></i><i class="pz-t3" data-adim="3"></i><i class="pz-zemin"></i><span class="pz-yazi">${md(s.yazi || '%20 İNDİRİM')}</span><span class="pz-filigran">kopukatolyesi</span><div class="pz-urun"><i class="ug-sabun"><b>LAVANTA</b></i></div><i class="pz-cerceve"></i></div><div class="pz-etiketler">${s.etiketler.map((e, i) => etiket(e, i + 1)).join('')}</div></div>`;
  },
  // Bağlayıcılar: ortadaki yapay zekâya uygulamalar tek tek bağlanır (çizgi uzar, kutu belirir)
  baglanti: (s) => {
    const W = 1380, H = 540, cx = W / 2, cy = H / 2, rx = 470, ry = 205, n = s.ogeler.length;
    const ogeler = s.ogeler.map((o, i) => {
      const a = (-90 + (i * 360) / n) * Math.PI / 180, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
      const boy = Math.hypot(x - cx, y - cy), aci = Math.atan2(y - cy, x - cx) * 180 / Math.PI;
      return `<i class="bg-cizgi" data-adim="${i + 1}" style="left:${cx}px;top:${cy}px;width:${boy.toFixed(0)}px;--a:${aci.toFixed(1)}deg"></i><div class="bg-oge" data-adim="${i + 1}" style="left:${x.toFixed(0)}px;top:${y.toFixed(0)}px">${ikonKutu(o.ikon)}<div><b>${md(o.ad)}</b><span>${md(o.metin)}</span></div></div>`;
    }).join('');
    return `<div class="baglanti" style="width:${W}px;height:${H}px">${ogeler}<div class="bg-merkez" style="left:${cx}px;top:${cy}px">${ikon(s.ikon || 'sparkles')}<b>${md(s.merkez || 'Yapay zekâ')}</b><span>${md(s.alt || 'MCP')}</span></div></div>`;
  },
  // Site nasıl açılır: adres yazılır, DNS adresi bulur, sunucu sayfayı gönderir, sayfa kilitle açılır
  siteyolu: (s) => {
    const n = s.dugumler.length;
    const dugum = (d, i) => `<div class="sy-dugum" data-adim="${i + 2}">${ikonKutu(d.ikon)}<div><b>${md(d.ad)}</b><span>${md(d.metin)}</span></div></div>`;
    return `<div class="site-yolu"><div class="sy-tarayici"><div class="sy-ust"><i></i><i></i><i></i><div class="sy-adres"><span class="sy-kilit" data-adim="${n + 1}">${ikon('lock')}</span><span class="sy-url" data-adim="1" style="--h:${s.adres.length}">${esc(s.adres)}</span></div></div><div class="sy-govde"><i class="sy-bekle">• • •</i><div class="sy-sayfa" data-adim="${n + 1}"><b>${md(s.marka || 'Köpük Atölyesi')}</b><span>${md(s.slogan || 'El yapımı doğal sabunlar')}</span><i class="ug-sabun"><b>LAVANTA</b></i><em>${md(s.dugme || 'Sipariş ver')}</em></div></div></div><div class="sy-yol">${s.dugumler.map(dugum).join('')}</div></div>`;
  },
  // Maskeleme: metindeki kişisel veriler adım adım etiketle değişir
  maske: (s) => {
    let k = 0;
    const metin = s.parcalar.map((p) => typeof p === 'string' ? md(p)
      : `<span class="mk-veri" data-adim="${++k}"><s>${esc(p.ham)}</s><b>${esc(p.maske)}</b></span>`).join('');
    return `<div class="maske-sahne"><div class="mk-kart"><div class="mk-ust">${ikon(s.ikon || 'message-circle')}<span>${md(s.kaynak || 'Müşteri mesajı')}</span></div><p>${metin}</p></div><div class="mk-ok">${ikon('arrow-right')}</div><div class="mk-yz">${ikon('sparkles')}<b>${md(s.hedef || 'Yapay zekâ')}</b><span>${md(s.alt || 'Sadece işe yarayan bilgi gider')}</span></div></div>`;
  },
  // Kurgu izleri: video, yazı, seslendirme ve müzik izleri adım adım eklenir; oynatma çizgisi gerçek sürede ilerler
  kurgu: (s) => {
    const T = s.toplam;
    const cizgiler = Array.from({ length: T + 1 }, (_, i) => `<i style="left:${(i / T) * 100}%">${i % 2 === 0 ? `<em>${i}</em>` : ''}</i>`).join('');
    const iz = (z, i) => `<div class="kg-iz kg-${z.tur || 'video'}" data-adim="${i + 1}"><div class="kg-ad">${ikon(z.ikon)}<b>${md(z.ad)}</b></div><div class="kg-serit">${z.parcalar.map((p, k) => `<i class="kg-parca" style="left:${(p.bas / T) * 100}%;width:${((p.son - p.bas) / T) * 100}%;--k:${k}">${p.ad ? `<span>${md(p.ad)}</span>` : ''}</i>`).join('')}</div></div>`;
    return `<div class="kurgu" style="--toplam:${T}s"><div class="kg-ust"><div></div><div class="kg-cetvel">${cizgiler}</div></div>${s.izler.map(iz).join('')}<div class="kg-alan"><i class="kg-oynat"></i></div></div>`;
  },
  // Çözünürlük: aynı 9:16 kare, piksel sayısına göre gerçek oranda büyür
  cozunurluk: (s) => {
    const enUzun = Math.max(...s.ogeler.map((o) => o.h)), H = 400;
    const mp = (o) => (o.w * o.h / 1e6).toFixed(1).replace('.', ',');
    return `<div class="cozunurluk">${s.ogeler.map((o, i) => `<div class="cz${o.vurgu ? ' vurgu' : ''}" data-adim="${i + 1}"><div class="cz-kutu" style="--w:${Math.round(H * o.w / enUzun)}px;width:${Math.round(H * o.w / enUzun)}px;height:${Math.round(H * o.h / enUzun)}px"><span>${esc(o.ad)}</span></div><b>${esc(o.w)} × ${esc(o.h)}</b><em>${mp(o)} milyon piksel</em><small>${md(o.metin)}</small></div>`).join('')}</div>`;
  },
  // Video zaman çizgisi: oynatma çizgisi gerçek sürede ilerler, parçalar adım adım gelir
  zaman: (s) => {
    const T = s.toplam;
    const parca = (p, i) => `<div class="zc-parca${p.vurgu ? ' vurgu' : ''}" data-adim="${i + 1}" style="left:${(p.bas / T) * 100}%;width:${((p.son - p.bas) / T) * 100}%"><div class="zc-blok"><b>${md(p.ad)}</b><small>${p.bas}–${p.son} sn</small></div><span>${md(p.metin || '')}</span></div>`;
    const cizgiler = Array.from({ length: T + 1 }, (_, i) => `<i style="left:${(i / T) * 100}%">${i % (T > 20 ? 5 : 1) === 0 ? `<em>${i}</em>` : ''}</i>`).join('');
    return `<div class="zc" style="--toplam:${T}s"><div class="zc-cetvel">${cizgiler}</div><div class="zc-parcalar">${s.parcalar.map(parca).join('')}</div><i class="zc-oynat"></i></div>`;
  },
};

// ---------- slayt türleri ----------
const TUR = {
  kapak: (s) => `<img class="kapak-logo" src="../assets/logo-beyaz.png" alt="Novarge">
    <div class="kapak-ust">${md(s.ust || '')}</div><h1>${md(s.baslik)}</h1>${s.alt ? `<p class="kapak-alt">${md(s.alt)}</p>` : ''}
    ${s.bilgi ? `<div class="kapak-bilgi">${md(s.bilgi)}</div>` : ''}`,
  bolum: (s) => `<div class="bolum-no">${esc(s.no)}</div><h2>${md(s.baslik)}</h2>
    <div class="bolum-meta">${s.sure ? `<span>${ikon('clock')}${esc(s.sure)} dakika</span>` : ''}${s.araclar ? `<span>${ikon('layers')}${md(s.araclar)}</span>` : ''}</div>`,
  madde: (s) => `${ust(s)}${bas(s)}<ul class="maddeler${s.kucuk ? ' kucuk' : ''}">${liste(s.maddeler).map((m, i, a) =>
    typeof m === 'string' ? `<li class="nokta"${adimA(s, i, a.length)}><span>${md(m)}</span></li>` : `<li${adimA(s, i, a.length)}>${ikonKutu(m.ikon, m.renk)}<span>${md(m.metin)}</span></li>`).join('')}</ul>${not(s)}`,
  kartlar: (s) => `${ust(s)}${bas(s)}<div class="kartlar${s.sik ? ' sik' : ''}${s.yatay ? ' yatay' : ''}" style="--sutun:${s.sutun || 3}">${s.kartlar.map((k, i, a) =>
    `<div class="kart${k.vurgu ? ' vurgu' : ''}"${adimA(s, i, a.length)}>${ikonKutu(k.ikon, k.renk)}${s.yatay ? '<div>' : ''}<h3>${md(k.baslik)}</h3>${k.metin ? `<p>${md(k.metin)}</p>` : ''}${s.yatay ? '</div>' : ''}</div>`).join('')}</div>${not(s)}`,
  karsilastir: (s) => {
    const taraf = (t, v, n) => `<div class="taraf${v ? ' vurgu' : ''}${n === 1 ? ' sol' : ' sag'}"${s.adim === false ? '' : ` data-adim="${n}"`}><h3>${ikonKutu(t.ikon, t.renk)}${md(t.baslik)}</h3>${t.alt ? `<p class="taraf-alt">${md(t.alt)}</p>` : ''}
      <ul>${liste(t.maddeler).map((m) => `<li>${ikon(t.isaret || 'check')}<span>${md(m)}</span></li>`).join('')}</ul>${t.ornek ? `<div class="ornek">${md(t.ornek)}</div>` : ''}</div>`;
    return `${ust(s)}${bas(s)}<div class="karsilastir">${taraf(s.sol, s.solVurgu, 1)}<div class="vs"${s.adim === false ? '' : ' data-adim="2"'}>${s.ortaIkon ? ikon(s.ortaIkon) : esc(s.orta || 'vs')}</div>${taraf(s.sag, s.sagVurgu !== false, 2)}</div>${not(s)}`;
  },
  akis: (s) => `${ust(s)}${bas(s)}<div class="akis-adimlar">${s.adimlar.map((a, i, d) =>
    `${i ? `<div class="ok"${adimA(s, i, d.length)}>${ikon('arrow-right')}</div>` : ''}<div class="adim"${adimA(s, i, d.length)}>${s.numarali === false ? '' : `<div class="adim-no">${String(i + 1).padStart(2, '0')}</div>`}${ikonKutu(a.ikon, a.renk)}<h3>${md(a.baslik)}</h3>${a.metin ? `<p>${md(a.metin)}</p>` : ''}</div>`).join('')}</div>
    ${s.dongu ? `<div class="dongu"${s.adim === false || s.adimlar.length > ESIK ? '' : ` data-adim="${s.adimlar.length}"`}>${ikon('repeat')}<span>${md(s.dongu)}</span></div>` : ''}${not(s)}`,
  alinti: (s) => `${ust(s)}<div class="alinti-metin">${md(s.metin)}</div>${s.alt ? `<div class="alinti-alt">${md(s.alt)}</div>` : ''}`,
  gorsel: (s) => `${ust(s)}${bas(s)}<div class="gorsel-kap"><img src="${esc(s.src)}" alt="${esc(s.alt || duz(s.baslik))}"></div>${not(s)}`,
  tablo: (s) => `${ust(s)}${bas(s)}<table class="tablo-s${s.sik ? ' sik' : ''}${s.satirlar.length >= 7 ? ' cok' : ''}"><thead><tr>${s.basliklar.map((b) => `<th>${md(b)}</th>`).join('')}</tr></thead>
    <tbody>${s.satirlar.map((r, i, a) => `<tr${adimA(s, i, a.length)}>${r.map((c) => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>${not(s)}`,
  istek: (s) => `${ust(s)}${bas(s)}<div class="istek-s${s.kucuk ? ' kucuk' : ''}"><div class="istek-ust"><i></i><i></i><i></i><b>${md(s.arac || 'Yapay zekâya yazılan istek')}</b></div>
    <div class="istek-govde"><p>${md(s.metin)}</p><span class="gonder">${ikon('send')}</span></div></div>${not(s)}`,
  galeri: (s) => `${ust(s)}${bas(s)}<div class="galeri" style="--sutun:${s.sutun || 3}">${s.ogeler.map((o, i, a) =>
    `<div class="cerceve${o.src ? '' : ' bos'}"${adimA(s, i, a.length)}>${o.src ? `<img src="${esc(o.src)}" alt="" onerror="this.parentNode.classList.add('bos');this.remove()">` : ''}<span class="etiket-s">${md(o.etiket)}</span></div>`).join('')}</div>${not(s)}`,
  tahmin: (s) => `${ust(s)}${bas(s)}<div class="tahmin-cumle">${md(s.cumle)}<span class="bosluk"></span></div><div class="cubuklar">${s.secenekler.map((o, i) =>
    `<div class="cubuk${i ? ' soluk' : ''}" style="--i:${i}"><span>${md(o[0])}</span><div class="bar"><i style="width:${o[1]}%"></i></div><span class="yuzde">%${o[1]}</span></div>`).join('')}</div>${not(s)}`,
  kareler: (s) => `${ust(s)}${bas(s)}<div class="kareler">${s.kareler.map((k, i, a) =>
    `${i ? `<div class="ok"${adimA(s, i, a.length)}>${ikon('arrow-right')}</div>` : ''}<div class="kare"${adimA(s, i, a.length)}><img src="${esc(k.src)}" alt="${esc(k.etiket)}"><span>${md(k.etiket)}</span></div>`).join('')}</div>${not(s)}`,
  harita: (s) => `${ust(s)}${bas(s)}<div class="harita"${s.sutun ? ` style="--sutun:${s.sutun}"` : ''}>${s.ogeler.map((o, i) => `<div class="${o.vurgu ? 'vurgu' : ''}" style="--i:${i}"><b>${esc(o.no)}</b><span>${md(o.ad)}</span></div>`).join('')}</div>${not(s)}`,
  etiketler: (s) => `${ust(s)}${bas(s)}<div class="etiketler-s">${s.ogeler.map((o, i) => `<span style="--i:${i}"${o.startsWith('!') ? ' class="k"' : ''}>${md(o.replace(/^!/, ''))}</span>`).join('')}</div>${not(s)}`,
  serbest: (s) => `${ust(s)}${bas(s)}${s.html}${not(s)}`,
  // Hareketli anlatım sahneleri: telefon akışı, ölçüler, profil ızgarası, güvenli alan, video zaman çizgisi
  canli: (s) => `${ust(s)}${s.baslik ? bas(s) : ''}<div class="canli canli-${s.sahne}">${SAHNE[s.sahne](s)}</div>${not(s)}`,
};

// ---------- sayfa iskeleti ----------
const ortakBas = (baslik, css, ek = '') => `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(baslik)}</title>
<meta name="robots" content="noindex">
<link rel="icon" type="image/png" href="${css.startsWith('..') ? '../' : ''}assets/ikon.png">
<link rel="stylesheet" href="${css}">
${ek}</head>
`;

function sunumSayfasi(m, slaytlar) {
  const etiket = `${m.etiket} · ${duz(m.baslik)}`;
  const govde = slaytlar.map((s, i) => {
    const tur = TUR[s.tur];
    if (!tur) throw new Error(`${m.kod}: bilinmeyen slayt türü ${s.tur}`);
    let html = tur(s);
    const n = adimSayisi(html);
    if (n) html = html.replace('<div class="s-not">', `<div class="s-not" data-adim="${n}">`);
    const koyu = s.zemin === 'koyu' || s.tur === 'kapak';
    const cls = ['slayt', 's-' + s.tur, s.zemin || (s.tur === 'kapak' ? 'koyu' : ''), s.ek || ''].filter(Boolean).join(' ');
    const alt = s.tur === 'kapak' ? '' : `<footer class="s-alt"><img src="../assets/${koyu || s.zemin === 'kirmizi' ? 'logo-beyaz' : 'logo'}.png" alt=""><span>${esc(EGITIM)} · ${esc(etiket)}</span><span class="s-no">${i + 1}</span></footer>`;
    return `<section class="${cls}${i === 0 ? ' aktif' : ''}" id="s${i + 1}" data-n="${n}" data-ad="${esc(duz(s.ad || s.baslik || s.metin || ''))}">\n${html}\n${alt}\n</section>`;
  }).join('\n');
  return ortakBas(`${m.etiket} Sunum · ${duz(m.baslik)}`, '../assets/sunum.css') + `<body class="sunum-govde">
<div class="sahne" id="sahne">
${govde}
</div>
<div class="karartma"></div>
<nav class="kontroller" aria-label="Sunum denetimi">
  <a href="../index.html" title="Ana sayfa">${ikon('house')}</a>
  <a href="kilavuz.html" target="kilavuz" title="Çekim kılavuzu">${ikon('file-text')}Kılavuz</a>
  <a href="konusmaci.html" target="konusmaci" title="Konuşmacı ekranı">${ikon('speech')}Konuşmacı</a>
  <button id="onceki" title="Önceki (←)">${ikon('arrow-right').replace('<svg', '<svg style="transform:scaleX(-1)"')}</button>
  <span class="sayac" id="sayac">1 / ${slaytlar.length}</span>
  <button id="sonraki" title="Sonraki (→ veya boşluk)">${ikon('arrow-right')}</button>
  <button id="tam-ekran" title="Tam ekran (F)">${ikon('monitor')}Tam ekran</button>
</nav>
<script src="../assets/sunum.js"></script>
</body>
</html>
`;
}

// ---------- konuşma ile slayt adımlarını eşleme ----------
const adimSayisi = (html) => Math.max(0, ...[...html.matchAll(/data-adim="(\d+)"/g)].map((x) => +x[1]));
const ISARET = /^\[(>+)\]\s*/;
const temiz = (p) => String(p).replace(ISARET, '');
const SIRA = /^(?:(?:Bir|İki|Üç|Dört|Beş|Altı|Yedi)\s*:|(?:Birinci|İkinci|Üçüncü|Dördüncü|Beşinci|Altıncı|Yedinci)(?:si|sü)?(?=[\s:,.]))/;
function adimDagit(paras, n, tur) {
  const P = paras.length;
  if (!P) return [];
  if (!n) return paras.map(() => 0);
  if (paras.some((p) => ISARET.test(p))) {
    let k = 0;
    return paras.map((p) => { const x = String(p).match(ISARET); if (x) k = Math.min(n, k + x[1].length); return k; });
  }
  const sira = paras.map((p) => SIRA.test(p));
  if (sira.filter(Boolean).length >= 2) {
    let k = 0; const son = sira.lastIndexOf(true);
    return paras.map((p, i) => { if (sira[i]) k = Math.min(n, k + 1); if (i > son) k = n; return k; });
  }
  if (tur === 'karsilastir' && paras.some((p) => /\b(sol|sağ)(da|daki|dakı)\b/i.test(p))) {
    let k = 0, son = -1;
    paras.forEach((p, i) => { if (/\b(sol|sağ)(da|daki)\b/i.test(p)) son = i; });
    return paras.map((p, i) => {
      if (/\bsol(da|daki)\b/i.test(p)) k = Math.max(k, 1);
      if (/\bsağ(da|daki)\b/i.test(p)) k = 2;
      if (i > son) k = n;
      return k;
    });
  }
  if (P > n) return paras.map((p, i) => Math.floor(i * n / (P - 1)));
  return paras.map((p, i) => Math.ceil((i + 1) * n / P));
}

// Her paragraf, uygulama ve sonuç dalı bir "an" olur; her an sunumda bir slayt ve adıma karşılık gelir
function anlarOlustur(m, slaytNo, nler) {
  const anlar = [];
  let bekleyen = [], seg = null;
  const bitir = () => {
    if (!seg) return;
    const ad = adimDagit(seg.paras.map((c) => c.ham), seg.n, m.slaytlar[seg.slayt - 1].tur);
    let onceki = 0;
    seg.paras.forEach((c, i) => { c.adim = ad[i]; c.onceki = onceki; onceki = ad[i]; });
    let k = 0;
    seg.anlar.forEach((c) => { if (c.tur === 'soyle') k = c.adim; else c.adim = k; });
    if (!seg.anlar.length) {
      anlar.push({ tur: 'sessiz', ders: seg.ders, slayt: seg.slayt, adim: seg.n, notlar: bekleyen });
      bekleyen = [];
      seg.blok.sessiz = seg.n;
    }
    seg = null;
  };
  m.dersler.forEach((d, di) => {
    d.akis.forEach((b) => {
      const [tur, ic] = b;
      if (tur === 'goster') { bitir(); const no = slaytNo[ic]; seg = { slayt: no, n: nler[no - 1], paras: [], anlar: [], ders: di, blok: b }; return; }
      const son = anlar[anlar.length - 1];
      const yeni = (c) => {
        c.ders = di; c.notlar = bekleyen; bekleyen = [];
        c.slayt = seg ? seg.slayt : (son ? son.slayt : 1);
        if (!seg) c.adim = son ? son.adim : 0;
        anlar.push(c); if (seg) seg.anlar.push(c); return c;
      };
      if (tur === 'soyle') { b.anlar = liste(ic).map((p) => { const c = yeni({ tur: 'soyle', ham: p }); if (seg) seg.paras.push(c); return c; }); }
      else if (tur === 'yap') yeni({ tur: 'yap', yap: ic });
      else if (tur === 'dal') yeni({ tur: 'dal', dal: ic });
      else if (tur === 'sonuc' || tur === 'dikkat') { const n = { tur, metin: ic }; if (son && son.ders === di) son.notlar.push(n); else bekleyen.push(n); }
      else if (tur === 'hazirlik') bekleyen.push({ tur, metin: ic });
    });
    bitir();
  });
  return anlar;
}

function blokHTML(b, slaytNo, m) {
  const [tur, icerik, ek] = b;
  switch (tur) {
    case 'soyle': return `<div class="blok soyle"><div class="etiket">SÖYLE</div>${liste(icerik).map((p, i) => {
      const c = b.anlar && b.anlar[i];
      const fark = c && c.adim !== undefined && c.onceki !== undefined ? c.adim - c.onceki : 0;
      return `<p>${fark > 0 ? `<span class="ileri" title="Sunumda ileri tuşuna bas">→ ${fark > 1 ? fark + ' kez ' : ''}ileri</span> ` : ''}${md(temiz(p))}</p>`;
    }).join('')}</div>`;
    case 'goster': {
      const no = slaytNo[icerik];
      if (!no) throw new Error(`${m.kod}: slayt bulunamadı: ${icerik}`);
      const s = m.slaytlar[no - 1];
      const sessiz = b.sessiz ? `<div class="notlar">Konuşma yok: öğelerin hepsi için ${b.sessiz} kez ileri, sonra devam.</div>` : '';
      return `<div class="blok goster"><div class="etiket">GÖSTER <span class="ekran">Sunum ekranı</span></div><a href="sunum.html#${no}" target="sunum">Slayt ${no} · ${esc(duz(s.ad || s.baslik || s.metin || ''))}</a>${ek ? `<div class="notlar">${md(ek)}</div>` : ''}${sessiz}</div>`;
    }
    case 'yap': {
      const o = icerik;
      const istekler = o.istek ? liste(o.istek).map((x) => typeof x === 'string' ? { metin: x } : x) : [];
      return `<div class="blok yap"><div class="etiket">YAP${o.ekran ? ` <span class="ekran">Ekran: ${esc(o.ekran)}</span>` : ''}</div>
        ${o.adimlar ? `<ol>${o.adimlar.map((a) => `<li>${md(a)}</li>`).join('')}</ol>` : ''}
        ${istekler.map((x) => `<div class="istek"><div class="istek-bas"><span>${esc(x.baslik || 'Yazılacak istek')}</span><button class="btn kopyala" type="button">Kopyala</button></div><pre>${esc(x.metin)}</pre></div>`).join('')}
        ${o.sonra ? `<ol start="${(o.adimlar || []).length + 1}">${o.sonra.map((a) => `<li>${md(a)}</li>`).join('')}</ol>` : ''}</div>`;
    }
    case 'sonuc': return `<div class="blok sonuc"><div class="etiket">BEKLENEN SONUÇ</div>${liste(icerik).map((p) => `<p>${md(p)}</p>`).join('')}</div>`;
    case 'dikkat': return `<div class="blok dikkat"><div class="etiket">DİKKAT</div>${Array.isArray(icerik) ? `<ul>${icerik.map((p) => `<li>${md(p)}</li>`).join('')}</ul>` : `<p>${md(icerik)}</p>`}</div>`;
    case 'hazirlik': return `<div class="blok hazirlik"><div class="etiket">DERS ÖNCESİ HAZIRLIK</div><ul>${liste(icerik).map((p) => `<li>${md(p)}</li>`).join('')}</ul></div>`;
    case 'dal': return `<div class="blok dikkat"><div class="etiket">SONUCA GÖRE SÖYLE</div>${icerik.map((d) => `<div class="dal"><b>${md(d.kosul)}</b>${liste(d.soyle).map((p) => `<p>${md(p)}</p>`).join('')}</div>`).join('')}</div>`;
    default: throw new Error(`${m.kod}: bilinmeyen blok ${tur}`);
  }
}

function kilavuzSayfasi(m, slaytNo, onceki, sonraki) {
  kontrolSayac = 0;
  const toplam = m.dersler.reduce((a, d) => a + d.sure, 0);
  const dersHTML = m.dersler.map((d) => {
    const id = 'd' + d.no.replace(/\./g, '-');
    return `<section class="ders" id="${id}">
  <div class="ders-bas"><span class="ders-no">${esc(d.no)}</span><div><h2>${md(d.baslik)}</h2>
  <div class="ders-meta">${d.sure} dakika${d.araclar ? ` · Araçlar: ${esc(d.araclar)}` : ''}${d.ortak ? ` · Ajan eğitimiyle ortak: ${esc(d.ortak)}` : ''}</div></div></div>
  ${d.akis.map((b) => blokHTML(b, slaytNo, m)).join('\n  ')}
</section>`;
  }).join('\n');
  const kontrolToplam = kontrolSayac;
  const hazirlik = m.hazirlik ? `<div class="modul-hazirlik" id="hazirlik"><h3>Çekimden önce hazırla</h3><ul class="kontrol-listesi">${m.hazirlik.map((h, i) =>
    `<li><label><input type="checkbox" data-k="h${i}"><span>${md(h)}</span></label></li>`).join('')}</ul>
    <p style="margin:10px 0 0"><button class="btn" id="listeyi-sifirla" type="button">İşaretleri temizle</button></p></div>` : '';
  const yan = `<aside class="yan"><h4>Dersler</h4><ol>${m.dersler.map((d) =>
    `<li><a href="#d${d.no.replace(/\./g, '-')}"><b>${esc(d.no)}</b><span>${esc(duz(d.baslik))}</span><i>${d.sure} dk</i></a></li>`).join('')}</ol>
    <h4>Sayfa</h4><ol>${m.hazirlik ? '<li><a href="#hazirlik"><b>✓</b><span>Çekim hazırlığı</span><i></i></a></li>' : ''}${m.kaynaklar ? '<li><a href="#kaynaklar"><b>§</b><span>Kaynaklar ve notlar</span><i></i></a></li>' : ''}</ol></aside>`;
  const kaynak = m.kaynaklar ? `<section class="ders" id="kaynaklar"><div class="ders-bas"><span class="ders-no">§</span><div><h2>Kaynaklar ve doğrulama notları</h2></div></div>
    <ul class="notlar">${m.kaynaklar.map((k) => `<li>${md(k)}</li>`).join('')}</ul></section>` : '';
  const gecis = `<div class="dugmeler" style="display:flex;gap:10px;flex-wrap:wrap;margin-top:40px">
    ${onceki ? `<a class="btn" href="../${onceki[0]}/kilavuz.html">← ${esc(onceki[1])}</a>` : ''}
    <a class="btn" href="../index.html">Tüm modüller</a>
    ${sonraki ? `<a class="btn kirmizi" href="../${sonraki[0]}/kilavuz.html">${esc(sonraki[1])} →</a>` : ''}</div>`;
  return ortakBas(`${m.etiket} Kılavuz · ${duz(m.baslik)}`, '../assets/site.css') + `<body>
<header class="ust">
  <a href="../index.html"><img class="logo logo-dark" src="../assets/logo.png" alt="Novarge"><img class="logo logo-light" src="../assets/logo-beyaz.png" alt="Novarge"></a>
  <div class="baslik">${esc(m.etiket)} · ${md(m.baslik)}<small>Çekim kılavuzu · ${toplam} dakika · ${m.dersler.length} ders</small></div>
  <div class="araclar">
    <a class="btn kirmizi" href="konusmaci.html" target="konusmaci" title="Okuduğun metinle sunumu eş zamanlı ilerletir">${ikon('speech')}Konuşmacı ekranı</a>
    <a class="btn" href="sunum.html" target="sunum">${ikon('monitor-play')}Sunum</a>
    <button class="btn" data-fs="-1" type="button" title="Yazıyı küçült">A−</button>
    <button class="btn" data-fs="1" type="button" title="Yazıyı büyüt">A+</button>
    <button class="btn" id="tema" type="button" title="Açık / koyu">${ikon('sun')}</button>
    <button class="btn" onclick="window.print()" type="button" title="Yazdır">${ikon('file-text')}</button>
  </div>
</header>
<div class="kilavuz-duzen">
${yan}
<main class="icerik">
  <h1>${esc(m.etiket)}: ${md(m.baslik)}</h1>
  <p class="giris-metni">${md(m.ozet)}<br><b>Araçlar:</b> ${esc(m.araclar)} · <b>Süre:</b> ${toplam} dakika${kontrolToplam ? ` · <span class="kontrol">KONTROL ET</span> ${kontrolToplam} yer çekim günü güncel ekranda kontrol edilmeli` : ''}</p>
  <div class="lejant"><span style="background:var(--b-soyle);color:var(--c-soyle);border:1px solid var(--line)">SÖYLE: aynen oku</span><span class="ileri" style="font-size:13px">→ ileri: paragrafa başlarken sunumda ileri tuşuna bas</span><span style="background:var(--b-yap);color:var(--c-yap)">YAP: ekranda uygula</span><span style="background:var(--b-goster);color:var(--c-goster)">GÖSTER: sunumda bu slaytı aç</span><span style="background:var(--b-sonuc);color:var(--c-sonuc)">BEKLENEN SONUÇ</span><span style="background:var(--b-dikkat);color:var(--c-dikkat)">DİKKAT</span></div>
  ${hazirlik}
${dersHTML}
${kaynak}
${gecis}
</main>
</div>
<script src="../assets/kilavuz.js"></script>
</body>
</html>
`;
}

// ---------- konuşmacı ekranı ----------
function konusmaciSayfasi(m, anlar) {
  const notHTML = (n) => ({ tur: n.tur, html: n.tur === 'dikkat' || n.tur === 'hazirlik' ? liste(n.metin).map((x) => md(x)).join('<br>') : liste(n.metin).map((x) => md(x)).join('<br>') });
  const veri = {
    kod: m.kod, etiket: m.etiket, baslik: duz(m.baslik),
    dersler: m.dersler.map((d) => ({ no: d.no, baslik: duz(d.baslik), sure: d.sure })),
    slaytlar: m.slaytlar.map((s, i) => ({ ad: duz(s.ad || s.baslik || s.metin || ''), n: m.nler[i] })),
    anlar: anlar.map((c) => {
      const o = { t: c.tur, d: c.ders, s: c.slayt, a: c.adim, notlar: c.notlar.map(notHTML) };
      if (c.tur === 'soyle') o.h = md(temiz(c.ham));
      if (c.tur === 'yap') {
        o.ekran = c.yap.ekran || '';
        o.adimlar = (c.yap.adimlar || []).concat(c.yap.sonra || []).map((x) => md(x));
        o.istekler = c.yap.istek ? liste(c.yap.istek).map((x) => typeof x === 'string' ? { baslik: 'Yazılacak istek', metin: x } : { baslik: x.baslik || 'Yazılacak istek', metin: x.metin }) : [];
      }
      if (c.tur === 'dal') o.dal = c.dal.map((x) => ({ kosul: md(x.kosul), h: liste(x.soyle).map((p) => md(p)).join('</p><p>') }));
      return o;
    }),
  };
  const json = JSON.stringify(veri).replace(/</g, '\\u003c');
  return ortakBas(`${m.etiket} Konuşmacı ekranı · ${duz(m.baslik)}`, '../assets/konusmaci.css') + `<body>
<header class="k-ust">
  <a class="k-logo" href="../index.html"><img src="../assets/logo-beyaz.png" alt="Novarge"></a>
  <div class="k-baslik"><b>${esc(m.etiket)} · ${esc(duz(m.baslik))}</b><select id="ders-sec" aria-label="Ders seç"></select></div>
  <div class="k-sure" title="Dersin süresi (T: başlat / durdur)"><button id="sure-dugme" type="button">${ikon('play')}</button><span id="sure">0:00</span><small id="hedef"></small></div>
  <div class="k-araclar">
    <button id="sunum-ac" type="button" class="k-btn kirmizi" title="Katılımcının göreceği sunum penceresini aç (S)"><i class="durum-nokta" id="durum"></i>Sunum penceresi</button>
    <button type="button" class="k-btn" data-fs="-1" title="Yazıyı küçült">A−</button>
    <button type="button" class="k-btn" data-fs="1" title="Yazıyı büyüt">A+</button>
    <button type="button" class="k-btn" id="karart" title="Katılımcı ekranını karart (B)">${ikon('eye')}</button>
    <a class="k-btn" href="kilavuz.html" target="kilavuz">${ikon('file-text')}Kılavuz</a>
  </div>
</header>
<div class="k-duzen">
  <main class="k-metin" id="metin" aria-live="polite"></main>
  <aside class="k-yan">
    <div class="k-kutu"><div class="k-etiket">KATILIMCI ŞU AN BUNU GÖRÜYOR</div>
      <div class="onizleme-kap"><iframe id="onizleme" src="sunum.html?onizleme#1" title="Sunum önizleme" tabindex="-1"></iframe></div>
      <div class="k-slayt" id="slayt-bilgi"></div></div>
    <div class="k-kutu" id="notlar-kutu"><div class="k-etiket">NOTLAR</div><div id="notlar"></div></div>
    <div class="k-kutu"><div class="k-etiket">SIRADAKİ</div><div id="siradaki"></div></div>
  </aside>
</div>
<footer class="k-alt">
  <button id="geri" type="button" class="k-btn">${ikon('arrow-right').replace('<svg', '<svg style="transform:scaleX(-1)"')}Geri</button>
  <div class="ilerleme"><i id="ilerleme"></i></div><span id="sayac"></span>
  <button id="ileri" type="button" class="k-btn kirmizi">İleri${ikon('arrow-right')}</button>
</footer>
<script id="veri" type="application/json">${json}</script>
<script src="../assets/konusmaci.js"></script>
</body>
</html>
`;
}

// ---------- ana sayfa ----------
function anaSayfa(hazirlar, toplamSlayt) {
  const dk = PLAN.reduce((a, p) => a + p[3], 0), ders = PLAN.reduce((a, p) => a + p[4], 0);
  const kart = (p) => {
    const h = hazirlar[p[0]];
    return `<div class="modul"><div class="ust-satir"><span class="no">${esc(p[1].toLocaleUpperCase('tr-TR'))}</span><span class="durum${h ? ' hazir' : ''}">${h ? 'Hazır' : 'Hazırlanıyor'}</span></div>
      <h3>${esc(p[2])}</h3><div class="meta">${p[3]} dakika · ${p[4]} ders${h ? ` · ${h.slayt} slayt` : ''}</div>
      <div class="dugmeler"><a class="btn kirmizi" href="${p[0]}/konusmaci.html" target="konusmaci"${h ? '' : ' aria-disabled="true"'}>Konuşmacı</a><a class="btn" href="${p[0]}/kilavuz.html"${h ? '' : ' aria-disabled="true"'}>Kılavuz</a><a class="btn" href="${p[0]}/sunum.html" target="sunum"${h ? '' : ' aria-disabled="true"'}>Sunum</a></div></div>`;
  };
  const araclar = require('./araclar.js');
  return ortakBas(`${EGITIM} · Çekim kılavuzu ve sunumlar`, 'assets/site.css') + `<body>
<header class="ust"><img class="logo logo-dark" src="assets/logo.png" alt="Novarge"><img class="logo logo-light" src="assets/logo-beyaz.png" alt="Novarge">
<div class="baslik">${esc(EGITIM)}<small>Çekim kılavuzu ve sunum ekranları</small></div>
<div class="araclar"><button class="btn" id="tema" type="button" title="Açık / koyu">${ikon('sun')}</button></div></header>
<main class="kapsayici">
<section class="hero">
  <h1>Tek Kişilik <span>Stüdyo</span></h1>
  <p class="alt">Yapay Zekâ ile Tasarım, Animasyon, Video Üretimi ve Sosyal Medya İçerik Tasarımı. Her modülün çekim kılavuzu (söylenecek her cümle ve uygulama adımları) ve katılımcılara gösterilecek sunum ekranları.</p>
  <div class="sayilar"><div class="sayi"><b>${PLAN.length}</b><span>bölüm</span></div><div class="sayi"><b>${ders}</b><span>ders</span></div><div class="sayi"><b>${Math.floor(dk / 60)} sa ${dk % 60} dk</b><span>toplam süre</span></div><div class="sayi"><b>${toplamSlayt}</b><span>sunum slaytı</span></div></div>
</section>
<h2 class="bolum">Modüller</h2>
<div class="moduller">${PLAN.map(kart).join('')}</div>

<h2 class="bolum">Çekim düzeni</h2>
<p class="aciklama"><b>Önerilen yol: Konuşmacı ekranı.</b> Modülün <b>Konuşmacı</b> düğmesine tıkla, açılan sayfada <b>Sunum penceresi</b> düğmesine bas. Sunum penceresini kaydedilen ekrana taşı ve <kbd>F</kbd> ile tam ekran yap. Konuşmacı ekranında okuduğun paragraf büyük ve parlak görünür; her paragrafa başlarken <kbd>→</kbd> ya da sunum kumandasının ileri tuşuna bas. Katılımcının gördüğü slayt ve slayttaki öğeler, okuduğun cümleyle aynı anda gelir. Sağ üstte "katılımcı şu an bunu görüyor" önizlemesi, altında notlar ve sıradaki adım durur.</p>
<p class="aciklama"><b>Tek ekranla çekim:</b> İki pencereyi yan yana aç; ekran kaydında (örneğin OBS'te "Pencere yakalama") yalnızca sunum penceresini seç. <b>İki ekranla çekim:</b> Sunum kaydedilen ekranda, konuşmacı ekranı diğer ekranda. Sayfayı yenilersen kaldığın yer hatırlanır.</p>
<p class="aciklama">Kılavuzla çekmek istersen: Kılavuzdaki mor "GÖSTER" bağlantısı sunumu doğru slayta getirir; paragrafların başındaki <span class="ileri">→ ileri</span> işareti, o paragrafa başlarken sunumda ileri tuşuna basman gerektiğini gösterir.</p>
<div class="kisa-yollar">
  <div><kbd>→</kbd> <kbd>Boşluk</kbd> sonraki adım</div><div><kbd>←</kbd> önceki adım</div><div><kbd>F</kbd> tam ekran (sunumda)</div><div><kbd>S</kbd> sunum penceresini aç (konuşmacıda)</div><div><kbd>T</kbd> ders süresini başlat / durdur</div>
  <div><kbd>B</kbd> ekranı karart / aç</div><div><kbd>Home</kbd> <kbd>End</kbd> ilk / son slayt</div><div>Adres sonuna <kbd>#7</kbd> yaz: 7. slayt</div>
</div>
<p class="aciklama" style="margin-top:18px"><b>Renkler:</b> SÖYLE bloğunu aynen oku · YAP bloğunu ekranda uygula · GÖSTER bloğunda sunumu aç · <span class="kontrol">KONTROL ET</span> işaretli adımları çekimden önce güncel ekranda dene; düğme adları ve paket koşulları sık değişir.</p>

<h2 class="bolum">Araç seçimi: neden bu araçlar?</h2>
<p class="aciklama">Aralık 2026 piyasa araştırmasına göre seçildi. Ölçütler: işinde en iyi sonuç, Türkçe desteği, ücretsiz başlangıç ve en basit kullanım. Fiyat ve ücretsiz haklar sık değişir; çekim günü resmi sayfalardan kontrol et.</p>
<div class="tablo-sarici"><table class="tablo"><thead><tr><th>İş</th><th>Eğitimde anlatılan</th><th>Neden</th><th>Ücretsiz başlangıç</th></tr></thead><tbody>
${araclar.tablo.map((r) => `<tr><td><b>${md(r[0])}</b></td><td>${md(r[1])}</td><td>${md(r[2])}</td><td>${md(r[3])}</td></tr>`).join('')}
</tbody></table></div>
<h2 class="bolum">Araştırma kaynakları</h2>
<ul class="notlar">${araclar.kaynaklar.map((k) => `<li>${md(k)}</li>`).join('')}</ul>
<p class="alt-bilgi">${esc(EGITIM_TAM)} · Novarge · Bu site herkese açık yayınlanır; linki bilen herkes görebilir.</p>
</main>
<script src="assets/kilavuz.js"></script>
</body>
</html>
`;
}

// ---------- çalıştır ----------
function calistir() {
  const hazirlar = {};
  let toplamSlayt = 0;
  const dosyalar = fs.readdirSync(path.join(__dirname, 'moduller')).filter((f) => /^m\d\d\.js$/.test(f)).sort();
  const hazirKodlar = dosyalar.map((f) => f.replace('.js', ''));
  for (const f of dosyalar) {
    const m = require(path.join(__dirname, 'moduller', f));
    const plan = PLAN.find((p) => p[0] === m.kod);
    if (!plan) throw new Error('Planda yok: ' + m.kod);
    m.etiket = plan[1];
    if (!m.baslik) m.baslik = plan[2];
    const toplam = m.dersler.reduce((a, d) => a + d.sure, 0);
    if (toplam !== plan[3]) console.warn(`UYARI ${m.kod}: ders süreleri ${toplam} dk, plan ${plan[3]} dk`);
    if (m.dersler.length !== plan[4]) console.warn(`UYARI ${m.kod}: ${m.dersler.length} ders, plan ${plan[4]}`);
    const slaytNo = {};
    m.slaytlar.forEach((s, i) => {
      if (!s.id) throw new Error(`${m.kod}: id'siz slayt #${i + 1}`);
      if (slaytNo[s.id]) throw new Error(`${m.kod}: tekrar eden slayt id ${s.id}`);
      slaytNo[s.id] = i + 1;
    });
    const kullanilan = new Set();
    m.dersler.forEach((d) => d.akis.forEach((b) => { if (b[0] === 'goster') kullanilan.add(b[1]); }));
    m.slaytlar.forEach((s) => { if (!kullanilan.has(s.id)) console.warn(`UYARI ${m.kod}: kılavuzda gösterilmeyen slayt: ${s.id}`); });
    m.nler = m.slaytlar.map((s) => adimSayisi(TUR[s.tur](s)));
    const anlar = anlarOlustur(m, slaytNo, m.nler);
    const i = hazirKodlar.indexOf(m.kod);
    const etiketBul = (kod) => { const p = PLAN.find((x) => x[0] === kod); return p ? [kod, p[1]] : null; };
    const onceki = i > 0 ? etiketBul(hazirKodlar[i - 1]) : null;
    const sonraki = i < hazirKodlar.length - 1 ? etiketBul(hazirKodlar[i + 1]) : null;
    fs.mkdirSync(path.join(KOK, m.kod), { recursive: true });
    fs.writeFileSync(path.join(KOK, m.kod, 'sunum.html'), sunumSayfasi(m, m.slaytlar));
    fs.writeFileSync(path.join(KOK, m.kod, 'kilavuz.html'), kilavuzSayfasi(m, slaytNo, onceki, sonraki));
    fs.writeFileSync(path.join(KOK, m.kod, 'konusmaci.html'), konusmaciSayfasi(m, anlar));
    const soz = m.dersler.reduce((a, d) => a + d.akis.filter((b) => b[0] === 'soyle').reduce((x, b) => x + liste(b[1]).join(' ').split(/\s+/).length, 0), 0);
    hazirlar[m.kod] = { slayt: m.slaytlar.length };
    toplamSlayt += m.slaytlar.length;
    console.log(`${m.kod}: ${m.dersler.length} ders, ${toplam} dk, ${m.slaytlar.length} slayt, ${anlar.length} an, ${soz} kelime konuşma (~${Math.round(soz / 110)} dk)`);
  }
  fs.writeFileSync(path.join(KOK, 'index.html'), anaSayfa(hazirlar, toplamSlayt));
  fs.writeFileSync(path.join(KOK, '.nojekyll'), '');
}
calistir();
