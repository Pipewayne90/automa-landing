// Chrome through the DevTools protocol, Node built-ins only (WebSocket is global in Node 22+).
// Shared by verify.js and qa.js.
const fs = require('fs'), os = require('os'), path = require('path');
const { spawn } = require('child_process');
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

/* Static server (Vercel cleanUrls) for a run. */
function serve(port) {
  return spawn(process.execPath, [path.join(__dirname, 'serve.js'), path.join(__dirname, '..'), String(port)], { stdio: 'ignore' });
}

module.exports = { launch, newPage, serve, sleep, chromePath };
