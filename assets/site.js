(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var each = function (sel, fn) { Array.prototype.forEach.call(document.querySelectorAll(sel), fn); };

  /* ---------- WhatsApp links ----------
     Each page names its message in <body data-wa="...">, so every lead says
     which page it came from. #ctaPricing always asks about price. */
  var WA = '573178878200';
  var MSGS = {
    general: 'Hola Juan, vi la página de Automa y quiero automatizar un proceso de mi negocio.',
    asesoria: 'Hola Juan, quiero información sobre la asesoría de Automa.',
    soluciones: 'Hola Juan, vi las soluciones de Automa y quiero automatizar un proceso de mi negocio.',
    casos: 'Hola Juan, vi los casos de Automa y quiero algo así para mi negocio.',
    precios: 'Hola Juan, quiero saber cuánto costaría automatizar un proceso de mi negocio.',
    diagnostico: 'Hola Juan, quiero un diagnóstico para mi negocio.',
    acompanamiento: 'Hola Juan, quiero información sobre el acompañamiento con IA.'
  };
  var MSG_PAGE = MSGS[document.body.getAttribute('data-wa')] || MSGS.general;
  var waUrl = function (t) { return 'https://wa.me/' + WA + '?text=' + encodeURIComponent(t); };

  // A link can ask for its own message with data-wa-msg (e.g. the Asesoría formats).
  each('.js-wa', function (a) { a.href = waUrl(MSGS[a.getAttribute('data-wa-msg')] || MSG_PAGE); });
  var ctaPricing = document.getElementById('ctaPricing');
  if (ctaPricing) ctaPricing.href = waUrl(MSGS.precios);
  var ctaContact = document.getElementById('ctaContact');
  if (ctaContact) ctaContact.href = waUrl(MSG_PAGE);

  /* ---------- Navbar ---------- */
  var nav = document.getElementById('nav');
  var onScroll = function () {
    var scrolled = window.scrollY > 24;
    nav.classList.toggle('scrolled', scrolled);
    document.documentElement.classList.toggle('nav-condensed', scrolled);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var burger = document.getElementById('burger');
  var panel = document.getElementById('mobilePanel');
  var menuOpen = false;

  function focusables() { return Array.prototype.slice.call(panel.querySelectorAll('a[href], button:not([disabled])')); }
  function setMenu(open) {
    menuOpen = open;
    panel.classList.toggle('open', open);
    burger.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    document.body.classList.toggle('menu-open', open);
    if (open) { var f = focusables(); if (f.length) f[0].focus(); } else { burger.focus(); }
    updateWa();
  }
  burger.addEventListener('click', function () { setMenu(!menuOpen); });
  panel.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (!menuOpen) return;
    if (e.key === 'Escape') { setMenu(false); return; }
    if (e.key !== 'Tab') return;
    var f = focusables(); if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.addEventListener('resize', function () { if (menuOpen && window.innerWidth >= 1024) setMenu(false); });

  /* ---------- Reveal on scroll (progressive enhancement) ----------
     Content is visible without JS. Here, blocks already on screen are marked
     shown, the rest get the hidden state and fade in when they enter. If the
     observer never reports (odd in-app WebViews), everything is shown. */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  var revealAll = function () { revealEls.forEach(function (el) { el.classList.add('in'); }); };
  if ('IntersectionObserver' in window && !reduceMotion) {
    var ioAlive = false;
    var revealObs = new IntersectionObserver(function (entries, obs) {
      ioAlive = true;
      // Blocks that enter together fade in 60ms apart. The delay is removed
      // afterwards so it never slows down hover transitions.
      var n = 0;
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        el.style.transitionDelay = Math.min(n++, 4) * 60 + 'ms';
        setTimeout(function () { el.style.transitionDelay = ''; }, 700);
        el.classList.add('in');
        obs.unobserve(el);
      });
    }, { threshold: 0.05, rootMargin: '0px 0px -10% 0px' });
    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
      else revealObs.observe(el);
    });
    document.documentElement.classList.add('reveal-on');
    setTimeout(function () { if (!ioAlive) revealAll(); }, 1500);
  }

  /* ---------- Motion core ----------
     Every animated component is marked data-motion="name" and
     data-motion-kind="loop | once | hover | scroll".
     Loops run only while on screen, with the tab visible and not paused by the
     visitor (pause button, remembered for the session). "Once" demos play when
     they come into view and then hold their final state
     (data-motion-state="final"). With reduced motion everything starts final. */
  var Motion = (function () {
    var KEY = 'automa-motion-paused';
    var paused = false;
    try { paused = sessionStorage.getItem(KEY) === '1'; } catch (e) {}
    // Budget: at most two autonomous animations on screen. A low-priority loop
    // (the aurora) waits while two others (loops or demos) are running.
    var loops = [], busy = 0;
    var sync = function (l) {
      var others = busy;
      loops.forEach(function (x) { if (x !== l && x.on) others++; });
      var run = l.visible && !document.hidden && !paused && !reduceMotion && (!l.low || others < 2);
      if (run !== l.on) { l.on = run; if (run) l.play(); else l.pause(); }
    };
    var syncAll = function () {
      loops.forEach(function (l) { if (!l.low) sync(l); });
      loops.forEach(function (l) { if (l.low) sync(l); });
    };
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { var l = en.target.__loop; if (l) l.visible = en.isIntersecting; });
      syncAll();
    }) : null;
    document.addEventListener('visibilitychange', syncAll);
    var finalState = function (el) { el.setAttribute('data-motion-state', 'final'); };
    var api = {
      reduced: reduceMotion,
      isPaused: function () { return paused; },
      setPaused: function (p) {
        paused = !!p;
        try { sessionStorage.setItem(KEY, paused ? '1' : '0'); } catch (e) {}
        syncAll();
      },
      // A continuous loop on el: play() / pause() are called as visibility and state change.
      loop: function (el, play, pause, low) {
        var l = { el: el, play: play, pause: pause, visible: !io, on: false, low: !!low };
        el.__loop = l; loops.push(l);
        if (reduceMotion) { finalState(el); return l; }
        if (io) io.observe(el); else sync(l);
        return l;
      },
      // A one-shot demo: run(done) once el is visible enough; done() marks the final state.
      once: function (el, run, threshold) {
        if (reduceMotion || !('IntersectionObserver' in window)) { finalState(el); return; }
        var obs = new IntersectionObserver(function (entries) {
          if (!entries[0].isIntersecting) return;
          obs.disconnect();
          api.play(el, run);
        }, { threshold: threshold || 0.5 });
        obs.observe(el);
      },
      // Play a demo now (first view or a replay). run(done) calls done() at its end;
      // a replay ends the previous run first (el.__end).
      play: function (el, run) {
        if (el.__end) el.__end();
        if (reduceMotion) { finalState(el); return; }
        var ended = false;
        busy++; el.setAttribute('data-motion-state', 'playing'); syncAll();
        el.__end = function () {
          if (ended) return;
          ended = true; el.__end = null;
          busy = Math.max(0, busy - 1); finalState(el); syncAll();
        };
        run(el.__end);
      },
      final: finalState,
      // Animate with the Web Animations API; resolves with the animation (null when unsupported).
      anim: function (el, frames, opts, pseudo) {
        if (!el || !el.animate) return null;
        if (pseudo) opts.pseudoElement = pseudo;
        return el.animate(frames, opts);
      }
    };
    return api;
  })();

  // Points along an SVG path, as translate() keyframes (transform-only motion along a curve).
  var pathFrames = function (p, n) {
    var L = p.getTotalLength(), out = [];
    for (var k = 0; k <= n; k++) { var pt = p.getPointAtLength(L * k / n); out.push({ transform: 'translate(' + pt.x.toFixed(1) + 'px,' + pt.y.toFixed(1) + 'px)' }); }
    return out;
  };
  var SVGNS = 'http://www.w3.org/2000/svg';
  var svgEl = function (tag, attrs, parent) {
    var e = document.createElementNS(SVGNS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };
  var debounce = function (fn, ms) { var t; return function () { clearTimeout(t); t = setTimeout(fn, ms); }; };

  /* ---------- Aurora behind the page header ---------- */
  var aurora = document.querySelector('.aurora');
  if (aurora) {
    Motion.loop(aurora,
      function () { aurora.classList.remove('is-paused'); },
      function () { aurora.classList.add('is-paused'); }, true);
  }

  /* ---------- Hero activity feed (home) ----------
     The flow below drives it: feed.tick() runs when an event reaches the card. */
  var feed = null;
  var feedList = document.getElementById('feedList');
  var feedCard = document.getElementById('feedCard');
  if (feedList && feedCard) {
    var ICONS = {
      whatsapp: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
      calendar: '<rect x="3" y="4" width="18" height="18" rx="2.5"/><path d="M16 2v4M8 2v4M3 10h18"/>',
      bell: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
      receipt: '<path d="M5 2h14v20l-2.3-1.6-2.4 1.6-2.3-1.6L9.7 22l-2.4-1.6L5 22z"/><path d="M9 7h6M9 11h6M9 15h4"/>',
      user: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
      chart: '<path d="M22 7l-8.5 8.5-4-4L2 19"/><path d="M16 7h6v6"/>',
      handoff: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>'
    };
    var EVENTS = [
      ['whatsapp', 'Pedido confirmado y enviado a cocina'],
      ['calendar', 'Cita agendada para el jueves, 10:00 a. m.'],
      ['bell', 'Recordatorios de mañana enviados'],
      ['receipt', 'Comprobante de pago verificado'],
      ['user', 'Cliente sin respuesta contactado de nuevo'],
      ['chart', 'Reporte del día enviado al gerente'],
      ['handoff', 'Conversación pasada a una persona del equipo']
    ];
    var TIMES = ['ahora', 'hace 1 min', 'hace 4 min', 'hace 9 min'];
    var cursor = 0;

    var rowInner = function (ev) {
      return '<span class="tile" aria-hidden="true"><svg viewBox="0 0 24 24">' + ICONS[ev[0]] + '</svg></span>' +
        '<span class="feed-text">' + ev[1] + '</span>' +
        '<span class="feed-time"></span>';
    };
    var makeRow = function (ev) {
      var item = document.createElement('div');
      item.className = 'feed-item';
      item.innerHTML = '<div><div class="feed-row">' + rowInner(ev) + '</div></div>';
      return item;
    };
    var stampTimes = function () {
      Array.prototype.forEach.call(feedList.querySelectorAll('.feed-item'), function (it, i) {
        var t = it.querySelector('.feed-time');
        if (t) t.textContent = TIMES[i] || '';
      });
    };
    cursor = feedList.querySelectorAll('.feed-item').length;

    // Desktop: the rows sit in a track inside a list of fixed height; a new row
    // enters at the top and the track slides down (transform only, so nothing
    // around the card moves); the row pushed out at the bottom is then removed.
    var feedTrack = document.createElement('div');
    feedTrack.className = 'feed-track';
    while (feedList.firstChild) feedTrack.appendChild(feedList.firstChild);
    feedList.appendChild(feedTrack);
    var lockList = function () {
      feedList.style.height = '';
      if (window.matchMedia('(min-width: 1024px)').matches) feedList.style.height = feedTrack.offsetHeight + 'px';
    };
    lockList();
    addEventListener('resize', debounce(lockList, 200));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(lockList);
    var pushEvent = function () {
      var row = makeRow(EVENTS[cursor % EVENTS.length]);
      cursor++;
      feedTrack.insertBefore(row, feedTrack.firstChild);
      stampTimes();
      var trim = function () { var items = feedTrack.querySelectorAll('.feed-item'); for (var i = 4; i < items.length; i++) feedTrack.removeChild(items[i]); };
      if (!feedTrack.animate) { trim(); return; }
      feedTrack.animate([{ transform: 'translateY(' + (-row.offsetHeight) + 'px)' }, { transform: 'translateY(0)' }], { duration: 560, easing: 'cubic-bezier(.2,.7,.2,1)' }).onfinish = trim;
      row.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 420, delay: 120, easing: 'ease-out', fill: 'backwards' });
    };
    // Below 1024px the rows are fixed-height slots: contents fade out, move
    // down one slot and fade back in, so nothing around the card moves.
    var mqCompact = window.matchMedia('(max-width: 1023px)');
    var swapInPlace = function () {
      var rows = feedList.querySelectorAll('.feed-row');
      feedList.classList.add('swapping');
      setTimeout(function () {
        for (var i = rows.length - 1; i > 0; i--) rows[i].innerHTML = rows[i - 1].innerHTML;
        rows[0].innerHTML = rowInner(EVENTS[cursor % EVENTS.length]);
        cursor++;
        stampTimes();
        feedList.classList.remove('swapping');
      }, 260);
    };
    var tick = function () { if (mqCompact.matches) swapInPlace(); else pushEvent(); };
    feed = { tick: tick, next: function () { return EVENTS[cursor % EVENTS.length][0]; }, icons: ICONS };
  }

  /* ---------- Hero flow ----------
     An emerald dot leaves the source of the next event (WhatsApp, agenda or
     payments), lights its path and reaches the card; the event enters the feed
     and the "Vista de ejemplo" dot pulses once. 3.2s per event: 1.8s travel +
     1.4s pause. Desktop: three sources left of the card, never in the text
     column. Below 1024px: a 48px strip above the card. */
  var heroVisual = document.querySelector('.hero-visual[data-motion]');
  var flowSvg = heroVisual && heroVisual.querySelector('.flow');
  if (heroVisual && flowSvg && feed) {
    var SRC_OF = { whatsapp: 0, user: 0, handoff: 0, calendar: 1, bell: 1, receipt: 2, chart: 2 };
    var NODE_IC = [feed.icons.whatsapp, feed.icons.calendar, feed.icons.receipt];
    var mqWide = window.matchMedia('(min-width: 1024px)');
    var badgeDot = feedCard.querySelector('.feed-sample i');
    var EASE_F = 'cubic-bezier(.45,0,.25,1)';
    var F = { paths: [], trails: [], dot: null, ring: null, ok: false };
    // The first event waits for the page to settle (~2.4s after load, as the feed always did).
    var fCur = [], fWait = null, fLeg = false, fFirst = Date.now() + 2400;
    var fDelay = function (d) { return Math.max(d, fFirst - Date.now()); };
    var buildFlow = function () {
      while (flowSvg.firstChild) flowSvg.removeChild(flowSvg.firstChild);
      F.paths = []; F.trails = []; F.ok = false;
      var vb = flowSvg.getBoundingClientRect(), cb = feedCard.getBoundingClientRect();
      var W = vb.width, H = vb.height;
      if (!W || !H || !cb.width) return;
      flowSvg.setAttribute('viewBox', '0 0 ' + W.toFixed(1) + ' ' + H.toFixed(1));
      var hub, nodes, d;
      if (mqWide.matches) {
        hub = [cb.left - vb.left - 6, Math.min(cb.top - vb.top + 64, H - 20)];
        nodes = [[18, Math.max(18, hub[1] - 104)], [18, hub[1] + 84], [18, Math.min(H - 18, hub[1] + 236)]];
        d = function (n) { return 'M' + (n[0] + 14) + ' ' + n[1] + ' C' + (n[0] + 56) + ' ' + n[1] + ' ' + (hub[0] - 44) + ' ' + hub[1] + ' ' + hub[0] + ' ' + hub[1]; };
      } else {
        hub = [cb.left - vb.left + cb.width / 2, H - 5];
        nodes = [[W * 0.18, 16], [W * 0.5, 16], [W * 0.82, 16]];
        d = function (n) { return 'M' + n[0] + ' ' + (n[1] + 14) + ' C' + n[0] + ' ' + (n[1] + 28) + ' ' + hub[0] + ' ' + (hub[1] - 16) + ' ' + hub[0] + ' ' + hub[1]; };
      }
      nodes.forEach(function (n) { F.paths.push(svgEl('path', { 'class': 'fl-path', d: d(n) }, flowSvg)); });
      F.paths.forEach(function (p) {
        var L = p.getTotalLength();
        var t = svgEl('path', { 'class': 'fl-trail', d: p.getAttribute('d'), 'stroke-dasharray': L.toFixed(1), 'stroke-dashoffset': L.toFixed(1) }, flowSvg);
        t.__len = L; F.trails.push(t);
      });
      nodes.forEach(function (n, i) {
        var g = svgEl('g', { 'class': 'fl-node' + (i === 0 ? ' is-key' : '') }, flowSvg);
        svgEl('circle', { cx: n[0], cy: n[1], r: 14 }, g);
        svgEl('g', { 'class': 'ic', transform: 'translate(' + (n[0] - 7) + ' ' + (n[1] - 7) + ') scale(.5833)' }, g).innerHTML = NODE_IC[i];
      });
      F.ring = svgEl('circle', { 'class': 'fl-ring', cx: hub[0], cy: hub[1], r: 4.5 }, flowSvg);
      svgEl('circle', { 'class': 'fl-hub', cx: hub[0], cy: hub[1], r: 4.5 }, flowSvg);
      F.dot = svgEl('g', { 'class': 'fl-dot' }, flowSvg);
      svgEl('circle', { 'class': 'halo', r: 9 }, F.dot);
      svgEl('circle', { r: 3.2 }, F.dot);
      F.ok = true;
    };
    var runLeg = function () {
      if (!F.ok) buildFlow();
      var i = SRC_OF[feed.next()] || 0, p = F.paths[i], t = F.trails[i];
      if (!p || !F.dot.animate) { feed.tick(); fWait = setTimeout(runLeg, 3200); return; }
      fLeg = true;
      var a1 = Motion.anim(F.dot, pathFrames(p, 32), { duration: 1800, easing: EASE_F, fill: 'both' });
      var a2 = Motion.anim(F.dot, [{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.9 }, { opacity: 0 }], { duration: 1800, fill: 'both' });
      var a3 = Motion.anim(t, [{ strokeDashoffset: t.__len, opacity: 1 }, { strokeDashoffset: 0, opacity: 1 }], { duration: 1800, easing: EASE_F, fill: 'both' });
      fCur = [a1, a2, a3];
      a1.onfinish = function () {
        fLeg = false;
        var r = Motion.anim(F.ring, [{ transform: 'scale(1)', opacity: 0.55 }, { transform: 'scale(3.2)', opacity: 0 }], { duration: 700, easing: 'ease-out' });
        var fade = Motion.anim(t, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, easing: 'ease-out', fill: 'forwards' });
        var b = Motion.anim(badgeDot, [{ transform: 'scale(1)', opacity: 0.6 }, { transform: 'scale(2.8)', opacity: 0 }], { duration: 800, easing: 'ease-out' }, '::after');
        fade.onfinish = function () { a2.cancel(); a3.cancel(); fade.cancel(); };
        feed.tick();
        fCur = [r, fade, b];
        fWait = setTimeout(function () { fWait = null; runLeg(); }, 1400);
      };
    };
    var pauseFlow = function () {
      if (fWait) { clearTimeout(fWait); fWait = null; }
      fCur.forEach(function (a) { if (a && a.playState === 'running') a.pause(); });
    };
    var playFlow = function () {
      var resumed = false;
      fCur.forEach(function (a) { if (a && a.playState === 'paused') { a.play(); resumed = true; } });
      if (fLeg) return;  // the running leg continues the chain when it finishes
      if (!fWait) fWait = setTimeout(function () { fWait = null; runLeg(); }, fDelay(resumed ? 1400 : 700));
    };
    var flowLoop = null;
    var rebuildFlow = function () {
      fCur.forEach(function (a) { if (a) a.cancel(); });
      fCur = []; fLeg = false;
      buildFlow();
      if (flowLoop && flowLoop.on) { if (fWait) clearTimeout(fWait); fWait = setTimeout(function () { fWait = null; runLeg(); }, fDelay(700)); }
    };
    buildFlow();
    flowLoop = Motion.loop(heroVisual, playFlow, pauseFlow);
    addEventListener('resize', debounce(rebuildFlow, 200));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(rebuildFlow);
  }

  /* ---------- Pause / resume every loop on the page (home activity card) ---------- */
  var motionToggle = document.getElementById('motionToggle');
  if (motionToggle) {
    var syncToggle = function () {
      var p = Motion.isPaused();
      motionToggle.setAttribute('aria-label', p ? 'Reanudar animación' : 'Pausar animación');
      if (p) motionToggle.setAttribute('data-paused', ''); else motionToggle.removeAttribute('data-paused');
    };
    syncToggle();
    motionToggle.addEventListener('click', function () { Motion.setPaused(!Motion.isPaused()); syncToggle(); });
  }

  /* ---------- Contacto: emerald lines converge on the conversation ----------
     Two lines per side end before the text column. A dot travels one line at a
     time (2.4s + 0.6s pause, ~12s for the four). Below 1024px: two static arcs
     in the top corners. */
  var cflow = document.querySelector('.cflow');
  if (cflow) {
    var cband = cflow.parentElement, cinner = cband.querySelector('.contact-inner');
    var mqC = window.matchMedia('(min-width: 1024px)');
    var CF = { lines: [], dot: null, ok: false, wide: false };
    var cCur = [], cWait = null, cLeg = false, cIdx = 0;
    var curve = function (x0, y0, x1, y1) { return 'M' + x0.toFixed(1) + ' ' + y0.toFixed(1) + ' C' + (x0 + (x1 - x0) * 0.5).toFixed(1) + ' ' + y0.toFixed(1) + ' ' + (x0 + (x1 - x0) * 0.55).toFixed(1) + ' ' + y1.toFixed(1) + ' ' + x1.toFixed(1) + ' ' + y1.toFixed(1); };
    var grad = function (defs, id, x0, x1) {
      var g = svgEl('linearGradient', { id: id, gradientUnits: 'userSpaceOnUse', x1: x0, y1: 0, x2: x1, y2: 0 }, defs);
      [[0, 0], [0.3, 0.5], [0.78, 0.5], [1, 0]].forEach(function (s) { svgEl('stop', { offset: s[0], 'stop-color': '#34D399', 'stop-opacity': s[1] }, g); });
    };
    var buildC = function () {
      while (cflow.firstChild) cflow.removeChild(cflow.firstChild);
      CF.lines = []; CF.ok = false;
      var br = cband.getBoundingClientRect(), W = br.width, H = br.height;
      if (!W || !H || !cinner) return;
      cflow.setAttribute('viewBox', '0 0 ' + W.toFixed(1) + ' ' + H.toFixed(1));
      var defs = svgEl('defs', {}, cflow);
      var L = Infinity, R = -Infinity;
      Array.prototype.forEach.call(cinner.querySelectorAll('h2, .lead, .chip, .btn, .contact-founder, .contact-secondary a, .chip-label'), function (el) {
        var rg = document.createRange(); rg.selectNodeContents(el); var r = rg.getBoundingClientRect();
        if (r.width) { L = Math.min(L, r.left - br.left); R = Math.max(R, r.right - br.left); }
      });
      var xl = L - 64, xr = R + 64;
      CF.wide = mqC.matches && xl > 120;
      var add = function (d, gid) {
        svgEl('path', { 'class': 'cf-glow', d: d, stroke: 'url(#' + gid + ')' }, cflow);
        return svgEl('path', { 'class': 'cf-line', d: d, stroke: 'url(#' + gid + ')' }, cflow);
      };
      if (CF.wide) {
        grad(defs, 'cfL', 0, xl); grad(defs, 'cfR', W, xr);
        var l1 = add(curve(0, H * 0.24, xl, H * 0.56), 'cfL'), l2 = add(curve(0, H * 0.86, xl, H * 0.63), 'cfL');
        var r1 = add(curve(W, H * 0.3, xr, H * 0.58), 'cfR'), r2 = add(curve(W, H * 0.8, xr, H * 0.65), 'cfR');
        CF.lines = [l1, r1, l2, r2];
        CF.dot = svgEl('g', { 'class': 'cf-dot' }, cflow);
        svgEl('circle', { 'class': 'halo', r: 9 }, CF.dot);
        svgEl('circle', { r: 2.8 }, CF.dot);
      } else {
        grad(defs, 'cfL', 0, W * 0.26); grad(defs, 'cfR', W, W * 0.74);
        add('M0 60 C' + (W * 0.08) + ' 60 ' + (W * 0.16) + ' 34 ' + (W * 0.26) + ' 0', 'cfL');
        add('M' + W + ' 60 C' + (W * 0.92) + ' 60 ' + (W * 0.84) + ' 34 ' + (W * 0.74) + ' 0', 'cfR');
      }
      CF.ok = true;
    };
    var runC = function () {
      if (!CF.ok) buildC();
      if (!CF.wide || !CF.dot || !CF.dot.animate) return;
      var p = CF.lines[cIdx++ % CF.lines.length];
      cLeg = true;
      var a1 = Motion.anim(CF.dot, pathFrames(p, 32), { duration: 2400, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'both' });
      var a2 = Motion.anim(CF.dot, [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.72 }, { opacity: 0 }], { duration: 2400, fill: 'both' });
      cCur = [a1, a2];
      a1.onfinish = function () { cLeg = false; cWait = setTimeout(function () { cWait = null; runC(); }, 600); };
    };
    var pauseC = function () {
      if (cWait) { clearTimeout(cWait); cWait = null; }
      cCur.forEach(function (a) { if (a && a.playState === 'running') a.pause(); });
    };
    var playC = function () {
      cCur.forEach(function (a) { if (a && a.playState === 'paused') a.play(); });
      if (cLeg) return;
      if (!cWait) cWait = setTimeout(function () { cWait = null; runC(); }, 600);
    };
    var cLoop = null;
    var rebuildC = function () {
      cCur.forEach(function (a) { if (a) a.cancel(); });
      cCur = []; cLeg = false;
      buildC();
      if (cLoop && cLoop.on && !cWait) cWait = setTimeout(function () { cWait = null; runC(); }, 600);
    };
    buildC();
    cLoop = Motion.loop(cflow, playC, pauseC);
    addEventListener('resize', debounce(rebuildC, 200));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(rebuildC);
  }

  /* ---------- Nav: the indicator slides to the item under the pointer or focus ---------- */
  var navLinksEl = document.getElementById('navLinks');
  var navInd = navLinksEl && navLinksEl.querySelector('.nav-ind');
  if (navInd && !reduceMotion) {
    var navAct = navInd.parentElement;
    var indTo = function (a) {
      if (!a || a === navAct) { navInd.style.transform = ''; return; }
      var ar = navAct.getBoundingClientRect(), r = a.getBoundingClientRect();
      navInd.style.transform = 'translateX(' + (r.left - ar.left).toFixed(1) + 'px) scaleX(' + (r.width / ar.width).toFixed(3) + ')';
    };
    navLinksEl.addEventListener('pointerover', function (e) { indTo(e.target.closest('a')); });
    navLinksEl.addEventListener('pointerleave', function () { indTo(null); });
    navLinksEl.addEventListener('focusin', function (e) { indTo(e.target.closest('a')); });
    navLinksEl.addEventListener('focusout', function () { indTo(null); });
  }

  /* ---------- Proyectos (home): the mockup under the pointer tilts toward it, max 4° ---------- */
  var collageEl = document.querySelector('.collage[data-motion="tilt"]');
  if (collageEl && !reduceMotion && window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches) {
    var tiltItem = null;
    collageEl.addEventListener('pointermove', function (e) {
      var item = e.target.closest('.collage-item');
      if (tiltItem && tiltItem !== item) tiltItem.firstElementChild.style.transform = '';
      tiltItem = item;
      if (!item) return;
      var r = item.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      collageEl.classList.add('is-tilting');
      item.firstElementChild.style.transform = 'perspective(900px) rotateX(' + (-y * 8).toFixed(2) + 'deg) rotateY(' + (x * 8).toFixed(2) + 'deg) translateY(-4px)';
    });
    collageEl.addEventListener('pointerleave', function () {
      collageEl.classList.remove('is-tilting');
      if (tiltItem) tiltItem.firstElementChild.style.transform = '';
      tiltItem = null;
    });
  }

  /* ---------- Demo helpers ----------
     settle(): when every animation of a demo has finished, mark the final state
     and drop the animations (the final state is plain CSS). */
  var EASE_OUT = 'cubic-bezier(.2,.7,.2,1)';
  var settle = function (anims, done) {
    anims = anims.filter(Boolean);
    if (!anims.length || !window.Promise) { done(); return; }
    Promise.all(anims.map(function (a) { return a.finished; })).then(function () {
      done();
      anims.forEach(function (a) { a.cancel(); });
    }, function () { /* cancelled by a replay */ });
  };
  var rise = function (el, delay, dur, dy) {
    return Motion.anim(el, [{ opacity: 0, transform: 'translateY(' + (dy || 6) + 'px)' }, { opacity: 1, transform: 'none' }], { duration: dur || 300, delay: delay, easing: EASE_OUT, fill: 'both' });
  };
  var pop = function (el, delay) {
    return Motion.anim(el, [{ opacity: 0, transform: 'scale(.88)' }, { opacity: 1, transform: 'none' }], { duration: 280, delay: delay, easing: EASE_OUT, fill: 'both' });
  };
  var grow = function (el, delay, axis) {
    var k = axis === 'y' ? 'scaleY' : 'scaleX';
    return Motion.anim(el, [{ opacity: 1, transform: k + '(0)' }, { opacity: 1, transform: k + '(1)' }], { duration: 600, delay: delay, easing: EASE_OUT, fill: 'both' });
  };
  var all = function (root, sel) { return Array.prototype.slice.call(root.querySelectorAll(sel)); };

  /* ---------- Asesoría: the diagnostic fills itself once in view ----------
     Rows appear one by one, each priority tag pops, effort and impact bars grow. ~1.5s. */
  var docCard = document.querySelector('.doc-card[data-motion]');
  if (docCard) {
    Motion.once(docCard, function (done) {
      var list = [];
      all(docCard, '.doc-row').forEach(function (r, i) {
        var t = 120 + i * 160;
        list.push(rise(r, t));
        list.push(pop(r.querySelector('.doc-tag'), t + 140));
        all(r, '.doc-bar i').forEach(function (b, j) { list.push(grow(b, t + 200 + j * 90)); });
      });
      list.push(rise(docCard.querySelector('.doc-foot'), 860, 300, 0));
      settle(list, done);
    }, 0.5);
  }

  /* ---------- Steps (Soluciones, Asesoría): the flow passes through the cards once ----------
     A thin path joins the step icons behind the cards. At 50% in view an emerald
     dot travels from the first step to the last (2.4s), the path lights up behind
     it and each card glows briefly as it is reached; the path stays lit. */
  all(document, '.steps-wrap[data-motion]').forEach(function (wrap) {
    var svg = wrap.querySelector('.steps-flow'), cards = all(wrap, '.fstep'), S = {};
    var build = function () {
      while (svg.firstChild) svg.removeChild(svg.firstChild);
      S.path = null;
      var wr = wrap.getBoundingClientRect();
      if (!wr.width || !cards.length) return;
      svg.setAttribute('viewBox', '0 0 ' + wr.width.toFixed(1) + ' ' + wr.height.toFixed(1));
      var pts = cards.map(function (c) { var t = c.querySelector('.tile').getBoundingClientRect(); return [t.left + t.width / 2 - wr.left, t.top + t.height / 2 - wr.top]; });
      var d = 'M' + pts.map(function (p) { return p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' L');
      S.path = svgEl('path', { 'class': 'sf-path', d: d }, svg);
      S.L = S.path.getTotalLength();
      S.trail = svgEl('path', { 'class': 'sf-trail', d: d, 'stroke-dasharray': S.L.toFixed(1), 'stroke-dashoffset': S.L.toFixed(1) }, svg);
      var acc = 0;
      S.stops = pts.map(function (p, i) { if (i) acc += Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]); return S.L ? acc / S.L : 0; });
      S.dot = svgEl('g', { 'class': 'sf-dot' }, svg);
      svgEl('circle', { 'class': 'halo', r: 9 }, S.dot);
      svgEl('circle', { r: 3.2 }, S.dot);
    };
    build();
    addEventListener('resize', debounce(build, 200));
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(build);
    Motion.once(wrap, function (done) {
      if (!S.path) build();
      if (!S.path || !S.dot.animate) { done(); return; }
      var dur = 2400, list = [];
      list.push(Motion.anim(S.dot, pathFrames(S.path, 48), { duration: dur, easing: 'linear', fill: 'both' }));
      list.push(Motion.anim(S.dot, [{ opacity: 0 }, { opacity: 1, offset: 0.04 }, { opacity: 1, offset: 0.96 }, { opacity: 0 }], { duration: dur, fill: 'both' }));
      list.push(Motion.anim(S.trail, [{ strokeDashoffset: S.L }, { strokeDashoffset: 0 }], { duration: dur, easing: 'linear', fill: 'both' }));
      cards.forEach(function (c, i) {
        var t = S.stops[i] * dur;
        list.push(Motion.anim(c, [{ opacity: 0 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], { duration: 900, delay: Math.max(0, t - 120) }, '::after'));
        list.push(Motion.anim(c.querySelector('.tile'), [{ opacity: 0, transform: 'scale(.85)' }, { opacity: 1, transform: 'none' }], { duration: 320, delay: t, easing: EASE_OUT, fill: 'both' }, '::after'));
      });
      settle(list, done);
    }, 0.5);
  });

  /* ---------- Mockup demos (Soluciones stages, Casos) ----------
     One short sequence per mockup, built from what it shows: chat bubbles appear
     (Casos: the system types, then confirms the payment), leads arrive and get
     qualified, appointments get confirmed, follow-ups are sent, dashboard bars
     grow, Excel rows fill in, the e-mail arrives with its analysis. 1.2–1.8s. */
  var mockDemo = function (root, t) {
    var list = [], when = new Map();
    var add = function (a) { if (a) list.push(a); };
    var wa = root.querySelector('.wa-mock');
    if (wa) {
      var bubbles = all(wa, '.bubble'), typing = wa.querySelector('.typing');
      if (typing && bubbles.length > 4) {
        var head = bubbles.slice(0, 4), tail = bubbles.slice(4);
        head.forEach(function (b, i) { add(rise(b, t + i * 120, 280)); });
        var tt = t + head.length * 120 + 60;
        // The typing indicator shows where the next message will appear (no layout change).
        var wr = wa.getBoundingClientRect(), zoom = wr.width / (wa.offsetWidth || wr.width), ar = tail[0].getBoundingClientRect();
        typing.style.cssText = 'display:flex;position:absolute;left:' + ((ar.left - wr.left) / zoom).toFixed(1) + 'px;top:' + ((ar.top - wr.top) / zoom).toFixed(1) + 'px';
        var ty = Motion.anim(typing, [{ opacity: 0 }, { opacity: 1, offset: 0.15 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], { duration: 900, delay: tt, fill: 'both' });
        if (ty) { add(ty); ty.finished.then(function () { typing.style.cssText = ''; }, function () { typing.style.cssText = ''; }); }
        tail.forEach(function (b, i) { add(rise(b, tt + 900 + i * 220, 300)); });
      } else bubbles.forEach(function (b, i) { add(rise(b, t + i * 200, 300)); });
    }
    var mini = all(root, '.mini-row');
    mini.forEach(function (r, i) { add(rise(r, t + i * 130, 300, -8)); });
    all(root, '.mini-mock .ok-pill').forEach(function (p, i) { when.set(p, true); add(pop(p, t + mini.length * 130 + 60 + i * 160)); });
    var bars = all(root, '.chart .bar');
    bars.forEach(function (b, i) { add(grow(b, t + i * 80, 'y')); });
    all(root, '.act-row').forEach(function (r, i) { add(rise(r, t + bars.length * 80 + 160 + i * 140)); });
    var t3 = t, mail = root.querySelector('.mail-row'), xh = root.querySelector('.extract-head');
    if (mail) { add(rise(mail, t, 320, -8)); }
    if (xh) { when.set(xh, t + 420); add(rise(xh, t + 420, 280)); t3 = t + 620; }
    var trs = all(root, '.partner-table tbody tr');
    trs.forEach(function (r, i) {
      var d = t3 + i * 130;
      when.set(r, d); add(rise(r, d, 260, 4));
      all(r, '.skel').forEach(function (k, j) { add(grow(k, d + 80 + j * 40)); });
    });
    all(root, '.import-row').forEach(function (r) { add(rise(r, t3 + trs.length * 130 + 120, 300)); });
    var iso = root.querySelector('.iso-badge');
    if (iso) add(pop(iso, t3 + trs.length * 130 + 300));
    // Status pills inside rows pop right after their row.
    all(root, '.ok-pill').forEach(function (p) {
      if (when.get(p)) return;
      var host = p.closest('tr, .extract-head');
      add(pop(p, (host && when.get(host) || t) + 180));
    });
    return list;
  };
  var stopDemo = function (el) {
    if (el.__anims) { el.__anims.forEach(function (a) { a.cancel(); }); el.__anims = null; }
    if (el.__end) el.__end();
  };
  var playMock = function (el, t, after) {
    Motion.play(el, function (done) {
      var list = mockDemo(el, t);
      if (after) list = list.concat(after(el, list)).filter(Boolean);
      el.__anims = list;
      settle(list, function () { el.__anims = null; done(); });
    });
  };

  /* ---------- Nosotros: the quote appears line by line, once (all lines in under 0.9s) ----------
     Words are measured into lines, each line fades up 120ms after the previous
     one, then the original markup is restored (the text never moves again). */
  var pull = document.querySelector('.pull[data-motion]');
  if (pull) {
    Motion.once(pull, function (done) {
      var p = pull.querySelector('p'), html = p.innerHTML;
      var esc = function (t) { return t.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
      p.innerHTML = p.textContent.split(/\s+/).filter(Boolean).map(function (w) { return '<span class="qw">' + esc(w) + '</span>'; }).join(' ');
      var lines = [], top = null;
      all(p, '.qw').forEach(function (w) { if (w.offsetTop !== top) { lines.push([]); top = w.offsetTop; } lines[lines.length - 1].push(esc(w.textContent)); });
      p.innerHTML = lines.map(function (l) { return '<span class="qline">' + l.join(' ') + '</span>'; }).join('');
      var list = all(p, '.qline').map(function (l, i) { return rise(l, i * 120, 420, 10); });
      settle(list, function () { p.innerHTML = html; done(); });
    }, 0.4);
  }

  /* ---------- Control switch (Modo manual / Con Automa) ---------- */
  var dayCard = document.getElementById('dayCard');
  var dayClose = document.getElementById('dayClose');
  var ctlSwitch = document.getElementById('ctlSwitch');
  if (dayCard && ctlSwitch) {
    var owners = Array.prototype.slice.call(dayCard.querySelectorAll('.owner'));
    var ctlOff = document.getElementById('ctlOff');
    var ctlOn = document.getElementById('ctlOn');
    var dayCloseText = document.getElementById('dayCloseText');
    var NOTE_OFF = 'Tu tiempo se va en tareas repetitivas.';
    var NOTE_ON = 'Tu tiempo queda para atender pacientes.';
    var STAGGER = 60, flipTimers = [], touched = false, autoTimer = null;
    var setNote = function (on) {
      if (!dayClose) return;
      dayClose.classList.toggle('show', on);
      if (dayCloseText) dayCloseText.textContent = on ? NOTE_ON : NOTE_OFF;
    };
    var setOwner = function (o, sys) {
      o.classList.toggle('done', sys);
      o.querySelector('.o-tu').setAttribute('aria-hidden', sys ? 'true' : 'false');
      o.querySelector('.o-sys').setAttribute('aria-hidden', sys ? 'false' : 'true');
    };
    var setControl = function (on) {
      flipTimers.forEach(clearTimeout);
      flipTimers = [];
      ctlSwitch.setAttribute('aria-checked', on ? 'true' : 'false');
      ctlOff.classList.toggle('is-on', !on);
      ctlOn.classList.toggle('is-on', on);
      if (!on) setNote(false);
      var order = on ? owners : owners.slice().reverse();
      order.forEach(function (o, i) {
        if (reduceMotion) { setOwner(o, on); return; }
        flipTimers.push(setTimeout(function () { setOwner(o, on); }, i * STAGGER));
      });
      if (on) {
        if (reduceMotion) setNote(true);
        else flipTimers.push(setTimeout(function () { setNote(true); }, owners.length * STAGGER + 160));
      }
    };
    var userToggle = function (on) {
      touched = true;
      if (autoTimer) { clearTimeout(autoTimer); autoTimer = null; }
      setControl(on);
    };
    owners.forEach(function (o) { setOwner(o, false); });
    ctlSwitch.addEventListener('click', function () { userToggle(ctlSwitch.getAttribute('aria-checked') !== 'true'); });
    ctlOff.addEventListener('click', function () { userToggle(false); });
    ctlOn.addEventListener('click', function () { userToggle(true); });

    // Starts OFF. Plays the story once when the card is ~60% visible, unless the
    // visitor already touched the switch or prefers reduced motion (stays OFF).
    if (!reduceMotion) {
      new IntersectionObserver(function (entries, obs) {
        if (!entries[0].isIntersecting) return;
        obs.disconnect();
        if (touched) return;
        Motion.play(dayCard, function (done) {
          autoTimer = setTimeout(function () { autoTimer = null; if (!touched) setControl(true); setTimeout(done, 2400); }, 1200);
        });
      }, { threshold: 0.6 }).observe(dayCard);
    }
  }

  /* ---------- FAQ accordion: one open at a time ---------- */
  var faqList = document.getElementById('faqList');
  if (faqList) {
    var items = Array.prototype.slice.call(faqList.querySelectorAll('.faq-item'));
    items.forEach(function (item) {
      var btn = item.querySelector('.faq-q');
      var pnl = item.querySelector('.faq-panel');
      btn.addEventListener('click', function () {
        var isOpen = item.classList.contains('open');
        items.forEach(function (other) {
          other.classList.remove('open');
          other.querySelector('.faq-q').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-panel').inert = true;
        });
        if (!isOpen) {
          item.classList.add('open');
          btn.setAttribute('aria-expanded', 'true');
          pnl.inert = false;
        }
      });
    });
  }

  /* ---------- Sector chips ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll('.js-chip'));
  chips.forEach(function (chip) {
    chip.addEventListener('click', function () {
      var wasActive = chip.classList.contains('active');
      chips.forEach(function (c) { c.classList.remove('active'); c.setAttribute('aria-pressed', 'false'); });
      if (!wasActive) { chip.classList.add('active'); chip.setAttribute('aria-pressed', 'true'); }
      var sel = wasActive ? null : chip.textContent.trim();
      if (ctaContact) ctaContact.href = sel ? waUrl(MSG_PAGE + '\n\nSector: ' + sel) : waUrl(MSG_PAGE);
    });
  });

  /* ---------- Generic ARIA tabs ----------
     tabs/panels: arrays; mq: MediaQueryList (tabs only while it matches) or null
     (always); cls: class put on root while active; pushHash: clicking a tab
     writes #panelId into history (back/forward then switch tabs). A URL hash
     that names a panel opens it, and scrolls to `scrollTo` once loaded. */
  function tabset(o) {
    var idx = 0;
    var on = function () { return !o.mq || o.mq.matches; };
    var select = function (i, opt) {
      opt = opt || {};
      if (o.beforeSelect) o.beforeSelect(opt);
      idx = (i + o.tabs.length) % o.tabs.length;
      o.tabs.forEach(function (t, j) {
        var sel = j === idx;
        t.setAttribute('aria-selected', sel ? 'true' : 'false');
        t.tabIndex = sel ? 0 : -1;
        o.panels[j].toggleAttribute('data-inactive', !sel);
      });
      if (opt.focus) o.tabs[idx].focus();
      if (opt.push && o.pushHash && location.hash !== '#' + o.panels[idx].id) history.pushState(null, '', '#' + o.panels[idx].id);
      if (o.onSelect) o.onSelect(idx, opt);
    };
    var apply = function () {
      var act = on();
      o.root.classList.toggle(o.cls, act);
      if (o.setRoles) {
        var list = o.tabs[0].parentNode;
        if (act) list.setAttribute('role', 'tablist'); else list.removeAttribute('role');
        o.tabs.forEach(function (t, j) {
          if (act) { t.setAttribute('role', 'tab'); t.setAttribute('aria-controls', o.panels[j].id); }
          else { t.removeAttribute('role'); t.removeAttribute('aria-controls'); t.removeAttribute('aria-selected'); t.removeAttribute('tabindex'); }
        });
      }
      o.panels.forEach(function (p, j) {
        if (act) { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', o.tabs[j].id); p.tabIndex = 0; }
        else { p.removeAttribute('role'); p.removeAttribute('aria-labelledby'); p.removeAttribute('tabindex'); p.removeAttribute('data-inactive'); }
      });
      if (act) select(idx, { init: true });
    };
    var fromHash = function (scroll, init) {
      for (var j = 0; j < o.panels.length; j++) {
        if ('#' + o.panels[j].id === location.hash) {
          if (!on()) return;
          if (j !== idx || init) select(j, { init: init });
          if (scroll && o.scrollTo) o.scrollTo.scrollIntoView({ block: 'start' });
          return;
        }
      }
      if (location.hash === '' && o.pushHash && on() && idx !== 0) select(0);
    };
    o.tabs.forEach(function (t, j) {
      t.addEventListener('click', function (e) { if (t.tagName === 'A') e.preventDefault(); if (j !== idx) select(j, { push: true }); });
    });
    o.tabs[0].parentNode.addEventListener('keydown', function (e) {
      var k = e.key, next = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') next = idx + 1; else if (k === 'ArrowLeft' || k === 'ArrowUp') next = idx - 1;
      else if (k === 'Home') next = 0; else if (k === 'End') next = o.tabs.length - 1;
      if (next === null) return;
      e.preventDefault(); select(next, { focus: true, push: true });
    });
    if (o.mq) { if (o.mq.addEventListener) o.mq.addEventListener('change', apply); else o.mq.addListener(apply); }
    apply();
    fromHash(false, true);
    // The browser's own anchor scroll runs after this script: scroll again once loaded.
    addEventListener('load', function () { setTimeout(function () { fromHash(true, true); }, 0); });
    addEventListener('popstate', function () { fromHash(false); });
    addEventListener('hashchange', function () { fromHash(true); });
    return { select: select, index: function () { return idx; } };
  }

  /* ---------- Soluciones: the journey ----------
     The stage crossing the middle of the screen becomes active: its node lights
     up, the line fills down to it and the desktop panel crossfades to its
     mockup. Driven by IntersectionObserver, no scroll listeners. With reduced
     motion the line is drawn in full and nothing animates. */
  var journey = document.getElementById('recorrido');
  if (journey && 'IntersectionObserver' in window) {
    var stages = Array.prototype.slice.call(journey.querySelectorAll('.stage'));
    var jpItems = Array.prototype.slice.call(journey.querySelectorAll('.jp-item'));
    var track = journey.querySelector('.journey-track');
    var nodeY = function (s) { var n = s.querySelector('.stage-node'); return s.offsetTop + n.offsetTop + n.offsetHeight / 2; };
    // The track runs exactly from the first node to the last one.
    var fitTrack = function () {
      var top = nodeY(stages[0]), bottom = nodeY(stages[stages.length - 1]);
      track.style.top = top + 'px'; track.style.bottom = 'auto'; track.style.height = (bottom - top) + 'px';
    };
    var current = 0;
    // Desktop panel: the mockup of the stage that becomes active plays its demo once
    // (after the 120ms crossfade); the previous stage's demo stops in its final state.
    var panelShown = function () { var p = journey.querySelector('.journey-panel'); return !!(p && p.offsetParent); };
    var stageDemo = function (i) {
      jpItems.forEach(function (x, j) { if (j !== i) stopDemo(x); });
      if (!jpItems[i]) return;
      if (!panelShown()) { Motion.final(jpItems[i]); return; }
      playMock(jpItems[i], 160);
    };
    var setStage = function (i) {
      var prev = current;
      current = i;
      stages.forEach(function (s, j) { s.classList.toggle('is-active', j === i); s.classList.toggle('is-passed', j < i); });
      jpItems.forEach(function (it, j) { it.classList.toggle('is-on', j === i); });
      var h = track.offsetHeight || 1;
      journey.style.setProperty('--jp', Math.max(0, Math.min(1, (nodeY(stages[i]) - track.offsetTop) / h)).toFixed(3));
      if (i !== prev) stageDemo(i);
    };
    fitTrack();
    if (!reduceMotion) journey.classList.add('is-live');
    setStage(0);
    // The first stage plays when the panel first comes into view.
    if (jpItems[0]) {
      if (panelShown()) Motion.once(jpItems[0], function (done) { var l = mockDemo(jpItems[0], 160); jpItems[0].__anims = l; settle(l, function () { jpItems[0].__anims = null; done(); }); }, 0.5);
      else jpItems.forEach(Motion.final);
    }
    var stageObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) setStage(+en.target.getAttribute('data-stage')); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    stages.forEach(function (s) { stageObs.observe(s); });
    addEventListener('resize', function () { fitTrack(); setStage(current); });
  }

  /* ---------- Asesoría: segmented control below 768px ---------- */
  var compare = document.getElementById('formatos');
  if (compare) {
    tabset({
      root: compare, cls: 'switch-on', mq: window.matchMedia('(max-width: 767px)'),
      tabs: Array.prototype.slice.call(compare.querySelectorAll('.cmp-tab')),
      panels: Array.prototype.slice.call(compare.querySelectorAll('.cmp-col')),
      scrollTo: compare
    });
  }

  /* ---------- Casos: the index selects one case at a time ----------
     Desktop: all cases share one grid cell (the block is as tall as the tallest
     case), so switching never moves the content below; the change is a 250ms
     crossfade. Below 1024px the list animates to the new case's height. */
  var caseIndex = document.getElementById('caseIndex');
  var caseList = document.getElementById('caseList');
  if (caseIndex && caseList) {
    var mqStack = window.matchMedia('(min-width: 1024px)');
    var resizeTimer = null;
    var animated = function (opt) { return !opt.init && !mqStack.matches && !reduceMotion; };
    // The selected case plays its mockup demo once (the first one when it comes into view);
    // at the end the «Entregado · Operando» dot pulses once.
    var caseRows = Array.prototype.slice.call(caseList.querySelectorAll('.case-row'));
    // Anterior / Siguiente: disabled at the ends; they keep focus (or hand it to the other one).
    var casePrev = document.getElementById('casePrev'), caseNext = document.getElementById('caseNext');
    var syncStep = function (i) {
      if (!casePrev || !caseNext) return;
      casePrev.disabled = i <= 0;
      caseNext.disabled = i >= caseRows.length - 1;
    };
    // A deep link (/casos#caseN) can leave the browser focus on the sheet itself: keep the selection, drop the ring.
    var lastKey = 0;
    document.addEventListener('keydown', function () { lastKey = Date.now(); }, true);
    caseList.addEventListener('focusin', function (e) { if (caseRows.indexOf(e.target) >= 0 && Date.now() - lastKey > 800) e.target.blur(); });
    addEventListener('load', function () { var el = document.activeElement; if (el && caseRows.indexOf(el) >= 0 && Date.now() - lastKey > 800) el.blur(); });
    var pulseLive = function (row, list) {
      var end = 0;
      list.forEach(function (a) { var t = a.effect.getTiming(); end = Math.max(end, (t.delay || 0) + (t.duration || 0)); });
      return [Motion.anim(row.querySelector('.live-dot'), [{ transform: 'scale(.7)', opacity: 0.55 }, { transform: 'scale(2.4)', opacity: 0 }], { duration: 900, delay: end, easing: 'ease-out' }, '::after')];
    };
    var caseDemo = function (i, opt) {
      caseRows.forEach(function (r, j) { if (j !== i) stopDemo(r); });
      var row = caseRows[i]; if (!row) return;
      if (opt.init) {
        Motion.once(row, function (done) { var l = mockDemo(row, 160); l = l.concat(pulseLive(row, l)).filter(Boolean); row.__anims = l; settle(l, function () { row.__anims = null; done(); }); }, 0.4);
        caseRows.forEach(function (r, j) { if (j !== i && !reduceMotion) r.setAttribute('data-motion-state', 'ready'); });
      } else playMock(row, 280, pulseLive);
    };
    var caseTabs = tabset({
      root: document.getElementById('casos'), cls: 'cases-on', mq: null, pushHash: true, setRoles: true,
      tabs: Array.prototype.slice.call(caseIndex.querySelectorAll('.ci-row')),
      panels: Array.prototype.slice.call(caseList.querySelectorAll('.case-row')),
      scrollTo: caseIndex,
      beforeSelect: function (opt) {
        if (!animated(opt)) return;
        clearTimeout(resizeTimer);
        caseList.style.height = caseList.offsetHeight + 'px';
        caseList.classList.add('is-resizing');
      },
      onSelect: function (i, opt) {
        syncStep(i);
        caseDemo(i, opt);
        if (!animated(opt)) { caseList.style.height = ''; caseList.classList.remove('is-resizing'); return; }
        var from = caseList.offsetHeight;
        caseList.style.height = 'auto';
        var to = caseList.offsetHeight;
        caseList.style.height = from + 'px';
        void caseList.offsetHeight;
        caseList.style.height = to + 'px';
        resizeTimer = setTimeout(function () { caseList.style.height = ''; caseList.classList.remove('is-resizing'); }, 280);
      }
    });
    var stepTo = function (d) {
      var to = caseTabs.index() + d;
      if (to < 0 || to >= caseRows.length) return;
      caseTabs.select(to, { push: true });
      var btn = d < 0 ? casePrev : caseNext;
      if (btn.disabled) (d < 0 ? caseNext : casePrev).focus();
      // Phones: the control sits below the sheet; bring the new case's header into view.
      if (!mqStack.matches) caseIndex.scrollIntoView({ block: 'start', behavior: reduceMotion ? 'auto' : 'smooth' });
    };
    if (casePrev && caseNext) {
      casePrev.addEventListener('click', function () { stepTo(-1); });
      caseNext.addEventListener('click', function () { stepTo(1); });
    }
  }

  /* ---------- Nosotros: "Leer más" (phones only; desktop shows it all) ---------- */
  var bioMore = document.getElementById('bioMore');
  var bioRest = document.getElementById('bioRest');
  if (bioMore && bioRest) {
    bioMore.addEventListener('click', function () {
      bioRest.classList.add('open');
      bioMore.setAttribute('aria-expanded', 'true');
      bioMore.hidden = true;
      bioRest.tabIndex = -1;
      bioRest.focus({ preventScroll: true });
    });
  }

  /* ---------- Floating button (desktop) / sticky bar (mobile) ----------
     Both hide while a primary inline WhatsApp CTA is on screen, so two green
     CTAs never compete: [data-wa-inline] hides both (hero, 404),
     [data-wa-inline="bar"] hides only the bar (precios, casos), and so do the
     Contacto band and the footer. */
  var waFloat = document.getElementById('waFloat');
  var mBar = document.getElementById('mBar');
  var visAll = 0, visBar = 0;
  function updateWa() {
    if (!waFloat || !mBar) return;
    var show = visAll === 0 && !menuOpen;
    var showBar = show && visBar === 0;
    waFloat.classList.toggle('show', show);
    mBar.classList.toggle('show', showBar);
    mBar.setAttribute('aria-hidden', showBar ? 'false' : 'true');
    mBar.querySelector('a').tabIndex = showBar ? 0 : -1;
  }
  if (waFloat && mBar) {
    var watch = function (el, barOnly) {
      var r = el.getBoundingClientRect();
      var seen = r.bottom > 0 && r.top < window.innerHeight;
      if (seen) { if (barOnly) visBar++; else visAll++; }
      new IntersectionObserver(function (entries) {
        var v = entries[0].isIntersecting;
        if (v === seen) return;
        seen = v;
        var d = v ? 1 : -1;
        if (barOnly) visBar += d; else visAll += d;
        updateWa();
      }, { threshold: 0 }).observe(el);
    };
    if ('IntersectionObserver' in window) {
      each('[data-wa-inline]', function (el) { watch(el, el.getAttribute('data-wa-inline') === 'bar'); });
      ['contacto', 'footer'].forEach(function (id) { var el = document.getElementById(id); if (el) watch(el, false); });
    }
    updateWa();
  }

  /* With reduced motion every animated component starts in its final state. */
  if (reduceMotion) each('[data-motion]', Motion.final);
})();
