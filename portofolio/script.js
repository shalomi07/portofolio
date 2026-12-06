(function () {
  // Buka-tutup detail proyek
  document.querySelectorAll('.row').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      document.getElementById(btn.getAttribute('aria-controls')).classList.toggle('open', !open);
    });
  });

  // Saring proyek berdasarkan kategori
  var filters = document.querySelectorAll('[data-filter]');
  var items = document.querySelectorAll('.project');
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      var cat = f.dataset.filter;
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === f)); });
      items.forEach(function (li) { li.hidden = cat !== 'all' && li.dataset.cat.indexOf(cat) === -1; });
    });
  });

  // Salin email dengan konfirmasi
  var toast = document.getElementById('toast'), timer;
  function say(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  document.getElementById('copy').addEventListener('click', function () {
    var text = document.getElementById('mail').textContent.trim();
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { say('Email disalin'); }, function () { say('Gagal menyalin, salin manual ya'); });
    } else {
      var t = document.createElement('textarea');
      t.value = text; document.body.appendChild(t); t.select();
      try { document.execCommand('copy'); say('Email disalin'); } catch (e) { say('Gagal menyalin, salin manual ya'); }
      document.body.removeChild(t);
    }
  });

  document.getElementById('year').textContent = new Date().getFullYear();
})();
