// Sunum motoru: slaytlar ve slayt içindeki adımlar (öğeler sırayla gelir), hareketli girişler,
// istek kutusunda yazı efekti, konuşmacı ekranıyla eş zamanlama.
// Adres: #7 → 7. slayt, #7.2 → 7. slaytın 2. adımı. ?onizleme → hareketsiz önizleme, ?kumanda → konuşmacı ekranı yönetir.
(function () {
  var sahne = document.getElementById('sahne');
  var slaytlar = Array.prototype.slice.call(document.querySelectorAll('.slayt'));
  var sayac = document.getElementById('sayac');
  if (!slaytlar.length) return;
  var arama = location.search || '';
  var onizleme = /onizleme/.test(arama);
  var hareketYok = onizleme || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  if (onizleme) document.body.classList.add('onizleme');
  var i = 0, adim = 0, kumandaVar = false, yaziZaman = null;
  var kodu = (location.pathname.match(/\/(m\d\d)\//) || [])[1] || 'sunum';
  var kanal = null;
  try { kanal = new BroadcastChannel('novarge-' + kodu); } catch (e) { kanal = null; }

  function n(s) { return parseInt(slaytlar[s].getAttribute('data-n') || '0', 10); }
  function olcekle() {
    var k = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    sahne.style.transform = 'translate(-50%, -50%) scale(' + k + ')';
  }
  function hashOku() {
    var m = (location.hash || '').replace('#', '').split('.');
    var s = parseInt(m[0], 10), a = parseInt(m[1], 10);
    return { s: isNaN(s) ? 0 : s - 1, a: isNaN(a) ? 0 : a };
  }

  // Slayttaki öğeleri adıma göre göster
  function adimUygula(sl, k) {
    sl.querySelectorAll('[data-adim]').forEach(function (el) {
      var g = parseInt(el.getAttribute('data-adim'), 10) <= k;
      el.classList.toggle('gorunur', g);
    });
  }

  // İstek kutusunda yazıyor gibi göster
  function yaziEfekti(sl) {
    clearInterval(yaziZaman);
    var p = sl.querySelector('.istek-govde p');
    if (!p) return;
    var gonder = sl.querySelector('.gonder');
    if (!p.dataset.asil) p.dataset.asil = p.innerHTML;
    var asil = p.dataset.asil;
    if (hareketYok) { p.innerHTML = asil; if (gonder) gonder.classList.add('hazir'); return; }
    var parca = asil.match(/<[^>]+>|&[a-z#0-9]+;|[\s\S]/gi) || [];
    var adet = 0, hiz = Math.max(1, Math.ceil(parca.length / 110));
    if (gonder) gonder.classList.remove('hazir');
    // Kutunun son yüksekliğini baştan ayır: yazarken kutu büyüyüp kaymasın
    p.style.minHeight = '';
    p.innerHTML = asil;
    p.style.minHeight = p.offsetHeight + 'px';
    p.innerHTML = '<span class="imlec"></span>';
    setTimeout(function () {
      yaziZaman = setInterval(function () {
        adet = Math.min(parca.length, adet + hiz);
        p.innerHTML = parca.slice(0, adet).join('') + (adet < parca.length ? '<span class="imlec"></span>' : '');
        if (adet >= parca.length) { clearInterval(yaziZaman); if (gonder) gonder.classList.add('hazir'); }
      }, 22);
    }, 450);
  }

  // Büyük cümleyi kelime kelime göster
  function kelimele(sl) {
    var hedef = sl.querySelector('.alinti-metin');
    if (!hedef || hedef.dataset.kelime) return;
    hedef.dataset.kelime = '1';
    var sira = 0;
    (function gez(dugum) {
      Array.prototype.slice.call(dugum.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var parca = c.textContent.split(/(\s+)/);
          var frag = document.createDocumentFragment();
          parca.forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            var sp = document.createElement('span'); sp.className = 'kelime'; sp.style.setProperty('--i', sira++); sp.textContent = w;
            frag.appendChild(sp);
          });
          c.parentNode.replaceChild(frag, c);
        } else if (c.nodeType === 1 && c.tagName !== 'BR') { gez(c); }
      });
    })(hedef);
    hedef.style.setProperty('--son', sira);
  }

  // Yüzdeleri sayarak artır
  function say(sl) {
    sl.querySelectorAll('.cubuk .yuzde').forEach(function (el, j) {
      if (!el.dataset.hedef) el.dataset.hedef = el.textContent.replace(/\D/g, '');
      var h = parseInt(el.dataset.hedef, 10);
      if (hareketYok || isNaN(h)) { el.textContent = '%' + h; return; }
      var t0 = null;
      el.textContent = '%0';
      function kare(t) {
        if (!t0) t0 = t + 300 + j * 150;
        var o = Math.max(0, Math.min(1, (t - t0) / 1200));
        el.textContent = '%' + Math.round(h * (1 - Math.pow(1 - o, 3)));
        if (o < 1) requestAnimationFrame(kare);
      }
      requestAnimationFrame(kare);
    });
  }

  function durumYay() {
    var m = { tip: 'durum', slayt: i + 1, adim: adim };
    if (window.opener) { try { window.opener.postMessage(m, '*'); } catch (e) {} }
    if (kanal) kanal.postMessage(m);
  }

  function git(s, k, adresiGuncelle) {
    s = Math.max(0, Math.min(slaytlar.length - 1, s));
    k = Math.max(0, Math.min(n(s), k || 0));
    var yeniSlayt = s !== i || !slaytlar[s].classList.contains('aktif');
    if (yeniSlayt) {
      slaytlar[i].classList.remove('aktif');
      i = s;
      kelimele(slaytlar[i]);
      slaytlar[i].classList.add('aktif');
      yaziEfekti(slaytlar[i]);
      say(slaytlar[i]);
    }
    adim = k;
    adimUygula(slaytlar[i], adim);
    if (sayac) sayac.textContent = (i + 1) + ' / ' + slaytlar.length + (n(i) ? ' · ' + adim + '/' + n(i) : '');
    document.title = document.title.replace(/ · \d+(\.\d+)?$/, '') + ' · ' + (i + 1);
    if (adresiGuncelle !== false && !onizleme) {
      var h = '#' + (i + 1) + (adim ? '.' + adim : '');
      try { history.replaceState(null, '', h); } catch (e) { /* dosyadan açılınca olabilir */ }
    }
    if (!onizleme) durumYay();
  }
  function ileriYerel() {
    if (adim < n(i)) git(i, adim + 1);
    else if (i < slaytlar.length - 1) git(i + 1, 0);
  }
  function geriYerel() {
    if (adim > 0) git(i, adim - 1);
    else if (i > 0) git(i - 1, n(i - 1));
  }
  function kumandaya(tip) {
    var m = { tip: tip };
    if (window.opener && !window.opener.closed) { try { window.opener.postMessage(m, '*'); return; } catch (e) { /* kanal ile dene */ } }
    if (kanal) kanal.postMessage(m);
  }
  function ileri() { if (kumandaVar) kumandaya('ileri'); else ileriYerel(); }
  function geri() { if (kumandaVar) kumandaya('geri'); else geriYerel(); }
  function tamEkran() {
    if (!document.fullscreenElement) { (document.documentElement.requestFullscreen || function () {}).call(document.documentElement); }
    else if (document.exitFullscreen) { document.exitFullscreen(); }
  }

  // Konuşmacı ekranından gelen komutlar
  function mesaj(veri) {
    if (!veri || typeof veri !== 'object') return;
    if (veri.tip === 'git') { kumandaVar = !onizleme; document.body.classList.add('kumandali'); git((veri.slayt || 1) - 1, veri.adim || 0); }
    else if (veri.tip === 'karart') { document.body.classList.toggle('karanlik', !!veri.acik); }
    else if (veri.tip === 'selam') { durumYay(); }
  }
  window.addEventListener('message', function (e) { mesaj(e.data); });
  if (kanal && !onizleme) kanal.onmessage = function (e) { mesaj(e.data); };

  window.addEventListener('resize', olcekle);
  window.addEventListener('hashchange', function () { var h = hashOku(); git(h.s, h.a, false); });
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey || onizleme) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'ArrowDown') { e.preventDefault(); ileri(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'ArrowUp' || k === 'Backspace') { e.preventDefault(); geri(); }
    else if (k === 'Home' && !kumandaVar) { git(0, 0); }
    else if (k === 'End' && !kumandaVar) { git(slaytlar.length - 1, n(slaytlar.length - 1)); }
    else if (k === 'f' || k === 'F') { tamEkran(); }
    else if (k === 'b' || k === 'B' || k === '.') { document.body.classList.toggle('karanlik'); }
  });
  sahne.addEventListener('click', function (e) {
    if (onizleme || e.target.closest('a, button, video')) return;
    var x = e.clientX / window.innerWidth;
    if (x < 0.25) geri(); else ileri();
  });
  var dokunX = null;
  sahne.addEventListener('touchstart', function (e) { dokunX = e.touches[0].clientX; }, { passive: true });
  sahne.addEventListener('touchend', function (e) {
    if (dokunX === null) return;
    var fark = e.changedTouches[0].clientX - dokunX;
    if (Math.abs(fark) > 40) { if (fark < 0) ileri(); else geri(); }
    dokunX = null;
  });

  var dugmeler = { 'onceki': geri, 'sonraki': ileri, 'tam-ekran': tamEkran };
  Object.keys(dugmeler).forEach(function (id) {
    var b = document.getElementById(id);
    if (b) b.addEventListener('click', function (e) { e.stopPropagation(); dugmeler[id](); });
  });

  // Fare durunca denetim çubuğunu ve imleci gizle
  var zaman;
  function hareket() {
    document.body.classList.remove('imlec-gizli');
    clearTimeout(zaman);
    zaman = setTimeout(function () { document.body.classList.add('imlec-gizli'); }, 2200);
  }
  if (!onizleme) { document.addEventListener('mousemove', hareket); hareket(); }

  // Örnek görsel klasöründe dosya yoksa boş çerçeve göster
  document.querySelectorAll('.cerceve img, .cerceve video').forEach(function (m) {
    m.addEventListener('error', function () { m.parentNode.classList.add('bos'); m.remove(); });
  });

  olcekle();
  slaytlar.forEach(function (s) { s.classList.remove('aktif'); });
  var h = hashOku();
  git(h.s, h.a, false);
  if (/kumanda/.test(arama)) durumYay();
})();
