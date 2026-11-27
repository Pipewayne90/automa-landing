// Guards: status codes, overflow, console errors, links/anchors, WhatsApp prefills,
// sticky bar on the first screen, legacy anchors and old URLs, forced dark.
// Node built-ins only: drives the installed Chrome through the DevTools protocol.
// Usage (from the repo root): node tools/verify.js [--shots <dir>]
//   CHROME=<path to chrome.exe> overrides the browser path.
const fs = require('fs'), os = require('os'), path = require('path'), zlib = require('zlib');
const { spawn } = require('child_process');

const PORT = 5199;
const BASE = 'http://localhost:' + PORT;
const SHOTS = process.argv.includes('--shots') ? process.argv[process.argv.indexOf('--shots') + 1] : null;
const PAGES = ['/', '/asesoria', '/soluciones', '/casos', '/precios', '/nosotros', '/privacidad', '/terminos', '/no-existe'];
const WIDTHS = [360, 390, 768, 1024, 1440];
const MSG = {
  general: 'Hola Juan, vi la página de Automa y quiero automatizar un proceso de mi negocio.',
  asesoria: 'Hola Juan, quiero información sobre la asesoría de Automa.',
  soluciones: 'Hola Juan, vi las soluciones de Automa y quiero automatizar un proceso de mi negocio.',
  casos: 'Hola Juan, vi los casos de Automa y quiero algo así para mi negocio.',
  precios: 'Hola Juan, quiero saber cuánto costaría automatizar un proceso de mi negocio.',
  diagnostico: 'Hola Juan, quiero un diagnóstico para mi negocio.',
  acompanamiento: 'Hola Juan, quiero información sobre el acompañamiento con IA.'
};
const EXPECT_WA = { '/': 'general', '/asesoria': 'asesoria', '/soluciones': 'soluciones', '/casos': 'casos', '/precios': 'precios', '/nosotros': 'general', '/privacidad': 'general', '/terminos': 'general', '/no-existe': 'general' };
// Pages with an inline WhatsApp CTA on the first screen: the mobile sticky bar must start hidden.
const BAR_HIDDEN_ON_LOAD = ['/', '/asesoria', '/casos'];

let fails = 0;
const fail = m => { fails++; console.log('FAIL', m); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------------- Chrome + DevTools protocol ---------------- */
function chromePath() {
  const c = [process.env.CHROME,
    'C:/Program Files/Google/Chrome/Application/chrome.exe',
    'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
    path.join(process.env.LOCALAPPDATA || '', 'Google/Chrome/Application/chrome.exe'),
    'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser'];
  const p = c.find(x => x && fs.existsSync(x));
  if (!p) throw new Error('Chrome not found. Set CHROME=<path>.');
  return p;
}

async function launch(extra = []) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'automa-cdp-'));
  const proc = spawn(chromePath(), ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + dir,
    '--no-first-run', '--no-default-browser-check', '--hide-scrollbars', '--mute-audio', ...extra, 'about:blank'], { stdio: 'ignore' });
  const portFile = path.join(dir, 'DevToolsActivePort');
  for (let i = 0; i < 200 && !fs.existsSync(portFile); i++) await sleep(50);
  await sleep(100);
  const [port, wsPath] = fs.readFileSync(portFile, 'utf8').split('\n');
  const ws = new WebSocket(`ws://127.0.0.1:${port}${wsPath}`);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const pending = new Map(), listeners = new Set();
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id) { const p = pending.get(m.id); if (!p) return; pending.delete(m.id); m.error ? p.rej(new Error(m.error.message)) : p.res(m.result); }
    else listeners.forEach(l => l(m));
  };
  // Every command times out, so a stalled page fails loudly instead of hanging the run.
  const send = (method, params = {}, sessionId) => new Promise((res, rej) => {
    const i = ++id;
    const t = setTimeout(() => { pending.delete(i); rej(new Error('CDP timeout: ' + method)); }, 30000);
    pending.set(i, { res: v => { clearTimeout(t); res(v); }, rej: e => { clearTimeout(t); rej(e); } });
    ws.send(JSON.stringify({ id: i, method, params, sessionId }));
  });
  ws.onclose = () => { for (const p of pending.values()) p.rej(new Error('CDP connection closed')); pending.clear(); };
  const close = async () => {
    try { await send('Browser.close'); } catch (e) {}
    ws.close(); await sleep(300); proc.kill();
    try { fs.rmSync(dir, { recursive: true, force: true }); } catch (e) {}
  };
  return { send, listeners, close };
}

async function newPage(b, { width, height, mobile, dark, reduced }) {
  const { targetId } = await b.send('Target.createTarget', { url: 'about:blank' });
  const { sessionId } = await b.send('Target.attachToTarget', { targetId, flatten: true });
  const s = (m, p) => b.send(m, p, sessionId);
  const pg = { errors: [], status: null, inflight: 0, lastNet: Date.now(), loaded: null };
  const on = m => {
    if (m.sessionId !== sessionId) return;
    const p = m.params;
    switch (m.method) {
      case 'Runtime.exceptionThrown': pg.errors.push(p.exceptionDetails.exception?.description || p.exceptionDetails.text); break;
      case 'Runtime.consoleAPICalled': if (p.type === 'error') pg.errors.push(p.args.map(a => a.value ?? a.description).join(' ')); break;
      case 'Log.entryAdded': if (p.entry.level === 'error' && !/404 \(Not Found\)/.test(p.entry.text)) pg.errors.push(p.entry.text); break;
      case 'Network.requestWillBeSent': pg.inflight++; pg.lastNet = Date.now(); break;
      case 'Network.loadingFinished': case 'Network.loadingFailed': pg.inflight = Math.max(0, pg.inflight - 1); pg.lastNet = Date.now(); break;
      case 'Network.responseReceived': if (p.type === 'Document' && p.frameId === targetId) pg.status = p.response.status; break;
      case 'Page.loadEventFired': if (pg.loaded) pg.loaded(); break;
    }
  };
  b.listeners.add(on);
  for (const d of ['Page', 'Runtime', 'Network', 'Log']) await s(d + '.enable');
  await s('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: !!mobile });
  if (mobile) await s('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
  if (dark) {
    await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'dark' }] });
    await s('Emulation.setAutoDarkModeOverride', { enabled: true });
  }
  if (reduced) await s('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-reduced-motion', value: 'reduce' }] });
  pg.goto = async url => {
    pg.status = null;
    const load = new Promise(r => { pg.loaded = r; });
    await s('Page.navigate', { url });
    await Promise.race([load, sleep(15000)]);
    // network idle: nothing in flight for 500 ms (max 5 s)
    const t0 = Date.now();
    while (Date.now() - t0 < 5000 && (pg.inflight > 0 || Date.now() - pg.lastNet < 500)) await sleep(50);
    return pg.status;
  };
  pg.eval = async (expr, arg) => {
    const expression = typeof expr === 'function' ? `(${expr})(${JSON.stringify(arg)})` : expr;
    const r = await s('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
    return r.result.value;
  };
  pg.screenshot = async () => Buffer.from((await s('Page.captureScreenshot', { format: 'png' })).data, 'base64');
  pg.close = async () => { b.listeners.delete(on); await b.send('Target.closeTarget', { targetId }); };
  return pg;
}

/* ---------------- PNG mean brightness (zlib only) ---------------- */
function meanBrightness(buf) {
  let pos = 8, w, h, bpp; const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos), type = buf.toString('ascii', pos + 4, pos + 8), data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      w = data.readUInt32BE(0); h = data.readUInt32BE(4);
      if (data[8] !== 8 || data[12] !== 0) throw new Error('unsupported PNG');
      bpp = { 2: 3, 6: 4 }[data[9]]; if (!bpp) throw new Error('unsupported PNG color type');
    } else if (type === 'IDAT') idat.push(data);
    pos += 12 + len;
  }
  const raw = zlib.inflateSync(Buffer.concat(idat)), stride = w * bpp, px = Buffer.alloc(stride * h);
  for (let y = 0; y < h; y++) {
    const f = raw[y * (stride + 1)], src = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1)), o = y * stride;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? px[o + x - bpp] : 0, up = y ? px[o - stride + x] : 0, c = y && x >= bpp ? px[o - stride + x - bpp] : 0;
      let v = src[x];
      if (f === 1) v += a; else if (f === 2) v += up; else if (f === 3) v += (a + up) >> 1;
      else if (f === 4) { const p = a + up - c, pa = Math.abs(p - a), pb = Math.abs(p - up), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? up : c; }
      px[o + x] = v & 255;
    }
  }
  let s = 0, n = 0;
  for (let y = 100; y < h; y += 37) for (let x = 0; x < w; x += 29) { const i = y * stride + x * bpp; s += (px[i] + px[i + 1] + px[i + 2]) / 3; n++; }
  return Math.round(s / n);
}

/* ---------------- guards ---------------- */
(async () => {
  const server = spawn(process.execPath, [path.join(__dirname, 'serve.js'), path.join(__dirname, '..'), String(PORT)], { stdio: 'ignore' });
  await sleep(400);
  const b = await launch();
  const links = new Set();
  try {
    // 1. status, overflow and console errors at every width; prefills at 1440; sticky bar at 390
    for (const w of WIDTHS) {
      const mobile = w < 768;
      for (const p of PAGES) {
        let page;
        try {
        page = await newPage(b, { width: w, height: mobile ? 800 : 900, mobile });
        console.log('checking', p, w);
        const status = await page.goto(BASE + p);
        if (p !== '/no-existe' && status !== 200) fail(`${p} status ${status}`);
        if (p === '/no-existe' && status !== 404) fail(`404 page status ${status}`);
        if (w === 390 && BAR_HIDDEN_ON_LOAD.includes(p)) {
          await sleep(500);
          const bar = await page.eval(() => document.querySelector('.m-bar').classList.contains('show'));
          if (bar) fail(`sticky bar visible on first screen ${p} @390`);
        }
        const H = await page.eval(() => document.documentElement.scrollHeight);
        for (let y = 0; y < H; y += 500) { await page.eval(v => scrollTo(0, v), y); await sleep(30); }
        const ov = await page.eval(() => {
          const W = document.documentElement.clientWidth, bad = [];
          if (document.documentElement.scrollWidth > W) bad.push('doc ' + document.documentElement.scrollWidth);
          document.querySelectorAll('main *, header *, footer *').forEach(el => {
            const r = el.getBoundingClientRect();
            const cls = typeof el.className === 'string' ? el.className : '';
            if (r.width && (r.right > W + 1 || r.left < -1) && getComputedStyle(el).position !== 'fixed' && !el.closest('.table-wrap, .mobile-panel, .skip-link, .band-glow, .hero-glow, .portrait, .avatar') && !/glow/.test(cls)) bad.push((cls || el.tagName) + ' ' + Math.round(r.right));
          });
          return bad.slice(0, 5);
        });
        if (ov.length) fail(`overflow ${p} @${w}: ${ov.join('; ')}`);
        if (page.errors.length) fail(`console ${p} @${w}: ${page.errors.join(' | ')}`);
        if (w === 1440) {
          const data = await page.eval(() => [...document.querySelectorAll('a[href]')].map(a => ({ href: a.getAttribute('href'), abs: a.href, target: a.target, rel: a.rel, id: a.id, waMsg: a.getAttribute('data-wa-msg') })));
          const want = MSG[EXPECT_WA[p]];
          for (const a of data) {
            if (a.abs.startsWith('https://wa.me/')) {
              const u = new URL(a.abs), t = u.searchParams.get('text');
              const exp = a.id === 'ctaPricing' ? MSG.precios : a.waMsg ? MSG[a.waMsg] : want;
              if (u.pathname !== '/573178878200' || t !== exp) fail(`wa ${p} #${a.id}: ${t}`);
            } else if (/^https?:/.test(a.href) && !a.abs.startsWith(BASE)) {
              if (a.target !== '_blank' || !/noopener/.test(a.rel)) fail(`external without new tab/noopener ${p}: ${a.href}`);
              links.add(a.href);
            } else if (a.href.startsWith('/') || a.href.startsWith('#')) {
              links.add(new URL(a.href, BASE + p).href.replace(BASE, ''));
            }
          }
          // sector chips append the sector to the contact prefill
          if (await page.eval(() => !!document.querySelector('.js-chip'))) {
            await page.eval(() => document.querySelector('.js-chip').click());
            const t = new URL(await page.eval(() => document.querySelector('#ctaContact').href)).searchParams.get('text');
            if (t !== want + '\n\nSector: Restaurante') fail(`chip prefill ${p}: ${t}`);
          }
        }
        } catch (e) { fail(p + ' @' + w + ': ' + e.message); }
        if (page) await page.close().catch(() => {});
      }
      console.log('widths done', w);
    }

    // 2. internal links and anchors resolve
    const page = await newPage(b, { width: 1280, height: 900 });
    let n = 0;
    for (const l of [...links].sort()) {
      if (/^https?:|^mailto:|^tel:/.test(l) || l === '/no-existe#main') continue;
      const [pathPart, hash] = l.split('#');
      const st = await page.goto(BASE + pathPart); n++;
      if (st !== 200) { fail(`link ${l} -> ${st}`); continue; }
      if (hash && !(await page.eval(h => !!document.getElementById(h), hash))) fail(`anchor missing ${l}`);
    }
    console.log('internal links checked:', n);
    console.log('external links:', [...links].filter(l => /^https?:/.test(l)).join(', '));

    // 3. legacy one-page anchors and old .html URLs
    const legacy = { '#top': '/#top', '#problema': '/#problema', '#servicios': '/soluciones', '#proceso': '/soluciones#proceso', '#confianza': '/soluciones#confianza', '#nosotros': '/nosotros', '#casos': '/#casos', '#inversion': '/precios', '#faq': '/precios#faq', '#contacto': '/#contacto' };
    for (const [h, want] of Object.entries(legacy)) {
      const lp = await newPage(b, { width: 1280, height: 900 });
      await lp.goto(BASE + '/' + h);
      await sleep(400);
      const got = (await lp.eval(() => location.href)).replace(BASE, '');
      const id = want.split('#')[1];
      if (got !== want) fail(`legacy ${h} -> ${got} (want ${want})`);
      else if (id && !(await lp.eval(i => !!document.getElementById(i), id))) fail(`legacy ${h} target missing`);
      await lp.close();
    }
    for (const [old, want] of [['/index.html', '/'], ['/privacidad.html', '/privacidad'], ['/terminos.html', '/terminos']]) {
      await page.goto(BASE + old);
      const got = (await page.eval(() => location.href)).replace(BASE, '');
      if (got !== want) fail(`old url ${old} -> ${got}`);
    }
    console.log('legacy anchors and old URLs checked');
    await page.close();

    // 4. Behavior: Casos selector, Asesoría segmented control, Soluciones journey
    const casosState = () => ({
      sel: document.querySelector('.ci-row[aria-selected="true"]')?.id,
      roles: document.getElementById('caseIndex').getAttribute('role') + '/' + document.getElementById('tabCase1').getAttribute('role'),
      vis: [...document.querySelectorAll('.case-row')].filter(e => { const c = getComputedStyle(e); return c.display !== 'none' && c.visibility !== 'hidden'; }).map(e => e.id).join(','),
      hash: location.hash, focus: document.activeElement?.id,
      below: Math.round(document.querySelector('.next-step').getBoundingClientRect().top + scrollY)
    });
    for (const w of [1440, 390]) {
      const cp = await newPage(b, { width: w, height: w < 768 ? 844 : 900, mobile: w < 768 });
      await cp.goto(BASE + '/casos#case3'); await sleep(500);
      const expect = async (label, sel, hash, extra) => {
        const st = await cp.eval(casosState);
        if (st.sel !== sel || st.vis !== sel.replace('tabCase', 'case') || st.hash !== hash || st.roles !== 'tablist/tab' || (extra && !extra(st))) fail(`casos @${w} ${label}: ${JSON.stringify(st)}`);
        return st;
      };
      const s0 = await expect('hash #case3', 'tabCase3', '#case3');
      await cp.eval(() => document.getElementById('tabCase2').click()); await sleep(400);
      const s1 = await expect('click case 2', 'tabCase2', '#case2');
      await cp.eval(() => { document.getElementById('tabCase2').focus(); document.getElementById('caseIndex').dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true })); }); await sleep(400);
      await expect('ArrowRight', 'tabCase3', '#case3', st => st.focus === 'tabCase3');
      await cp.eval(() => history.back()); await sleep(500);
      await expect('back', 'tabCase2', '#case2');
      await cp.eval(() => history.back()); await sleep(500);
      await expect('back again', 'tabCase3', '#case3');
      await cp.eval(() => history.forward()); await sleep(500);
      await expect('forward', 'tabCase2', '#case2');
      if (w >= 1024 && s0.below !== s1.below) fail(`casos @${w}: content below moved (${s0.below} -> ${s1.below})`);
      await cp.close();
    }
    console.log('casos selector checked (hash, click, keyboard, back/forward)');

    const ap = await newPage(b, { width: 390, height: 844, mobile: true });
    await ap.goto(BASE + '/asesoria'); await sleep(400);
    const cmpState = () => ({
      sw: getComputedStyle(document.querySelector('.compare-switch')).display,
      vis: [...document.querySelectorAll('.cmp-col')].filter(e => getComputedStyle(e).display !== 'none').map(e => e.id).join(','),
      sel: document.querySelector('.cmp-tab[aria-selected="true"]')?.id
    });
    let cs = await ap.eval(cmpState);
    if (cs.sw === 'none' || cs.vis !== 'diagnostico' || cs.sel !== 'cmpTab1') fail(`asesoria 390 initial: ${JSON.stringify(cs)}`);
    await ap.eval(() => document.getElementById('cmpTab2').click()); await sleep(300);
    cs = await ap.eval(cmpState);
    if (cs.vis !== 'acompanamiento' || cs.sel !== 'cmpTab2') fail(`asesoria 390 switch: ${JSON.stringify(cs)}`);
    await ap.goto(BASE + '/asesoria#diagnostico'); await sleep(600);
    cs = await ap.eval(cmpState);
    if (cs.vis !== 'diagnostico' || cs.sel !== 'cmpTab1') fail(`asesoria 390 hash: ${JSON.stringify(cs)}`);
    await ap.close();
    const ad = await newPage(b, { width: 1440, height: 900 });
    await ad.goto(BASE + '/asesoria'); await sleep(400);
    cs = await ad.eval(cmpState);
    if (cs.sw !== 'none' || cs.vis !== 'diagnostico,acompanamiento') fail(`asesoria 1440 both columns: ${JSON.stringify(cs)}`);
    await ad.close();
    console.log('asesoria segmented control checked');

    for (const reduced of [false, true]) {
      const jp = await newPage(b, { width: 1440, height: 900, reduced });
      await jp.goto(BASE + '/soluciones'); await sleep(400);
      await jp.eval(() => { const e = document.getElementById('etapa-5'); scrollTo(0, e.getBoundingClientRect().top + scrollY - innerHeight / 2 + 60); });
      await sleep(900);
      const js = await jp.eval(() => {
        const j = document.getElementById('recorrido');
        return { live: j.classList.contains('is-live'), jp: getComputedStyle(j).getPropertyValue('--jp').trim(), active: document.querySelector('.stage.is-active')?.id,
          panel: document.querySelector('.jp-item.is-on')?.className, line: getComputedStyle(j.querySelector('.journey-track i')).transform };
      });
      // Line fully drawn: no transform, or scaleY within 1% of 1 (the tail of its 0.5 s transition).
      const sy = js.line === 'none' ? 1 : parseFloat(((js.line.match(/^matrix\(([^)]*)\)/) || [])[1] || '0,0,0,0').split(',')[3]);
      const full = sy >= 0.99;
      if (js.active !== 'etapa-5' || !/jp-fund/.test(js.panel || '') || !full) fail(`journey reduced=${reduced}: ${JSON.stringify(js)}`);
      if (!reduced && (!js.live || js.jp !== '1.000')) fail(`journey not live: ${JSON.stringify(js)}`);
      if (reduced && js.live) fail(`journey animates under reduced motion: ${JSON.stringify(js)}`);
      await jp.close();
    }
    console.log('journey checked (normal and reduced motion)');
  } finally { await b.close(); }

  // 4. forced dark: Chromium auto-dark must leave the pages light
  const bd = await launch(['--force-dark-mode', '--enable-features=WebContentsForceDark']);
  try {
    if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
    for (const p of PAGES) {
      const pd = await newPage(bd, { width: 390, height: 844, mobile: true, dark: true });
      await pd.goto(BASE + p);
      await sleep(300);
      const buf = await pd.screenshot();
      if (SHOTS) fs.writeFileSync(path.join(SHOTS, `forcedark-${p === '/' ? 'inicio' : p.slice(1)}-390.png`), buf);
      const bright = meanBrightness(buf);
      if (bright < 150) fail(`forced dark ${p}: mean brightness ${bright}`);
      console.log('forced dark', p, 'brightness', bright);
      await pd.close();
    }
  } finally { await bd.close(); server.kill(); }

  console.log(fails ? `\n${fails} FAILURES` : '\nALL GUARDS PASSED');
  process.exit(fails ? 1 : 0);
})().catch(e => { console.error(e); process.exit(2); });
