// Çekim kılavuzu: yazı boyutu, tema, kopyalama, kontrol listesi ve içindekiler takibi
(function () {
  var root = document.documentElement;
  function oku(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function yaz(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }

  // Yazı boyutu
  var fs = parseInt(oku('kilavuz-fs') || '19', 10);
  function fsUygula() { root.style.setProperty('--fs', fs + 'px'); }
  fsUygula();
  document.querySelectorAll('[data-fs]').forEach(function (b) {
    b.addEventListener('click', function () {
      fs = Math.max(15, Math.min(30, fs + parseInt(b.getAttribute('data-fs'), 10)));
      fsUygula(); yaz('kilavuz-fs', String(fs));
    });
  });

  // Tema
  var tema = oku('kilavuz-tema');
  if (tema) root.setAttribute('data-theme', tema);
  var temaBtn = document.getElementById('tema');
  if (temaBtn) temaBtn.addEventListener('click', function () {
    var koyu = root.getAttribute('data-theme') === 'dark' ||
      (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var yeni = koyu ? 'light' : 'dark';
    root.setAttribute('data-theme', yeni); yaz('kilavuz-tema', yeni);
  });

  // Kopyala düğmeleri
  document.querySelectorAll('.istek').forEach(function (kutu) {
    var btn = kutu.querySelector('.kopyala'); var pre = kutu.querySelector('pre');
    if (!btn || !pre) return;
    btn.addEventListener('click', function () {
      var metin = pre.innerText;
      function bitti() { btn.textContent = 'Kopyalandı'; btn.classList.add('tamam');
        setTimeout(function () { btn.textContent = 'Kopyala'; btn.classList.remove('tamam'); }, 1600); }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(metin).then(bitti, function () { yedek(); });
      } else { yedek(); }
      function yedek() {
        var t = document.createElement('textarea'); t.value = metin; document.body.appendChild(t);
        t.select(); try { document.execCommand('copy'); bitti(); } catch (e) {} document.body.removeChild(t);
      }
    });
  });

  // Kontrol listeleri (tarayıcıda hatırlanır)
  var sayfa = location.pathname;
  document.querySelectorAll('.kontrol-listesi input[type=checkbox]').forEach(function (cb, i) {
    var anahtar = 'kl:' + sayfa + ':' + (cb.getAttribute('data-k') || i);
    if (oku(anahtar) === '1') cb.checked = true;
    cb.addEventListener('change', function () { yaz(anahtar, cb.checked ? '1' : '0'); });
  });
  var sifirla = document.getElementById('listeyi-sifirla');
  if (sifirla) sifirla.addEventListener('click', function () {
    document.querySelectorAll('.kontrol-listesi input[type=checkbox]').forEach(function (cb, i) {
      cb.checked = false; yaz('kl:' + sayfa + ':' + (cb.getAttribute('data-k') || i), '0');
    });
  });

  // İçindekiler: aktif dersi işaretle
  var linkler = {};
  document.querySelectorAll('.yan a[href^="#"]').forEach(function (a) { linkler[a.getAttribute('href').slice(1)] = a; });
  if ('IntersectionObserver' in window) {
    var gozcu = new IntersectionObserver(function (girdiler) {
      girdiler.forEach(function (g) {
        if (g.isIntersecting) {
          Object.keys(linkler).forEach(function (k) { linkler[k].classList.remove('aktif'); });
          var a = linkler[g.target.id]; if (a) a.classList.add('aktif');
        }
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    document.querySelectorAll('.ders').forEach(function (s) { gozcu.observe(s); });
  }
})();
