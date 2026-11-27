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

  /* ---------- Hero activity feed (home) ---------- */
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

    var feedTimer = null, heroVisible = true;
    var pushEvent = function () {
      var row = makeRow(EVENTS[cursor % EVENTS.length]);
      cursor++;
      row.classList.add('enter');
      feedList.insertBefore(row, feedList.firstChild);
      requestAnimationFrame(function () { requestAnimationFrame(function () { row.classList.remove('enter'); }); });
      var items = feedList.querySelectorAll('.feed-item');
      if (items.length > 4) {
        var old = items[items.length - 1];
        old.classList.add('leave');
        setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, 520);
      }
      stampTimes();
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
    var syncFeed = function () {
      if (heroVisible && !document.hidden && !reduceMotion) { if (!feedTimer) feedTimer = setInterval(tick, 3200); }
      else if (feedTimer) { clearInterval(feedTimer); feedTimer = null; }
    };
    if (!reduceMotion) {
      new IntersectionObserver(function (entries) { heroVisible = entries[0].isIntersecting; syncFeed(); }, { threshold: 0.1 }).observe(feedCard);
      document.addEventListener('visibilitychange', syncFeed);
      syncFeed();
    }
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
        autoTimer = setTimeout(function () { autoTimer = null; if (!touched) setControl(true); }, 1200);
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
      o.panels.forEach(function (p, j) {
        if (act) { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', o.tabs[j].id); p.tabIndex = 0; }
        else { p.removeAttribute('role'); p.removeAttribute('aria-labelledby'); p.removeAttribute('tabindex'); p.removeAttribute('data-inactive'); }
      });
      if (act) select(idx);
    };
    var fromHash = function (scroll) {
      for (var j = 0; j < o.panels.length; j++) {
        if ('#' + o.panels[j].id === location.hash) {
          if (!on()) return;
          select(j);
          if (scroll && o.scrollTo) o.scrollTo.scrollIntoView({ block: 'start' });
          return;
        }
      }
      if (location.hash === '' && o.pushHash && on()) select(0);
    };
    o.tabs.forEach(function (t, j) { t.addEventListener('click', function () { select(j, { push: true }); }); });
    o.tabs[0].parentNode.addEventListener('keydown', function (e) {
      var k = e.key, next = null;
      if (k === 'ArrowRight' || k === 'ArrowDown') next = idx + 1; else if (k === 'ArrowLeft' || k === 'ArrowUp') next = idx - 1;
      else if (k === 'Home') next = 0; else if (k === 'End') next = o.tabs.length - 1;
      if (next === null) return;
      e.preventDefault(); select(next, { focus: true, push: true });
    });
    if (o.mq) { if (o.mq.addEventListener) o.mq.addEventListener('change', apply); else o.mq.addListener(apply); }
    apply();
    fromHash(false);
    // The browser's own anchor scroll runs after this script: scroll again once loaded.
    addEventListener('load', function () { setTimeout(function () { fromHash(true); }, 0); });
    addEventListener('popstate', function () { fromHash(false); });
    addEventListener('hashchange', function () { fromHash(true); });
    return { select: select };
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
    var setStage = function (i) {
      current = i;
      stages.forEach(function (s, j) { s.classList.toggle('is-active', j === i); s.classList.toggle('is-passed', j < i); });
      jpItems.forEach(function (it, j) { it.classList.toggle('is-on', j === i); });
      var h = track.offsetHeight || 1;
      journey.style.setProperty('--jp', Math.max(0, Math.min(1, (nodeY(stages[i]) - track.offsetTop) / h)).toFixed(3));
    };
    fitTrack();
    if (!reduceMotion) journey.classList.add('is-live');
    setStage(0);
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

  /* ---------- Casos: tabs below 1024px (ARIA tabs, arrows, swipe) ---------- */
  var casos = document.getElementById('casos');
  var caseTabs = casos ? Array.prototype.slice.call(casos.querySelectorAll('.case-tab')) : [];
  if (caseTabs.length) {
    var casePanels = caseTabs.map(function (t) { return document.getElementById(t.getAttribute('aria-controls')); });
    var mqTabs = window.matchMedia('(max-width: 1023px)');
    var caseIdx = 0;
    var selectCase = function (i, focus) {
      caseIdx = (i + caseTabs.length) % caseTabs.length;
      caseTabs.forEach(function (t, j) {
        var on = j === caseIdx;
        t.setAttribute('aria-selected', on ? 'true' : 'false');
        t.tabIndex = on ? 0 : -1;
        casePanels[j].toggleAttribute('data-inactive', !on);
        if (on && !reduceMotion) { casePanels[j].classList.remove('is-entering'); void casePanels[j].offsetWidth; casePanels[j].classList.add('is-entering'); }
      });
      if (focus) caseTabs[caseIdx].focus();
    };
    var applyTabs = function () {
      var on = mqTabs.matches;
      casos.classList.toggle('tabs-on', on);
      casePanels.forEach(function (p, j) {
        if (on) { p.setAttribute('role', 'tabpanel'); p.setAttribute('aria-labelledby', caseTabs[j].id); p.tabIndex = 0; p.classList.add('in'); }
        else { p.removeAttribute('role'); p.removeAttribute('aria-labelledby'); p.removeAttribute('tabindex'); p.removeAttribute('data-inactive'); p.classList.remove('is-entering'); }
      });
      if (on) selectCase(caseIdx, false);
    };
    caseTabs.forEach(function (t, j) { t.addEventListener('click', function () { selectCase(j, false); }); });
    casos.querySelector('.case-tabs').addEventListener('keydown', function (e) {
      var k = e.key, next = null;
      if (k === 'ArrowRight') next = caseIdx + 1; else if (k === 'ArrowLeft') next = caseIdx - 1;
      else if (k === 'Home') next = 0; else if (k === 'End') next = caseTabs.length - 1;
      if (next === null) return;
      e.preventDefault(); selectCase(next, true);
    });
    // Horizontal swipe on the case switches tabs. Panels use touch-action: pan-y,
    // so vertical scrolling stays with the browser.
    var sx = null, sy = 0;
    casePanels.forEach(function (p) {
      p.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') { sx = e.clientX; sy = e.clientY; } });
      p.addEventListener('pointercancel', function () { sx = null; });
      p.addEventListener('pointerup', function (e) {
        if (sx === null || !casos.classList.contains('tabs-on')) return;
        var dx = e.clientX - sx, dy = e.clientY - sy;
        sx = null;
        if (Math.abs(dx) > 56 && Math.abs(dx) > Math.abs(dy) * 1.5) selectCase(caseIdx + (dx < 0 ? 1 : -1), false);
      });
    });
    if (mqTabs.addEventListener) mqTabs.addEventListener('change', applyTabs); else mqTabs.addListener(applyTabs);
    applyTabs();
    // /casos#caseN (links from the home index): with tabs on, open that tab and bring the tabs into view.
    var fromHash = function () {
      if (!mqTabs.matches) return;
      for (var j = 0; j < casePanels.length; j++) {
        if ('#' + casePanels[j].id === location.hash) {
          selectCase(j, false);
          casos.querySelector('.case-tabs').scrollIntoView({ block: 'start' });
          return;
        }
      }
    };
    fromHash();
    // The browser's own anchor scroll runs after this script: scroll again once loaded.
    addEventListener('load', function () { setTimeout(fromHash, 0); });
    addEventListener('hashchange', fromHash);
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

})();
