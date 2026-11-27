// Static server that mimics Vercel cleanUrls: /x -> x.html, /x.html -> 308 /x, unknown -> 404.html
const http = require('http'), fs = require('fs'), path = require('path');
const root = path.resolve(process.argv[2] || path.join(__dirname, '..'));
const port = +(process.argv[3] || 5179);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain', '.json': 'application/json', '.webmanifest': 'application/manifest+json' };
let redirects = [];
try { redirects = (JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8')).redirects) || []; } catch (e) {}
http.createServer((req, res) => {
  let p = decodeURIComponent(req.url.split('?')[0]);
  for (const r of redirects) if (r.source === p) { res.writeHead(r.permanent === false ? 307 : 308, { Location: r.destination }); return res.end(); }
  if (p.endsWith('.html')) { const clean = p.replace(/(index)?\.html$/, ''); res.writeHead(308, { Location: clean || '/' }); return res.end(); }
  let f = path.join(root, p);
  if (p.endsWith('/')) f = path.join(f, 'index.html');
  else if (!path.extname(p)) f += '.html';
  if (!f.startsWith(path.normalize(root)) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) {
    const nf = path.join(root, '404.html');
    res.writeHead(404, { 'Content-Type': types['.html'] });
    return res.end(fs.existsSync(nf) ? fs.readFileSync(nf) : 'Not found');
  }
  res.writeHead(200, { 'Content-Type': types[path.extname(f)] || 'application/octet-stream' });
  res.end(fs.readFileSync(f));
}).listen(port, () => console.log('serving ' + root + ' on ' + port));
