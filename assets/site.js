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
  matchMedia('(min-width: 901px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* ---------- un día: cuatro momentos que pasan una sola vez, se pausan y se pueden tocar ---------- */
  var scene = $('scene');
  if (scene) (function () {
    var D = JSON.parse($('sceneData').textContent), stops = all('.line button', scene), btn = $('sceneBtn');
    var t = scene.querySelector('.scene-t'), l = scene.querySelector('.scene-l'), msgs = all('.msg', scene), bar = scene.querySelector('.line');
    var cur = 0, timer = 0, swap = 0;
    function show(i) {
      cur = i; clearTimeout(swap); scene.classList.add('swap');
      stops.forEach(function (b, k) { b.setAttribute('aria-pressed', k === i); b.classList.toggle('past', k <= i); });
      bar.style.setProperty('--p', i / (D.length - 1));
      swap = setTimeout(function () {
        scene.setAttribute('data-i', i); t.textContent = D[i][0]; l.textContent = D[i][1];
        D[i][2].forEach(function (m, k) { msgs[k].className = 'msg ' + m[0]; msgs[k].textContent = m[1]; });
        scene.classList.remove('swap');
      }, still ? 0 : 280);
    }
    function stop() { clearInterval(timer); timer = 0; btn.textContent = cur === D.length - 1 ? 'Repetir' : 'Continuar'; }
    function play() { clearInterval(timer); btn.textContent = 'Pausar'; timer = setInterval(function () { show(cur + 1); if (cur === D.length - 1) stop(); }, 4200); }
    stops.forEach(function (b, i) { b.onclick = function () { show(i); stop(); }; });
    btn.onclick = function () { if (timer) return stop(); if (cur === D.length - 1) show(0); play(); };
    stops[0].classList.add('past'); btn.hidden = false;
    if (still || !io) return stop();
    var o = new IntersectionObserver(function (e) { if (e[0].isIntersecting) { o.disconnect(); play(); } }, { threshold: .5 }); o.observe(scene);
  })();
  var stuck = function () { top.classList.toggle('stuck', scrollY > 8); };
  addEventListener('scroll', stuck, { passive: true }); stuck();
})();
