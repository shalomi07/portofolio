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

      var runTyping = function () {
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
      };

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


// ===== Simulasi Pushdown Automata untuk L = {a^n b^n | n >= 0} =====
(function () {
  var $ = function (id) { return document.getElementById(id); };
  if (!$('pda-sim')) return; // halaman ini tidak memuat simulasi PDA

  var EPS = '\u03B5';
  var Z = 'Z\u2080';

  // Fungsi transisi delta, sama persis dengan tabel di halaman.
  // push ditulis dari puncak ke dasar; push kosong berarti pop.
  var RULES = [
    { no: 1, from: 'q0', read: 'a', top: Z,   to: 'q0', push: ['A', Z] },
    { no: 2, from: 'q0', read: 'a', top: 'A', to: 'q0', push: ['A', 'A'] },
    { no: 3, from: 'q0', read: 'b', top: 'A', to: 'q1', push: [] },
    { no: 4, from: 'q1', read: 'b', top: 'A', to: 'q1', push: [] },
    { no: 5, from: 'q1', read: EPS, top: Z,   to: 'q2', push: [Z] },
    { no: 6, from: 'q0', read: EPS, top: Z,   to: 'q2', push: [Z] }
  ];
  var FINAL = ['q2'];

  // Mengubah q0 menjadi q dengan angka subskrip
  function sub(q) {
    return q.replace(/\d/g, function (d) { return String.fromCharCode(0x2080 + Number(d)); });
  }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function findRule(state, read, top) {
    for (var i = 0; i < RULES.length; i++) {
      var r = RULES[i];
      if (r.from === state && r.read === read && r.top === top) return r;
    }
    return null;
  }

  // Menjalankan PDA dan mencatat setiap konfigurasi
  function simulate(input) {
    var w = input.replace(/\s+/g, '');
    for (var k = 0; k < w.length; k++) {
      if (w[k] !== 'a' && w[k] !== 'b') {
        return { configs: [], ok: false, msg: 'Simbol "' + w[k] + '" bukan anggota alfabet {a, b}.' };
      }
    }

    var state = 'q0', pos = 0, stack = [Z];
    var configs = [{ state: state, rest: w, stack: stack.slice(), rule: null }];

    for (var guard = 0; guard < 1000; guard++) {
      var top = stack[0];
      var rule = null;

      // Utamakan transisi yang membaca masukan, baru transisi epsilon
      if (pos < w.length) rule = findRule(state, w[pos], top);
      if (!rule) rule = findRule(state, EPS, top);
      if (!rule) break;

      stack.shift();                      // ambil puncak stack
      stack = rule.push.concat(stack);    // ganti dengan untai baru
      if (rule.read !== EPS) pos++;
      state = rule.to;
      configs.push({ state: state, rest: w.slice(pos), stack: stack.slice(), rule: rule });

      if (FINAL.indexOf(state) >= 0) break;
    }

    var ok = FINAL.indexOf(state) >= 0 && pos === w.length;
    var msg;
    if (ok) {
      msg = 'Diterima: masukan habis dan mesin berada di state penerima ' + sub(state) + '.';
    } else if (pos < w.length) {
      msg = 'Ditolak: masih ada sisa masukan "' + w.slice(pos) + '", tetapi tidak ada transisi yang dapat dipakai.';
    } else {
      msg = 'Ditolak: masukan sudah habis, tetapi mesin berhenti di ' + sub(state) +
            ' dengan isi stack ' + stack.join('') + ' (bukan state penerima).';
    }
    return { configs: configs, ok: ok, msg: msg };
  }

  function fmtConfig(c) {
    return '(' + sub(c.state) + ', ' + (c.rest || EPS) + ', ' + c.stack.join('') + ')';
  }

  var res = null, shown = 0;

  function clearHighlight() {
    for (var i = 1; i <= RULES.length; i++) {
      var row = $('pda-r' + i);
      if (row) row.classList.remove('active');
    }
  }

  function renderStack(c) {
    var html = '';
    for (var i = 0; i < c.stack.length; i++) {
      html += '<div class="cell' + (i === 0 ? ' top' : '') + '">' + esc(c.stack[i]) + '</div>';
    }
    $('pda-stack').innerHTML = html;
    $('pda-state').textContent = 'State: ' + sub(c.state);
  }

  function render() {
    clearHighlight();

    var body = '';
    for (var i = 0; i < shown; i++) {
      var c = res.configs[i];
      body += '<tr' + (i === shown - 1 ? ' class="last"' : '') + '>' +
              '<td>' + (i + 1) + '</td>' +
              '<td>' + (i === 0 ? '' : '\u22A2 ') + esc(fmtConfig(c)) + '</td>' +
              '<td>' + (c.rule ? 'transisi (' + c.rule.no + ')' : 'konfigurasi awal') + '</td></tr>';
    }
    $('pda-body').innerHTML = body;

    if (shown > 0) {
      var cur = res.configs[shown - 1];
      renderStack(cur);
      if (cur.rule) $('pda-r' + cur.rule.no).classList.add('active');
    } else {
      $('pda-stack').innerHTML = '';
      $('pda-state').textContent = '';
    }

    if (shown === res.configs.length) {
      $('pda-msg').innerHTML = '<span class="' + (res.ok ? 'ok' : 'err') + '">' + esc(res.msg) + '</span>';
    } else {
      $('pda-msg').textContent = 'Langkah ' + shown + ' dari ' + res.configs.length;
    }
  }

  function reset() {
    res = null; shown = 0;
    clearHighlight();
    $('pda-body').innerHTML = '';
    $('pda-stack').innerHTML = '';
    $('pda-state').textContent = '';
    $('pda-msg').textContent = '';
  }

  $('pda-run').onclick = function () {
    res = simulate($('pda-in').value);
    shown = res.configs.length;
    render();
  };
  $('pda-step').onclick = function () {
    if (!res) { res = simulate($('pda-in').value); shown = 0; }
    if (shown < res.configs.length) shown++;
    render();
  };
  $('pda-reset').onclick = reset;
  $('pda-in').oninput = reset;
})();