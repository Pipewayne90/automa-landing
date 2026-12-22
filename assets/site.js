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
    var saved = null; try { saved = localStorage.getItem('automa-cookies'); } catch (e) {}
    var ck = null;
    var ask = function () {
      if (ck) return;
      ck = document.createElement('div'); ck.className = 'ck'; ck.setAttribute('role', 'region'); ck.setAttribute('aria-label', 'Aviso de cookies');
      ck.innerHTML = '<p>Usamos cookies de Meta para saber si nuestros anuncios funcionan. <a href="/privacidad#s11">Más información</a>.</p><div><button type="button">No, gracias</button><button type="button">Aceptar</button></div>';
      all('button', ck).forEach(function (b, k) {
        b.onclick = function () {
          var yes = k === 1; try { localStorage.setItem('automa-cookies', yes ? 'si' : 'no'); } catch (e) {}
          ck.remove(); ck = null;
          if (yes && !window.fbq) loadPixel();
          if (!yes && window.fbq) location.reload();
        };
      });
      document.body.appendChild(ck);
    };
    if (saved === 'si') loadPixel(); else if (saved !== 'no') ask();
    if ($('ckOpen')) $('ckOpen').onclick = ask;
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
  matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* ---------- demostración: corre una vez al verla; se puede adelantar, repetir o cambiar de negocio ---------- */
  var demo = $('demo');
  if (demo) (function () {
    var D = JSON.parse($('demoData').textContent), tabs = all('.tabs button', demo), msgs = all('.msg', demo), al = $('dAlert'), btn = $('demoBtn');
    var parts = msgs.concat(al), T = [], busy = false;
    function finish() { T.forEach(clearTimeout); T = []; busy = false; parts.forEach(function (e) { e.classList.add('on'); }); btn.textContent = 'Repetir'; }
    function play() {
      T.forEach(clearTimeout); T = []; if (still) return finish();
      parts.forEach(function (e) { e.classList.remove('on'); }); void demo.offsetWidth; busy = true; btn.textContent = 'Ver completo';
      [150, 1000, 1900, 2700, 3500].forEach(function (ms, i) { T.push(setTimeout(function () { parts[i].classList.add('on'); }, ms)); });
      T.push(setTimeout(finish, 3950));
    }
    function show(i) {
      var d = D[i]; tabs.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); });
      $('dName').textContent = d[0]; $('dTime').textContent = d[2]; msgs.forEach(function (m, k) { m.textContent = d[3][k]; });
      al.querySelector('strong').textContent = d[4][0]; al.querySelector('em').textContent = d[4][1]; play();
    }
    tabs.forEach(function (b, i) { b.onclick = function () { show(i); }; });
    btn.hidden = still; btn.onclick = function () { busy ? finish() : play(); };
    if (io && !still) { var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: .3 }); o.observe(demo); }
  })();

  /* ---------- la cuenta: horas al día x 24 días de trabajo ---------- */
  var cR = $('cR');
  if (cR) cR.oninput = function () {
    var v = +cR.value, h = v * 24, d = h / 8, t = String(v).replace('.', ',') + (v <= 1 ? ' hora al día' : ' horas al día');
    if (v === .5) t = 'Media hora al día';
    cR.style.setProperty('--v', (v - .5) / 5.5 * 100 + '%'); cR.setAttribute('aria-valuetext', t); $('cO').textContent = t; $('cH').textContent = h;
    $('cD').textContent = 'Son ' + String(d).replace('.', ',') + ' días de trabajo de 8 horas.';
    $('cA').href = wa('Hola Juan, hice la cuenta en la página: se me van unas ' + h + ' horas al mes en tareas repetitivas. Quiero ver qué se puede automatizar.');
  };
})();
