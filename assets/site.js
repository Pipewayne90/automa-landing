(function () {
  'use strict';
  var $ = function (i) { return document.getElementById(i); };
  var all = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var io = 'IntersectionObserver' in window;
  var wa = function (t) { return 'https://wa.me/573178878200?text=' + encodeURIComponent(t); };

  /* ---------- medición: píxel solo con permiso; el clic a WhatsApp es la conversión ---------- */
  var pixel = document.body.getAttribute('data-pixel');
  function loadPixel() {
    var n = window.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
    window._fbq = n; n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
    var s = document.createElement('script'); s.async = true; s.src = 'https://connect.facebook.net/en_US/fbevents.js'; document.head.appendChild(s);
    window.fbq('init', pixel); window.fbq('track', 'PageView');
  }
  if (pixel) {
    var ok = null; try { ok = localStorage.getItem('automa-cookies'); } catch (e) {}
    if (ok === 'si') loadPixel();
    else if (ok !== 'no') {
      var ck = document.createElement('div'); ck.className = 'ck'; ck.setAttribute('role', 'region'); ck.setAttribute('aria-label', 'Aviso de cookies');
      ck.innerHTML = '<p>Usamos una cookie de Meta para saber si nuestros anuncios funcionan. Más detalles en la <a href="/privacidad">Política de Privacidad</a>.</p><div><button type="button">No, gracias</button><button type="button">Aceptar</button></div>';
      all('button', ck).forEach(function (b, i) { b.onclick = function () { try { localStorage.setItem('automa-cookies', i ? 'si' : 'no'); } catch (e) {} if (i) loadPixel(); ck.remove(); }; });
      document.body.appendChild(ck);
    }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-wa]');
    if (a && window.fbq) window.fbq('track', 'Contact', { pagina: location.pathname });
  });

  /* ---------- encabezado y menú ---------- */
  var top = $('top-bar'), burger = $('burger'), menu = $('menu');
  function setMenu(open) {
    menu.hidden = !open; burger.setAttribute('aria-expanded', open); burger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    document.documentElement.style.overflow = open ? 'hidden' : '';
  }
  burger.onclick = function () { setMenu(menu.hidden); };
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); burger.focus(); } });
  top.addEventListener('focusout', function (e) { if (!menu.hidden && e.relatedTarget && !top.contains(e.relatedTarget)) setMenu(false); });
  matchMedia('(min-width: 961px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* ---------- barra de WhatsApp en celular: fuera cuando ya hay un botón a la vista ---------- */
  var bar = $('bar'), seen = [];
  if (io) {
    var barObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { var i = seen.indexOf(e.target); if (e.isIntersecting && i < 0) seen.push(e.target); if (!e.isIntersecting && i >= 0) seen.splice(i, 1); });
      bar.classList.toggle('show', !seen.length);
    });
    all('[data-bar], .total, .day, .contact, .foot').forEach(function (e) { barObs.observe(e); });
  }

  /* ---------- entradas: solo se esconde lo que está debajo de la pantalla ---------- */
  if (io && !still) {
    var inObs = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { inObs.unobserve(e.target); e.target.classList.add('in-view'); e.target.classList.remove('wait-in'); } });
    }, { threshold: .18 });
    all('[data-in]').forEach(function (e) { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('wait-in'); inObs.observe(e); } });
  }

  /* ---------- frase de contacto ---------- */
  var biz = $('biz'), task = $('task'), say = $('sayBtn');
  function sync() { if (say) say.href = wa('Hola Juan, tengo ' + biz.value + ' y quiero dejar de ' + task.value + '.'); }
  if (biz) { biz.onchange = task.onchange = sync; sync(); }

  /* ---------- demostración ---------- */
  var demo = $('demo');
  if (demo) (function () {
    var D = JSON.parse($('demoData').textContent), tabs = all('.tabs button', demo), cols = all('.col', demo), btn = $('demoBtn');
    var msgs = all('.msg', demo), sys = all('.d-sys li', demo), you = demo.querySelector('.d-you'), T = [], cur = 0, busy = false;
    var parts = cols.concat(msgs, sys, [you]);
    var on = function (e) { e.classList.add('on'); };
    function finish() { T.forEach(clearTimeout); T = []; parts.forEach(on); busy = false; btn.textContent = 'Repetir'; }
    function play() {
      T.forEach(clearTimeout); T = [];
      if (still) return finish();
      parts.forEach(function (e) { e.classList.remove('on'); }); void demo.offsetWidth;
      busy = true; btn.textContent = 'Ver completo';
      [[cols[0], 60], [msgs[0], 150], [cols[1], 900], [sys[0], 1000], [msgs[1], 1350], [msgs[2], 2250], [sys[1], 2650], [msgs[3], 3150], [sys[2], 3450], [cols[2], 3500], [you, 3950]].forEach(function (p) { T.push(setTimeout(on, p[1], p[0])); });
      T.push(setTimeout(finish, 4600));
    }
    function show(i) {
      cur = i; var d = D[i];
      tabs.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
      msgs.forEach(function (m, k) { m.textContent = d.chat[k]; });
      sys.forEach(function (l, k) { l.lastElementChild.textContent = d.sys[k]; });
      all('strong,span,em', you).forEach(function (e, k) { e.textContent = d.you[k]; });
      biz.selectedIndex = d.biz; task.selectedIndex = d.task; sync();
      play();
    }
    tabs.forEach(function (b, i) { b.onclick = function () { show(i); b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: still ? 'auto' : 'smooth' }); }; });
    btn.hidden = still; btn.onclick = function () { busy ? finish() : play(); };
    if (io && !still) { var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: .25 }); o.observe(demo); }
  })();

  /* ---------- la cuenta ---------- */
  if ($('c0')) (function () {
    var inputs = all('.sl input'), cells = all('#cal i'), shown = 58, raf;
    function calc() {
      var min = 0; inputs.forEach(function (r, i) { min += +r.value; r.style.setProperty('--v', r.value / 1.2 + '%'); $('co' + i).textContent = r.value + ' min al día'; });
      var h = Math.round(min * 24 / 60), d = Math.round(min * 24 / 480);
      $('cD').textContent = d === 0 ? 'Menos de un día de trabajo.' : d === 1 ? 'Es cerca de un día de trabajo completo.' : 'Son unos ' + d + ' días de trabajo completos.';
      cells.forEach(function (c, i) { c.classList.toggle('on', i < d); });
      $('calcBtn').href = wa('Hola Juan, hice la cuenta en la página: se me van unas ' + h + ' horas al mes en tareas repetitivas. Quiero ver qué se puede automatizar.');
      cancelAnimationFrame(raf);
      (function go() { shown += (h - shown) * .2; if (still || Math.abs(h - shown) < .5) shown = h; $('cH').textContent = Math.round(shown); if (shown !== h) raf = requestAnimationFrame(go); })();
    }
    inputs.forEach(function (r) { r.oninput = calc; }); calc();
  })();

  /* ---------- un día: el reloj avanza con el scroll y a las 6 se apaga la luz ---------- */
  var day = $('dia');
  if (day && !still) (function () {
    var ev = all('li', day), clock = $('clock'), ap = $('ampm'), queued = false;
    day.classList.add('live');
    function tick() {
      queued = false;
      var r = day.getBoundingClientRect(), span = r.height - innerHeight;
      var p = span > 50 ? Math.min(1, Math.max(0, -r.top / (span * .92))) : 1, m = Math.round((480 + p * 910) / 5) * 5;
      clock.textContent = ((m / 60 | 0) % 12 || 12) + ':' + ('0' + m % 60).slice(-2); ap.textContent = m < 720 ? 'a. m.' : 'p. m.';
      day.classList.toggle('night', m >= 1080);
      ev.forEach(function (e) { e.classList.toggle('on', +e.getAttribute('data-m') <= m); });
    }
    function q() { if (!queued) { queued = true; requestAnimationFrame(tick); } }
    addEventListener('scroll', q, { passive: true }); addEventListener('resize', q); tick();
  })();
  var stuck = function () { top.classList.toggle('stuck', scrollY > 8); };
  addEventListener('scroll', stuck, { passive: true }); stuck();
})();
