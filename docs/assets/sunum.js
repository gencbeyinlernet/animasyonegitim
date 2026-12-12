// Sunum motoru: ok tuşları, boşluk, tıklama, kaydırma; #numara ile slayta gitme
(function () {
  var sahne = document.getElementById('sahne');
  var slaytlar = Array.prototype.slice.call(document.querySelectorAll('.slayt'));
  var sayac = document.getElementById('sayac');
  var i = 0;
  if (!slaytlar.length) return;

  function olcekle() {
    var k = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
    sahne.style.transform = 'translate(-50%, -50%) scale(' + k + ')';
  }
  function hashNo() {
    var n = parseInt((location.hash || '').replace('#', ''), 10);
    return isNaN(n) ? 1 : n;
  }
  function git(n, adresiGuncelle) {
    n = Math.max(0, Math.min(slaytlar.length - 1, n));
    slaytlar[i].classList.remove('aktif');
    i = n;
    slaytlar[i].classList.add('aktif');
    if (sayac) sayac.textContent = (i + 1) + ' / ' + slaytlar.length;
    document.title = document.title.replace(/ · \d+$/, '') + ' · ' + (i + 1);
    if (adresiGuncelle !== false) {
      try { history.replaceState(null, '', '#' + (i + 1)); } catch (e) { location.hash = '#' + (i + 1); }
    }
  }
  function ileri() { git(i + 1); }
  function geri() { git(i - 1); }
  function tamEkran() {
    if (!document.fullscreenElement) { (document.documentElement.requestFullscreen || function () {}).call(document.documentElement); }
    else if (document.exitFullscreen) { document.exitFullscreen(); }
  }

  window.addEventListener('resize', olcekle);
  window.addEventListener('hashchange', function () { git(hashNo() - 1, false); });
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    var k = e.key;
    if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'ArrowDown') { e.preventDefault(); ileri(); }
    else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'ArrowUp' || k === 'Backspace') { e.preventDefault(); geri(); }
    else if (k === 'Home') { git(0); }
    else if (k === 'End') { git(slaytlar.length - 1); }
    else if (k === 'f' || k === 'F') { tamEkran(); }
    else if (k === 'b' || k === 'B' || k === '.') { document.body.classList.toggle('karanlik'); }
  });
  sahne.addEventListener('click', function (e) {
    if (e.target.closest('a, button, video')) return;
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
  document.addEventListener('mousemove', hareket);
  hareket();

  // Örnek görsel klasöründe dosya yoksa boş çerçeve göster
  document.querySelectorAll('.cerceve img, .cerceve video').forEach(function (m) {
    m.addEventListener('error', function () { m.parentNode.classList.add('bos'); m.remove(); });
  });

  olcekle();
  slaytlar[0].classList.remove('aktif');
  git(hashNo() - 1, false);
})();
