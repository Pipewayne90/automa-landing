// Guardas del sitio: estado, desbordes, errores, enlaces y anclas, mensajes de WhatsApp,
// demostración, calculadora, reloj del día, menú y anclas antiguas. Solo Node + Chrome instalado.
// Uso (desde la raíz): node tools/verify.js      CHROME=<ruta> cambia el navegador.
const path = require('path');
const { spawn } = require('child_process');
const { launch, newPage } = require('./cdp.js');
const { MSG } = require('./content.js');
const PORT = 5198, BASE = 'http://localhost:' + PORT;
const PAGES = { '/': 'general', '/asesoria': 'asesoria', '/soluciones': 'soluciones', '/casos': 'casos', '/precios': 'precios', '/nosotros': 'general', '/privacidad': 'general', '/terminos': 'general', '/no-existe': 'general' };
const sleep = ms => new Promise(r => setTimeout(r, ms));
let fails = 0;
const check = (ok, m) => { if (!ok) { fails++; console.log('FALLA', m); } };
const text = href => new URL(href).searchParams.get('text');

(async () => {
  const server = spawn(process.execPath, [path.join(__dirname, 'serve.js'), path.join(__dirname, '..'), String(PORT)], { stdio: 'ignore' });
  await sleep(500);
  const b = await launch(), links = new Set();
  try {
    for (const w of [360, 390, 768, 1024, 1440]) for (const p of Object.keys(PAGES)) {
      const pg = await newPage(b, { width: w, height: 844, mobile: w < 768 });
      const st = await pg.goto(BASE + p);
      check(st === (p === '/no-existe' ? 404 : 200), `${p} estado ${st}`);
      const d = await pg.eval(() => ({ sw: document.documentElement.scrollWidth, h1: document.querySelectorAll('h1').length,
        wide: [...document.querySelectorAll('main *')].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && !e.closest('.tabs,.table-wrap,.photo'); }).slice(0, 3).map(e => e.className || e.tagName),
        a: [...document.querySelectorAll('a[href]')].map(a => ({ h: a.href, t: a.target, r: a.rel, top: !!a.closest('.top') })) }));
      check(d.sw <= w && !d.wide.length, `${p} @${w} desborda ${d.sw} ${d.wide}`);
      check(d.h1 === 1, `${p} tiene ${d.h1} h1`);
      check(!pg.errors.length, `${p} @${w} consola: ${pg.errors.join(' | ')}`);
      if (w === 1440) for (const a of d.a) {
        if (a.h.startsWith(BASE)) links.add(a.h.slice(BASE.length) || '/');
        else if (/^http/.test(a.h)) check(a.t === '_blank' && /noopener/.test(a.r), `${p} externo sin noopener ${a.h}`);
        if (a.h.includes('wa.me')) { check(a.h.includes('/573178878200?text=Hola%20Juan'), `${p} WhatsApp ${a.h}`); if (a.top) check(text(a.h) === MSG[PAGES[p]], `${p} mensaje ${text(a.h)}`); }
      }
      await pg.close();
    }
    const pg = await newPage(b, { width: 1280, height: 900 });
    for (const l of links) { if (l.startsWith('/no-existe')) continue; const [u, h] = l.split('#'); check(await pg.goto(BASE + (u || '/')) === 200, 'enlace ' + l); if (h) check(await pg.eval(i => !!document.getElementById(i), h), 'ancla ' + l); }
    for (const [h, want] of Object.entries({ '#servicios': '/soluciones', '#proceso': '/soluciones#proceso', '#confianza': '/soluciones#confianza', '#nosotros': '/nosotros', '#inversion': '/precios', '#faq': '/precios#faq', '#casos': '/#casos', '#contacto': '/#contacto' })) {
      const q = await newPage(b, { width: 1280, height: 900 }); await q.goto(BASE + '/' + h); await sleep(300);
      const got = (await q.eval(() => location.href)).replace(BASE, ''); check(got === want, `ancla antigua ${h} -> ${got}`); await q.close();
    }
    for (const n of [1, 2, 3, 4]) { await pg.goto(BASE + '/casos'); check(await pg.eval(i => !!document.getElementById('case' + i), n), 'case' + n); }

    await pg.goto(BASE + '/');
    await pg.eval(() => { document.querySelectorAll('.tabs button')[1].click(); document.getElementById('demoBtn').click(); });
    const demo = await pg.eval(() => ({ say: document.getElementById('sayBtn').href, all: document.querySelectorAll('.demo .msg.on').length, m: document.querySelector('.demo .msg').textContent }));
    check(/moto/.test(demo.m) && demo.all === 4 && text(demo.say) === 'Hola Juan, tengo un concesionario y quiero dejar de perseguir clientes.', 'demostración ' + JSON.stringify(demo));
    await pg.eval(() => { document.querySelectorAll('.sl input').forEach(i => { i.value = 120; i.dispatchEvent(new Event('input')); }); }); await sleep(900);
    const calc = await pg.eval(() => [document.getElementById('cH').textContent, document.querySelectorAll('#cal .on').length, document.getElementById('calcBtn').href]);
    check(calc[0] === '192' && calc[1] === 24 && /unas 192 horas/.test(text(calc[2])), 'calculadora ' + calc);
    const at = f => pg.eval(k => { const d = document.getElementById('dia'); scrollTo({ top: d.offsetTop + (d.offsetHeight - innerHeight) * k, behavior: 'instant' }); return new Promise(r => setTimeout(() => r([d.classList.contains('night'), document.getElementById('clock').textContent]), 200)); }, f);
    const m = await at(0), n = await at(1); check(!m[0] && m[1] === '8:00' && n[0] && n[1] === '11:10', 'reloj ' + m + n);
    const red = await newPage(b, { width: 1280, height: 900, reduced: true }); await red.goto(BASE + '/');
    check(await red.eval(() => !document.querySelector('.day.live,.wait-in') && document.querySelectorAll('.demo .msg.on').length === 4), 'movimiento reducido');
    const mob = await newPage(b, { width: 390, height: 844, mobile: true }); await mob.goto(BASE + '/');
    const menu = await mob.eval(() => { const b = document.getElementById('burger'), m = document.getElementById('menu'); b.click(); const o = !m.hidden; document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' })); return o && m.hidden && !document.getElementById('bar').classList.contains('show'); });
    check(menu, 'menú de celular o barra en la primera pantalla');
  } finally { await b.close(); server.kill(); }
  console.log(fails ? `\n${fails} FALLAS` : '\nTODO EN ORDEN'); process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
