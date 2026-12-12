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
  ['m01', 'Modül 1', 'Yapay Zekâyı Anlamak', 45, 6],
  ['m02', 'Modül 2', 'Araç Haritası ve Hesaplar', 35, 5],
  ['m03', 'Modül 3', 'Yapay Zekâyla Konuşmayı Öğrenmek', 45, 6],
  ['m04', 'Modül 4', 'Marka Kimliği: Logo, Renk ve Maskot', 50, 6],
  ['m05', 'Modül 5', 'Yapay Zekâ ile Görsel Üretimi', 54, 6],
  ['m06', 'Modül 6', 'Sosyal Medya Tasarımı', 55, 7],
  ['m07', 'Modül 7', 'Animasyon: Görselleri Hareketlendirmek', 55, 7],
  ['m08', 'Modül 8', 'Yapay Zekâ ile Video Üretimi', 84, 10],
  ['m09', 'Modül 9', 'E-Ticaret İçin İçerik', 50, 6],
  ['m10', 'Modül 10', 'Otomasyon: Yapay Zekâ Senin Yerine Çalışsın', 58, 7],
  ['m11', 'Modül 11', 'Web Sitesi Kurmak ve Yayınlamak', 42, 6],
  ['m12', 'Modül 12', 'Güvenlik, KVKK, Telif ve Etik', 35, 5],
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
const not = (s) => s.not ? `<div class="s-not">${ikon(s.notIkon || 'lightbulb')}<span>${md(s.not)}</span></div>` : '';

// ---------- slayt türleri ----------
const TUR = {
  kapak: (s) => `<img class="kapak-logo" src="../assets/logo-beyaz.png" alt="Novarge">
    <div class="kapak-ust">${md(s.ust || '')}</div><h1>${md(s.baslik)}</h1>${s.alt ? `<p class="kapak-alt">${md(s.alt)}</p>` : ''}
    ${s.bilgi ? `<div class="kapak-bilgi">${md(s.bilgi)}</div>` : ''}`,
  bolum: (s) => `<div class="bolum-no">${esc(s.no)}</div><h2>${md(s.baslik)}</h2>
    <div class="bolum-meta">${s.sure ? `<span>${ikon('clock')}${esc(s.sure)} dakika</span>` : ''}${s.araclar ? `<span>${ikon('layers')}${md(s.araclar)}</span>` : ''}</div>`,
  madde: (s) => `${ust(s)}${bas(s)}<ul class="maddeler${s.kucuk ? ' kucuk' : ''}">${liste(s.maddeler).map((m) =>
    typeof m === 'string' ? `<li class="nokta"><span>${md(m)}</span></li>` : `<li>${ikonKutu(m.ikon, m.renk)}<span>${md(m.metin)}</span></li>`).join('')}</ul>${not(s)}`,
  kartlar: (s) => `${ust(s)}${bas(s)}<div class="kartlar${s.sik ? ' sik' : ''}${s.yatay ? ' yatay' : ''}" style="--sutun:${s.sutun || 3}">${s.kartlar.map((k) =>
    `<div class="kart${k.vurgu ? ' vurgu' : ''}">${ikonKutu(k.ikon, k.renk)}${s.yatay ? '<div>' : ''}<h3>${md(k.baslik)}</h3>${k.metin ? `<p>${md(k.metin)}</p>` : ''}${s.yatay ? '</div>' : ''}</div>`).join('')}</div>${not(s)}`,
  karsilastir: (s) => {
    const taraf = (t, v) => `<div class="taraf${v ? ' vurgu' : ''}"><h3>${ikonKutu(t.ikon, t.renk)}${md(t.baslik)}</h3>${t.alt ? `<p class="taraf-alt">${md(t.alt)}</p>` : ''}
      <ul>${liste(t.maddeler).map((m) => `<li>${ikon(t.isaret || 'check')}<span>${md(m)}</span></li>`).join('')}</ul>${t.ornek ? `<div class="ornek">${md(t.ornek)}</div>` : ''}</div>`;
    return `${ust(s)}${bas(s)}<div class="karsilastir">${taraf(s.sol, s.solVurgu)}<div class="vs">${s.ortaIkon ? ikon(s.ortaIkon) : esc(s.orta || 'vs')}</div>${taraf(s.sag, s.sagVurgu !== false)}</div>${not(s)}`;
  },
  akis: (s) => `${ust(s)}${bas(s)}<div class="akis-adimlar">${s.adimlar.map((a, i) =>
    `${i ? `<div class="ok">${ikon('arrow-right')}</div>` : ''}<div class="adim">${s.numarali === false ? '' : `<div class="adim-no">${String(i + 1).padStart(2, '0')}</div>`}${ikonKutu(a.ikon, a.renk)}<h3>${md(a.baslik)}</h3>${a.metin ? `<p>${md(a.metin)}</p>` : ''}</div>`).join('')}</div>
    ${s.dongu ? `<div class="dongu">${ikon('repeat')}<span>${md(s.dongu)}</span></div>` : ''}${not(s)}`,
  alinti: (s) => `${ust(s)}<div class="alinti-metin">${md(s.metin)}</div>${s.alt ? `<div class="alinti-alt">${md(s.alt)}</div>` : ''}`,
  gorsel: (s) => `${ust(s)}${bas(s)}<div class="gorsel-kap"><img src="${esc(s.src)}" alt="${esc(s.alt || duz(s.baslik))}"></div>${not(s)}`,
  tablo: (s) => `${ust(s)}${bas(s)}<table class="tablo-s${s.sik ? ' sik' : ''}${s.satirlar.length >= 7 ? ' cok' : ''}"><thead><tr>${s.basliklar.map((b) => `<th>${md(b)}</th>`).join('')}</tr></thead>
    <tbody>${s.satirlar.map((r) => `<tr>${r.map((c) => `<td>${md(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>${not(s)}`,
  istek: (s) => `${ust(s)}${bas(s)}<div class="istek-s${s.kucuk ? ' kucuk' : ''}"><div class="istek-ust"><i></i><i></i><i></i><b>${md(s.arac || 'Yapay zekâya yazılan istek')}</b></div>
    <div class="istek-govde"><p>${md(s.metin)}</p><span class="gonder">${ikon('send')}</span></div></div>${not(s)}`,
  galeri: (s) => `${ust(s)}${bas(s)}<div class="galeri" style="--sutun:${s.sutun || 3}">${s.ogeler.map((o) =>
    `<div class="cerceve${o.src ? '' : ' bos'}">${o.src ? `<img src="${esc(o.src)}" alt="" onerror="this.parentNode.classList.add('bos');this.remove()">` : ''}<span class="etiket-s">${md(o.etiket)}</span></div>`).join('')}</div>${not(s)}`,
  tahmin: (s) => `${ust(s)}${bas(s)}<div class="tahmin-cumle">${md(s.cumle)}<span class="bosluk"></span></div><div class="cubuklar">${s.secenekler.map((o, i) =>
    `<div class="cubuk${i ? ' soluk' : ''}"><span>${md(o[0])}</span><div class="bar"><i style="width:${o[1]}%"></i></div><span class="yuzde">%${o[1]}</span></div>`).join('')}</div>${not(s)}`,
  kareler: (s) => `${ust(s)}${bas(s)}<div class="kareler">${s.kareler.map((k, i) =>
    `${i ? `<div class="ok">${ikon('arrow-right')}</div>` : ''}<div class="kare"><img src="${esc(k.src)}" alt="${esc(k.etiket)}"><span>${md(k.etiket)}</span></div>`).join('')}</div>${not(s)}`,
  harita: (s) => `${ust(s)}${bas(s)}<div class="harita">${s.ogeler.map((o) => `<div class="${o.vurgu ? 'vurgu' : ''}"><b>${esc(o.no)}</b><span>${md(o.ad)}</span></div>`).join('')}</div>${not(s)}`,
  etiketler: (s) => `${ust(s)}${bas(s)}<div class="etiketler-s">${s.ogeler.map((o) => `<span${o.startsWith('!') ? ' class="k"' : ''}>${md(o.replace(/^!/, ''))}</span>`).join('')}</div>${not(s)}`,
  serbest: (s) => `${ust(s)}${bas(s)}${s.html}${not(s)}`,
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
    const koyu = s.zemin === 'koyu' || s.tur === 'kapak';
    const cls = ['slayt', 's-' + s.tur, s.zemin || (s.tur === 'kapak' ? 'koyu' : ''), s.ek || ''].filter(Boolean).join(' ');
    const alt = s.tur === 'kapak' ? '' : `<footer class="s-alt"><img src="../assets/${koyu || s.zemin === 'kirmizi' ? 'logo-beyaz' : 'logo'}.png" alt=""><span>${esc(EGITIM)} · ${esc(etiket)}</span><span class="s-no">${i + 1}</span></footer>`;
    return `<section class="${cls}${i === 0 ? ' aktif' : ''}" id="s${i + 1}" data-ad="${esc(duz(s.ad || s.baslik || s.metin || ''))}">\n${tur(s)}\n${alt}\n</section>`;
  }).join('\n');
  return ortakBas(`${m.etiket} Sunum · ${duz(m.baslik)}`, '../assets/sunum.css') + `<body class="sunum-govde">
<div class="sahne" id="sahne">
${govde}
</div>
<div class="karartma"></div>
<nav class="kontroller" aria-label="Sunum denetimi">
  <a href="../index.html" title="Ana sayfa">${ikon('house')}</a>
  <a href="kilavuz.html" target="kilavuz" title="Çekim kılavuzu">${ikon('file-text')}Kılavuz</a>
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

function blokHTML(b, slaytNo, m) {
  const [tur, icerik, ek] = b;
  switch (tur) {
    case 'soyle': return `<div class="blok soyle"><div class="etiket">SÖYLE</div>${liste(icerik).map((p) => `<p>${md(p)}</p>`).join('')}</div>`;
    case 'goster': {
      const no = slaytNo[icerik];
      if (!no) throw new Error(`${m.kod}: slayt bulunamadı: ${icerik}`);
      const s = m.slaytlar[no - 1];
      return `<div class="blok goster"><div class="etiket">GÖSTER <span class="ekran">Sunum ekranı</span></div><a href="sunum.html#${no}" target="sunum">Slayt ${no} · ${esc(duz(s.ad || s.baslik || s.metin || ''))}</a>${ek ? `<div class="notlar">${md(ek)}</div>` : ''}</div>`;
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
    <a class="btn kirmizi" href="sunum.html" target="sunum">${ikon('monitor-play')}Sunumu aç</a>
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
  <div class="lejant"><span style="background:var(--b-soyle);color:var(--c-soyle);border:1px solid var(--line)">SÖYLE: aynen oku</span><span style="background:var(--b-yap);color:var(--c-yap)">YAP: ekranda uygula</span><span style="background:var(--b-goster);color:var(--c-goster)">GÖSTER: sunumda bu slaytı aç</span><span style="background:var(--b-sonuc);color:var(--c-sonuc)">BEKLENEN SONUÇ</span><span style="background:var(--b-dikkat);color:var(--c-dikkat)">DİKKAT</span></div>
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

// ---------- ana sayfa ----------
function anaSayfa(hazirlar, toplamSlayt) {
  const dk = PLAN.reduce((a, p) => a + p[3], 0), ders = PLAN.reduce((a, p) => a + p[4], 0);
  const kart = (p) => {
    const h = hazirlar[p[0]];
    return `<div class="modul"><div class="ust-satir"><span class="no">${esc(p[1].toLocaleUpperCase('tr-TR'))}</span><span class="durum${h ? ' hazir' : ''}">${h ? 'Hazır' : 'Hazırlanıyor'}</span></div>
      <h3>${esc(p[2])}</h3><div class="meta">${p[3]} dakika · ${p[4]} ders${h ? ` · ${h.slayt} slayt` : ''}</div>
      <div class="dugmeler"><a class="btn kirmizi" href="${p[0]}/kilavuz.html"${h ? '' : ' aria-disabled="true"'}>Kılavuz</a><a class="btn" href="${p[0]}/sunum.html" target="sunum"${h ? '' : ' aria-disabled="true"'}>Sunum</a></div></div>`;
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
<p class="aciklama">Kılavuzu ikinci ekranda ya da tablette aç, sunumu kaydedilen ekranda tam ekran yap. Kılavuzdaki mor "GÖSTER" bağlantısına tıklayınca sunum aynı pencerede doğru slayta geçer.</p>
<div class="kisa-yollar">
  <div><kbd>→</kbd> <kbd>Boşluk</kbd> sonraki slayt</div><div><kbd>←</kbd> önceki slayt</div><div><kbd>F</kbd> tam ekran</div>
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
    const i = hazirKodlar.indexOf(m.kod);
    const etiketBul = (kod) => { const p = PLAN.find((x) => x[0] === kod); return p ? [kod, p[1]] : null; };
    const onceki = i > 0 ? etiketBul(hazirKodlar[i - 1]) : null;
    const sonraki = i < hazirKodlar.length - 1 ? etiketBul(hazirKodlar[i + 1]) : null;
    fs.mkdirSync(path.join(KOK, m.kod), { recursive: true });
    fs.writeFileSync(path.join(KOK, m.kod, 'sunum.html'), sunumSayfasi(m, m.slaytlar));
    fs.writeFileSync(path.join(KOK, m.kod, 'kilavuz.html'), kilavuzSayfasi(m, slaytNo, onceki, sonraki));
    const soz = m.dersler.reduce((a, d) => a + d.akis.filter((b) => b[0] === 'soyle').reduce((x, b) => x + liste(b[1]).join(' ').split(/\s+/).length, 0), 0);
    hazirlar[m.kod] = { slayt: m.slaytlar.length };
    toplamSlayt += m.slaytlar.length;
    console.log(`${m.kod}: ${m.dersler.length} ders, ${toplam} dk, ${m.slaytlar.length} slayt, ${soz} kelime konuşma (~${Math.round(soz / 110)} dk)`);
  }
  fs.writeFileSync(path.join(KOK, 'index.html'), anaSayfa(hazirlar, toplamSlayt));
  fs.writeFileSync(path.join(KOK, '.nojekyll'), '');
}
calistir();
