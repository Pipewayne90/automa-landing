// Verifies the shared shell is byte-identical across pages (only the active nav state may differ).
// Usage (from the repo root): node tools/check-shell.js
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const REPO = path.resolve(__dirname, '..');
const files = ['index.html', 'asesoria.html', 'soluciones.html', 'casos.html', 'precios.html', 'nosotros.html', 'privacidad.html', 'terminos.html', '404.html'];
const parts = {
  sprite: s => s.match(/<svg width="0" height="0"[\s\S]*?\n  <\/svg>/),
  header: s => s.match(/<header>[\s\S]*?<\/header>/),
  footer: s => s.match(/<footer id="footer"[\s\S]*?<\/footer>/),
  waFixed: s => s.match(/<a class="wa-float[\s\S]*?<div class="m-bar"[\s\S]*?<\/div>/)
};
const norm = s => s.replace(/\r\n/g, '\n').replace(/ class="active" aria-current="page"/g, '').replace(/ aria-current="page"/g, '').split('<span class="nav-ind" aria-hidden="true"></span>').join('');
let ok = true;
for (const [name, fn] of Object.entries(parts)) {
  const hashes = {};
  for (const f of files) {
    const m = fn(fs.readFileSync(path.join(REPO, f), 'utf8'));
    if (!m) { console.log(`FAIL ${name}: missing in ${f}`); ok = false; continue; }
    const h = crypto.createHash('sha1').update(norm(m[0])).digest('hex').slice(0, 10);
    (hashes[h] = hashes[h] || []).push(f);
  }
  const groups = Object.keys(hashes).length;
  console.log(`${groups === 1 ? 'OK  ' : 'FAIL'} ${name}: ${groups === 1 ? 'identical in ' + files.length + ' pages' : JSON.stringify(hashes)}`);
  if (groups !== 1) ok = false;
}
// Active state: exactly the right link per page.
const expect = { 'asesoria.html': '/asesoria', 'soluciones.html': '/soluciones', 'casos.html': '/casos', 'precios.html': '/precios', 'nosotros.html': '/nosotros' };
for (const f of files) {
  const hdr = fs.readFileSync(path.join(REPO, f), 'utf8').match(/<header>[\s\S]*?<\/header>/)[0];
  const act = [...hdr.matchAll(/href="([^"]+)"[^>]*aria-current="page"/g)].map(m => m[1]);
  const want = expect[f] ? [expect[f], expect[f]] : [];
  const good = JSON.stringify(act) === JSON.stringify(want);
  if (!good) ok = false;
  console.log(`${good ? 'OK  ' : 'FAIL'} active ${f}: ${act.join(', ') || '(none)'}`);
}
console.log(ok ? '\nSHELL CHECK PASSED' : '\nSHELL CHECK FAILED');
process.exit(ok ? 0 : 1);
