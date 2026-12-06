(function () {
  (function () {
  // Animasi ketik judul hero secara infinite
  var typedTarget = document.getElementById('typed-hero');
  if (typedTarget) {
    var phrases = [
      'I build, develop and learn.',
      'I craft web, apps & AI.',
      'I explore data & design.'
    ];

    var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      typedTarget.textContent = phrases[0];
    } else {
      var phraseIndex = 0;
      var charIndex = 0;
      var isDeleting = false;

      var typeSpeed = 85;
      var deleteSpeed = 45;
      var pauseAfterType = 1600;
      var pauseAfterDelete = 350;

      function runTyping() {
        var current = phrases[phraseIndex];

        if (!isDeleting) {
          charIndex++;
          typedTarget.textContent = current.slice(0, charIndex);

          if (charIndex === current.length) {
            isDeleting = true;
            setTimeout(runTyping, pauseAfterType);
            return;
          }
          setTimeout(runTyping, typeSpeed);
        } else {
          charIndex--;
          typedTarget.textContent = current.slice(0, charIndex);

          if (charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            setTimeout(runTyping, pauseAfterDelete);
            return;
          }
          setTimeout(runTyping, deleteSpeed);
        }
      }

      runTyping();
    }
  }

  // Buka-tutup detail proyek
  document.querySelectorAll('.row').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!open));
      var panel = document.getElementById(btn.getAttribute('aria-controls'));
      if (panel) panel.classList.toggle('open', !open);
    });
  });

  // Saring proyek berdasarkan kategori
  var filters = document.querySelectorAll('[data-filter]');
  var items = document.querySelectorAll('.project');
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      var cat = f.dataset.filter;
      filters.forEach(function (b) { b.setAttribute('aria-pressed', String(b === f)); });
      items.forEach(function (li) {
        li.hidden = cat !== 'all' && (!li.dataset.cat || li.dataset.cat.indexOf(cat) === -1);
      });
    });
  });

  // Salin email dengan konfirmasi
  var toast = document.getElementById('toast');
  var copyBtn = document.getElementById('copy');
  var mailEl = document.getElementById('mail');
  var timer;

  function say(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(timer);
    timer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }

  if (copyBtn && mailEl) {
    copyBtn.addEventListener('click', function () {
      var text = mailEl.textContent.trim();
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(
          function () { say('Email copied'); },
          function () { say('Failed copy, please type manually'); }
        );
      } else {
        var t = document.createElement('textarea');
        t.value = text;
        document.body.appendChild(t);
        t.select();
        try {
          document.execCommand('copy');
          say('Email copied');
        } catch (e) {
          say('Failed copy, please type manually');
        }
        document.body.removeChild(t);
      }
    });
  }

  var yearEl = document.getElementById('year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();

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
