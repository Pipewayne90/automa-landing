// Genera las páginas del sitio a partir de tools/content.js y tools/src/.
// Uso (desde la raíz del repo): node tools/build.js [archivo.html|legal]
// Los HTML y assets/site.css son salida: no se editan a mano.
const fs = require('fs'), path = require('path');
const REPO = path.resolve(__dirname, '..');
const SRC = path.join(__dirname, 'src');
const SITE = 'https://www.flowautoma.com';
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8').replace(/\r\n/g, '\n');
const { PAGES, ORG, MSG, EMAIL, PIXEL_ID, header, footer, tail, faqLd } = require('./content.js');

fs.mkdirSync(path.join(REPO, 'assets'), { recursive: true });
fs.writeFileSync(path.join(REPO, 'assets/site.css'), read('site.css'));

/* ---------------- sprite ---------------- */
const NEW_ICONS = [
  '    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>',
  '    <symbol id="i-sparkles" viewBox="0 0 24 24"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></symbol>',
  '    <symbol id="i-instagram" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></symbol>',
  '    <symbol id="i-sheet" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/></symbol>'
].join('\n');
const SPRITE = read('sprite.base.html').replace(/\n  <\/svg>\n$/, '\n' + NEW_ICONS + '\n  </svg>\n');

/* ---------------- head ---------------- */
function head(p) {
  const url = SITE + p.path;
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="color-scheme" content="only light">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
${p.preHead || ''}
  <!-- ===================== PRIMARY META ===================== -->
  <title>${p.title}</title>
  <meta name="description" content="${p.desc}">
  <meta name="author" content="Juan Campo">
  <meta name="robots" content="${p.noindex ? 'noindex, follow' : 'index, follow, max-snippet:-1, max-image-preview:large'}">
  <meta name="theme-color" content="#FAF9F6" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0A0F1A" media="(prefers-color-scheme: dark)">
${p.noindex ? '' : `
  <!-- ===================== CANONICAL & HREFLANG ===================== -->
  <link rel="canonical" href="${url}">
  <link rel="alternate" hreflang="es-co" href="${url}">
  <link rel="alternate" hreflang="x-default" href="${url}">
`}
  <!-- ===================== ICONS ===================== -->
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon-180.png">
  <link rel="manifest" href="/site.webmanifest">

  <!-- ===================== OPEN GRAPH ===================== -->
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Automa">
  <meta property="og:url" content="${url}">
  <meta property="og:locale" content="es_CO">
  <meta property="og:title" content="${p.ogTitle}">
  <meta property="og:description" content="${p.ogDesc || p.desc}">
  <meta property="og:image" content="${SITE}/og-image-1200x630.png">
  <meta property="og:image:type" content="image/png">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="Automa. La IA hace lo repetitivo. Tú sigues al mando.">

  <!-- ===================== TWITTER ===================== -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${p.ogTitle}">
  <meta name="twitter:description" content="${p.ogDesc || p.desc}">
  <meta name="twitter:image" content="${SITE}/og-image-1200x630.png">
  <meta name="twitter:image:alt" content="Automa. La IA hace lo repetitivo. Tú sigues al mando.">

  <!-- ===================== FONTS & STYLES ===================== -->
  <link rel="preload" href="/fonts/geist-latin-v5.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
${p.extraHead || ''}</head>
`;
}

const ld = graph => ({ '@context': 'https://schema.org', '@graph': graph });
function page(p) {
  const graph = [ORG, ...(p.graph || []), ...(p.faq ? [faqLd(SITE + p.path, p.faq)] : [])];
  return head(p) + `
<body${PIXEL_ID ? ` data-pixel="${PIXEL_ID}"` : ''}>
${SPRITE}${header(p.path, p.msg)}
<main id="main">
${p.main.replace(/(\d) ([ap])\. m\./g, '$1\u00a0$2.\u00a0m.')}
</main>
${footer(p.msg)}${tail(p.msg)}
  <script type="application/ld+json">
${JSON.stringify(ld(graph), null, 2)}
  </script>
  <script src="/assets/site.js" defer></script>
</body>
</html>
`;
}

/* No single word on a last line: the last space of each block's text becomes a non-breaking
   space (spaces inside tags are skipped; the words do not change). Used for the legal pages,
   whose source text is never edited. */
function noWidow(html) {
  return html.replace(/<(p|li|h1|h2|h3|td)(\s[^>]*)?>([\s\S]*?)<\/\1>/g, (m, tag, attrs, inner) => {
    if (/<(p|li|ul|ol|div|table)\b/.test(inner)) return m;
    let inTag = false, last = -1;
    for (let i = 0; i < inner.length; i++) {
      const c = inner[i];
      if (c === '<') inTag = true;
      else if (c === '>') inTag = false;
      else if (!inTag && c === ' ' && /\S/.test(inner.slice(i + 1).replace(/<[^>]*>/g, ''))) last = i;
    }
    const words = inner.replace(/<[^>]*>/g, ' ').trim().split(/\s+/).length;
    if (last < 0 || words < 3) return m;
    return '<' + tag + (attrs || '') + '>' + inner.slice(0, last) + '&nbsp;' + inner.slice(last + 1) + '</' + tag + '>';
  });
}

/* Legal pages: keep the legal body markup and its own CSS; swap the shell. */
function legal(file) {
  const src = fs.readFileSync(path.join(SRC, 'legal', file), 'utf8').replace(/\r\n/g, '\n');
  const keepHead = src.slice(src.indexOf('<title>'), src.indexOf('<!-- PWA & Theme -->')).trimEnd();
  const wrapStart = src.indexOf('  <div class="legal-wrapper">');
  const wrapEnd = src.indexOf('  <!-- FOOTER -->');
  if (wrapStart < 0 || wrapEnd < 0) throw new Error('legal markers missing in ' + file);
  const body = src.slice(wrapStart, wrapEnd).trimEnd().replace(/href="index\.html"/g, 'href="/"').replace(/href="(privacidad|terminos)\.html/g, 'href="/$1');
  const legalCss = read('legal.css');
  // Grid: the header across the container, then 4/8 — an index of the sections that stays in view |
  // the text. Headings only get ids for the index; the legal text is unchanged.
  let n = 0; const toc = [];
  let laid = body
    .replace(/<h2>([^<]*)<\/h2>/g, (m, t) => { n++; toc.push(`          <li><a href="#s${n}">${t}</a></li>`); return `<h2 id="s${n}">${t}</h2>`; })
    .replace('  <div class="legal-wrapper">', '  <div class="legal-wrapper container">');
  laid = laid.replace('    <!-- CONTENT -->\n', `    <div class="legal-layout">
      <nav class="legal-toc" aria-label="Contenido">
        <ol>
${toc.join('\n')}
        </ol>
      </nav>

    <!-- CONTENT -->
`);
  if (!/ {4}<\/div>\n {2}<\/div>$/.test(laid) || !n) throw new Error('legal layout markers in ' + file);
  laid = laid.replace(/ {4}<\/div>\n {2}<\/div>$/, '    </div>\n    </div>\n  </div>');
  let tables = 0;
  const bodyMail = noWidow(laid).replace(/class="table-wrap"/g, () => `class="table-wrap" tabindex="0" role="region" aria-label="Tabla ${++tables}"`).replace(/flowautomainfo@gmail[.]com/g, EMAIL);
  return `<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8">
  <meta name="color-scheme" content="only light">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">

  ${keepHead.replace(/https:\/\/www\.flowautoma\.com\/(privacidad|terminos)\.html/g, SITE + '/$1')}

  <meta name="theme-color" content="#FAF9F6" media="(prefers-color-scheme: light)">
  <meta name="theme-color" content="#0A0F1A" media="(prefers-color-scheme: dark)">
  <link rel="icon" type="image/svg+xml" href="/favicon.svg">
  <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon-180.png">
  <link rel="manifest" href="/site.webmanifest">

  <link rel="preload" href="/fonts/geist-latin-v5.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">

  <style>
${legalCss}  </style>
</head>

<body${PIXEL_ID ? ` data-pixel="${PIXEL_ID}"` : ''}>
  <!-- Icon sprite. Lucide icons (ISC License, lucide.dev) plus the WhatsApp mark. -->
${SPRITE}${header('', MSG.general)}
  <main id="main" class="legal">
${bodyMail}
  </main>

${footer(MSG.general)}${tail(MSG.general)}
  <script type="application/ld+json">
${JSON.stringify(ld([ORG]), null, 2).replace(/^/gm, '  ')}
  </script>
  <script src="/assets/site.js"></script>
</body>
</html>
`;
}

// Output is always LF, even when git checked tools/ out with CRLF.
const lf = s => s.replace(/\r\n/g, '\n');
const only = process.argv[2];
for (const p of PAGES) {
  if (only && only !== p.file) continue;
  fs.writeFileSync(path.join(REPO, p.file), lf(page(p)));
  console.log('wrote', p.file);
}
if (!only || only === 'legal') {
  // Legal text lives in tools/src/legal/ (the original pages); only the shell is swapped.
  for (const f of ['privacidad.html', 'terminos.html']) {
    fs.writeFileSync(path.join(REPO, f), lf(legal(f)));
    console.log('wrote', f);
  }
}
