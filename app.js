// Spielesammlung: Filter, Suche, "Zuletzt gespielt", Zufallsspiel und Sternenhimmel.
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var cards = Array.prototype.slice.call(document.querySelectorAll('.card'));
  var chips = Array.prototype.slice.call(document.querySelectorAll('.chip'));
  var LAST_KEY = 'spielesammlung-last';
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var filter = 'all';

  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* privater Modus */ } }
  };

  // ---------- Zähler an den Filtern ----------
  function updateCounts() {
    ['all', 'game', 'app'].forEach(function (k) {
      var n = cards.filter(function (c) { return k === 'all' || c.dataset.kind === k; }).length;
      var el = document.querySelector('[data-count="' + k + '"]');
      if (el) el.textContent = n;
    });
  }

  // ---------- Filter + Suche ----------
  function norm(s) {
    return String(s || '').toLowerCase()
      .replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss')
      .normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
  }
  function apply() {
    var q = norm($('search').value);
    var shown = 0;
    cards.forEach(function (c) {
      var hay = norm(c.dataset.search + ' ' + c.querySelector('h2').textContent + ' ' + c.querySelector('p').textContent);
      var ok = (filter === 'all' || c.dataset.kind === filter) && (!q || q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; }));
      c.hidden = !ok;
      if (ok) shown++;
    });
    $('empty').hidden = shown > 0;
    $('emptyTerm').textContent = $('search').value.trim();
    $('resultInfo').textContent = shown === 1 ? '1 Eintrag' : shown + ' Einträge';
  }
  function setFilter(f, focus) {
    filter = f;
    chips.forEach(function (ch) {
      var on = ch.dataset.filter === f;
      ch.setAttribute('aria-checked', String(on));
      ch.tabIndex = on ? 0 : -1;
      if (on && focus) ch.focus();
    });
    apply();
  }
  chips.forEach(function (ch, i) {
    ch.addEventListener('click', function () { setFilter(ch.dataset.filter); });
    ch.addEventListener('keydown', function (e) {
      var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!d) return;
      e.preventDefault();
      setFilter(chips[(i + d + chips.length) % chips.length].dataset.filter, true);
    });
  });
  $('search').addEventListener('input', apply);
  $('search').addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { $('search').value = ''; apply(); }
    if (e.key === 'Enter') { // erstes Ergebnis öffnen
      var first = cards.filter(function (c) { return !c.hidden; })[0];
      var link = first && first.querySelector('[data-play]');
      if (link) link.click();
    }
  });
  $('clearSearch').addEventListener('click', function () { $('search').value = ''; apply(); $('search').focus(); });

  // ---------- Zuletzt gespielt ----------
  function cardById(id) { return cards.filter(function (c) { return c.dataset.id === id; })[0]; }
  function markLast() {
    var last = store.get(LAST_KEY);
    var old = document.querySelector('.last-chip');
    if (old) old.remove();
    var card = last && cardById(last.id);
    if (!card) return;
    var chip = document.createElement('span');
    chip.className = 'last-chip';
    chip.innerHTML = '<svg class="i" aria-hidden="true"><use href="#i-history"/></svg>Zuletzt gespielt';
    card.querySelector('.art').appendChild(chip);
    var btn = $('continueBtn');
    btn.href = last.href;
    $('continueLabel').textContent = card.querySelector('h2').textContent.trim() + ' weiterspielen';
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.card [data-play], .card .play-link, .card a.art');
    if (!a) return;
    store.set(LAST_KEY, { id: a.closest('.card').dataset.id, href: a.href, at: Date.now() });
  });

  // ---------- Zufallsspiel ----------
  $('randomBtn').addEventListener('click', function () {
    if (filter !== 'all' || $('search').value) { $('search').value = ''; setFilter('all'); }
    var pool = cards.filter(function (c) { return c.dataset.kind === 'game' && c.querySelector('[data-play]'); });
    var last = store.get(LAST_KEY);
    if (pool.length > 1 && last) pool = pool.filter(function (c) { return c.dataset.id !== last.id; });
    var pick = pool[Math.floor(Math.random() * pool.length)];
    if (!pick) return;
    pick.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
    pick.classList.remove('highlight'); void pick.offsetWidth; pick.classList.add('highlight');
    pick.querySelector('[data-play]').focus({ preventScroll: true });
  });

  // ---------- App-Symbole: wenn nicht ladbar, ausblenden ----------
  Array.prototype.forEach.call(document.querySelectorAll('.badge-img img'), function (img) {
    var hide = function () { img.parentNode.classList.add('broken'); };
    if (img.complete && img.naturalWidth === 0 && img.getAttribute('src')) hide();
    img.addEventListener('error', hide);
  });

  // ---------- Sternenhimmel ----------
  (function stars() {
    var cv = $('stars');
    var ctx = cv.getContext && cv.getContext('2d');
    if (!ctx) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2), pts = [], w = 0, h = 0, raf = 0;
    function resize() {
      w = window.innerWidth; h = window.innerHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(160, w * h / 9000));
      pts = [];
      for (var i = 0; i < n; i++) {
        pts.push({ x: Math.random() * w, y: Math.random() * h, r: Math.random() * 1.3 + 0.3, p: Math.random() * Math.PI * 2, s: 0.4 + Math.random() * 1.2, hue: Math.random() < 0.15 ? 45 : 250 });
      }
      draw(0);
    }
    function draw(t) {
      ctx.clearRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      for (var i = 0; i < pts.length; i++) {
        var s = pts[i];
        var a = 0.35 + 0.45 * (0.5 + 0.5 * Math.sin(s.p + t * 0.001 * s.s));
        ctx.fillStyle = 'hsla(' + s.hue + ', 100%, 88%, ' + a.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2); ctx.fill();
        if (s.r > 1.35) { ctx.fillStyle = 'hsla(' + s.hue + ', 100%, 80%, ' + (a * 0.15).toFixed(3) + ')'; ctx.beginPath(); ctx.arc(s.x, s.y, s.r * 4, 0, Math.PI * 2); ctx.fill(); }
      }
    }
    function loop(t) { draw(t); raf = requestAnimationFrame(loop); }
    resize();
    window.addEventListener('resize', function () { cancelAnimationFrame(raf); resize(); if (!reduceMotion) raf = requestAnimationFrame(loop); });
    document.addEventListener('visibilitychange', function () { cancelAnimationFrame(raf); if (!document.hidden && !reduceMotion) raf = requestAnimationFrame(loop); });
    if (!reduceMotion) raf = requestAnimationFrame(loop);
  })();

  updateCounts();
  setFilter('all');
  markLast();
  window.addEventListener('pageshow', markLast); // nach "Zurück" aus einem Spiel aktualisieren
})();
