// Konuşmacı ekranı: okunan paragraf büyük görünür; her ilerlemede sunum penceresi aynı anda doğru slayta ve adıma geçer.
(function () {
  var V = JSON.parse(document.getElementById('veri').textContent);
  var anlar = V.anlar;
  var $ = function (id) { return document.getElementById(id); };
  var metin = $('metin'), onizleme = $('onizleme');
  var ANAHTAR = 'konusmaci-' + V.kod;
  var sunumPen = null, bagli = false, karanlik = false, sonKomut = 0;
  var kanal = null;
  try { kanal = new BroadcastChannel('novarge-' + V.kod); } catch (e) { kanal = null; }

  function oku(k, v) { try { var x = localStorage.getItem(k); return x === null ? v : x; } catch (e) { return v; } }
  function yaz(k, v) { try { localStorage.setItem(k, v); } catch (e) { /* özel pencere */ } }

  var cur = Math.min(anlar.length - 1, Math.max(0, parseInt(oku(ANAHTAR, '0'), 10) || 0));
  var fs = parseInt(oku('konusmaci-fs', '34'), 10) || 34;
  document.documentElement.style.setProperty('--fs', fs + 'px');

  var ETIKET = { soyle: 'SÖYLE', yap: 'YAP', dal: 'SONUCA GÖRE SÖYLE', sessiz: 'SLAYTI GÖSTER' };
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  // Ders seçici
  var sec = $('ders-sec');
  V.dersler.forEach(function (d, i) {
    var o = document.createElement('option'); o.value = i; o.textContent = d.no + ' · ' + d.baslik + ' (' + d.sure + ' dk)'; sec.appendChild(o);
  });
  sec.addEventListener('change', function () {
    var di = parseInt(sec.value, 10);
    for (var j = 0; j < anlar.length; j++) if (anlar[j].d === di) { git(j); break; }
    sec.blur();
  });

  function slaytEtiketi(c) {
    var s = V.slaytlar[c.s - 1] || { ad: '', n: 0 };
    return 'Slayt ' + c.s + (s.n ? ' · adım ' + c.a + '/' + s.n : '') + ' · ' + esc(s.ad);
  }

  function anHTML(c, j) {
    var h = '';
    if (c.t === 'soyle') h = '<p>' + c.h + '</p>';
    else if (c.t === 'sessiz') h = '<p class="sessiz">Konuşma yok. Slaytı bir an göster, sonra ilerle.</p>';
    else if (c.t === 'yap') {
      h = '<div class="yap-ekran">EKRAN: ' + esc(c.ekran || '') + '</div>';
      if (c.adimlar.length) h += '<ol>' + c.adimlar.map(function (a) { return '<li>' + a + '</li>'; }).join('') + '</ol>';
      h += c.istekler.map(function (x, k) {
        return '<div class="istek"><div class="istek-bas"><span>' + esc(x.baslik) + '</span><button type="button" class="kopyala" data-j="' + j + '" data-k="' + k + '">Kopyala</button></div><pre>' + esc(x.metin) + '</pre></div>';
      }).join('');
    } else if (c.t === 'dal') {
      h = c.dal.map(function (x) { return '<div class="dal"><b>' + x.kosul + '</b><p>' + x.h + '</p></div>'; }).join('');
    }
    var ders = V.dersler[c.d];
    return '<section class="an an-' + c.t + '" data-j="' + j + '"><div class="an-bas"><span class="an-tur">' + ETIKET[c.t] + '</span><span class="an-slayt">' + slaytEtiketi(c) + '</span></div>' + h + '</section>' +
      '';
  }

  // Her dersin anlarını bir kez çiz
  var dersBas = {};
  metin.innerHTML = anlar.map(function (c, j) {
    var bas = '';
    if (!(c.d in dersBas)) { dersBas[c.d] = j; var d = V.dersler[c.d]; bas = '<h2 class="ders-bas" id="ders-' + c.d + '"><span>' + esc(d.no) + '</span>' + esc(d.baslik) + '<small>' + d.sure + ' dk</small></h2>'; }
    return bas + anHTML(c, j);
  }).join('') + '<div class="son-bosluk"></div>';
  var bloklar = Array.prototype.slice.call(metin.querySelectorAll('.an'));

  metin.addEventListener('click', function (e) {
    var b = e.target.closest('.kopyala');
    if (b) {
      var x = anlar[+b.dataset.j].istekler[+b.dataset.k].metin;
      (navigator.clipboard ? navigator.clipboard.writeText(x) : Promise.reject()).then(function () {
        b.textContent = 'Kopyalandı'; setTimeout(function () { b.textContent = 'Kopyala'; }, 1500);
      }, function () { b.textContent = 'Seçip kopyala'; });
      return;
    }
    var a = e.target.closest('.an');
    if (a && !e.target.closest('a, pre')) git(+a.dataset.j);
  });

  function gonder(m) {
    if (sunumPen && !sunumPen.closed) { try { sunumPen.postMessage(m, '*'); return; } catch (e) { /* kanal ile dene */ } }
    if (kanal) kanal.postMessage(m);
  }
  function onizlemeGit(c) {
    try { onizleme.contentWindow.postMessage({ tip: 'git', slayt: c.s, adim: c.a }, '*'); } catch (e) { /* yükleniyor */ }
  }

  function git(j, kaydir) {
    cur = Math.max(0, Math.min(anlar.length - 1, j));
    yaz(ANAHTAR, cur);
    var c = anlar[cur];
    bloklar.forEach(function (b, k) { b.classList.toggle('simdi', k === cur); b.classList.toggle('gecti', k < cur); });
    var el = bloklar[cur];
    if (kaydir !== false) {
      var hedef = el.offsetTop - metin.clientHeight * 0.28;
      metin.scrollTo({ top: Math.max(0, hedef), behavior: 'smooth' });
    }
    sec.value = c.d;
    // Katılımcı ekranı
    gonder({ tip: 'git', slayt: c.s, adim: c.a });
    onizlemeGit(c);
    $('slayt-bilgi').innerHTML = slaytEtiketi(c);
    // Notlar
    var notlar = c.notlar || [];
    $('notlar-kutu').style.display = notlar.length ? '' : 'none';
    $('notlar').innerHTML = notlar.map(function (n) {
      var ad = { sonuc: 'Beklenen sonuç', dikkat: 'Dikkat', hazirlik: 'Ders öncesi hazırlık' }[n.tur] || n.tur;
      return '<div class="not not-' + n.tur + '"><b>' + ad + '</b><div>' + n.html + '</div></div>';
    }).join('');
    // Sıradaki
    var s = anlar[cur + 1];
    if (!s) $('siradaki').innerHTML = '<p>Modülün sonu.</p>';
    else {
      var degis = s.s !== c.s ? '<span class="yeni-slayt">Yeni slayt: ' + s.s + '</span>' : (s.a !== c.a ? '<span class="yeni-adim">Slaytta yeni öğe</span>' : '');
      var ozet = s.t === 'soyle' ? s.h.replace(/<[^>]+>/g, '') : s.t === 'yap' ? 'Uygulama: ' + esc(s.ekran) : s.t === 'dal' ? 'Sonuca göre söyle' : 'Slaytı göster';
      $('siradaki').innerHTML = '<div class="sira-tur">' + ETIKET[s.t] + ' ' + degis + '</div><p>' + (ozet.length > 170 ? ozet.slice(0, 170) + '…' : ozet) + '</p>';
    }
    $('sayac').textContent = (cur + 1) + ' / ' + anlar.length;
    $('ilerleme').style.width = ((cur + 1) / anlar.length * 100) + '%';
    var d = V.dersler[c.d];
    $('hedef').textContent = '/ ' + d.sure + ':00';
    if (sonDers !== c.d) { sonDers = c.d; sureSifirla(); }
  }

  // Sunum penceresi
  function sunumAc() {
    var a = anlar[cur];
    sunumPen = window.open('sunum.html?kumanda#' + a.s + (a.a ? '.' + a.a : ''), 'novarge-sunum-' + V.kod);
    setTimeout(function () { gonder({ tip: 'git', slayt: a.s, adim: a.a }); }, 900);
  }
  function durumGoster() {
    var acik = sunumPen && !sunumPen.closed;
    $('durum').className = 'durum-nokta' + (bagli || acik ? ' bagli' : '');
    $('sunum-ac').title = bagli || acik ? 'Sunum penceresi bağlı' : 'Sunum penceresi açık değil (S)';
  }
  setInterval(durumGoster, 1000);
  function gelen(m) {
    if (!m || typeof m !== 'object') return;
    if (m.tip === 'durum') { bagli = true; durumGoster(); }
    else if (m.tip === 'ileri' || m.tip === 'geri') {
      var simdi = Date.now();
      if (simdi - sonKomut < 120) return;
      sonKomut = simdi;
      if (m.tip === 'ileri') ileri(); else geri();
    }
  }
  window.addEventListener('message', function (e) { if (e.source !== onizleme.contentWindow) gelen(e.data); });
  if (kanal) kanal.onmessage = function (e) { gelen(e.data); };
  if (kanal) kanal.postMessage({ tip: 'selam' });

  function ileri() { if (cur < anlar.length - 1) git(cur + 1); }
  function geri() { if (cur > 0) git(cur - 1); }
  $('ileri').addEventListener('click', ileri);
  $('geri').addEventListener('click', geri);
  $('sunum-ac').addEventListener('click', sunumAc);
  $('karart').addEventListener('click', karart);
  function karart() { karanlik = !karanlik; gonder({ tip: 'karart', acik: karanlik }); $('karart').classList.toggle('aktif', karanlik); }
  document.querySelectorAll('[data-fs]').forEach(function (b) {
    b.addEventListener('click', function () {
      fs = Math.max(22, Math.min(60, fs + 3 * parseInt(b.dataset.fs, 10)));
      document.documentElement.style.setProperty('--fs', fs + 'px'); yaz('konusmaci-fs', fs); git(cur);
    });
  });

  // Ders süresi
  var sonDers = null, sure = 0, calisiyor = false, t0 = 0, sayacZaman = null;
  function sureYaz() { var s = sure + (calisiyor ? (Date.now() - t0) / 1000 : 0); $('sure').textContent = Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0'); }
  function sureSifirla() { sure = 0; if (calisiyor) t0 = Date.now(); sureYaz(); }
  function sureDugme() {
    if (calisiyor) { sure += (Date.now() - t0) / 1000; calisiyor = false; clearInterval(sayacZaman); }
    else { calisiyor = true; t0 = Date.now(); sayacZaman = setInterval(sureYaz, 500); }
    $('sure-dugme').classList.toggle('aktif', calisiyor); sureYaz();
  }
  $('sure-dugme').addEventListener('click', sureDugme);

  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || e.target.tagName === 'SELECT') return;
    var k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'ArrowDown') { e.preventDefault(); ileri(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'ArrowUp' || k === 'Backspace') { e.preventDefault(); geri(); }
    else if (k === 's' || k === 'S') sunumAc();
    else if (k === 'b' || k === 'B' || k === '.') karart();
    else if (k === 't' || k === 'T') sureDugme();
  });

  onizleme.addEventListener('load', function () { onizlemeGit(anlar[cur]); });
  // Önizlemeyi kutuya sığdır
  function olcek() { var w = onizleme.parentNode.clientWidth; onizleme.style.transform = 'scale(' + (w / 1600) + ')'; onizleme.parentNode.style.height = (w * 900 / 1600) + 'px'; }
  window.addEventListener('resize', olcek); olcek();
  git(cur);
  durumGoster();
})();
