// Builds the site-v2 pages into the repo from shared partials.
// Usage (from the repo root): node tools/build.js [file.html|legal]
// Writes the pages and assets/site.css into the repo root. Legal text comes from tools/src/legal/.
const fs = require('fs'), path = require('path');
const REPO = path.resolve(__dirname, '..');
const SRC = path.join(__dirname, 'src');
const SITE = 'https://www.flowautoma.com';
const read = f => fs.readFileSync(path.join(SRC, f), 'utf8').replace(/\r\n/g, '\n');

/* ---------------- assets ---------------- */
fs.mkdirSync(path.join(REPO, 'assets'), { recursive: true });
fs.writeFileSync(path.join(REPO, 'assets/site.css'), read('site.base.css') + read('site.add.css') + read('site.v3.css') + read('site.v4.css') + read('site.v5.css') + read('site.type.css') + read('site.v6.css'));

/* ---------------- sprite ---------------- */
const NEW_ICONS = [
  '    <symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></symbol>',
  '    <symbol id="i-sparkles" viewBox="0 0 24 24"><path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z"/><path d="M20 3v4"/><path d="M22 5h-4"/><path d="M4 17v2"/><path d="M5 18H3"/></symbol>',
  '    <symbol id="i-instagram" viewBox="0 0 24 24"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><path d="M17.5 6.5h.01"/></symbol>',
  '    <symbol id="i-sheet" viewBox="0 0 24 24"><path d="M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"/><path d="M14 2v5a1 1 0 0 0 1 1h5"/><path d="M8 13h2"/><path d="M14 13h2"/><path d="M8 17h2"/><path d="M14 17h2"/></symbol>'
].join('\n');
const SPRITE = read('sprite.base.html').replace(/\n  <\/svg>\n$/, '\n' + NEW_ICONS + '\n  </svg>\n');

/* ---------------- shared partials ---------------- */
const NAV = [['/asesoria', 'Asesoría'], ['/soluciones', 'Soluciones'], ['/casos', 'Casos'], ['/precios', 'Precios'], ['/nosotros', 'Nosotros']];
const cur = (href, active) => href === active ? ' class="active" aria-current="page"' : '';
// The active item carries the indicator; it slides to the hovered item and, between pages, to the new item (View Transitions).
const navInd = (href, active) => href === active ? '<span class="nav-ind" aria-hidden="true"></span>' : '';
// Header aurora: three soft shapes behind the first screen of every page (site.v6.css). Paused until site.js runs it.
const AURORA = '  <div class="aurora is-paused" aria-hidden="true" data-motion="aurora" data-motion-kind="loop"><i></i><i></i><i></i></div>';
const withAurora = html => html.replace(/(<main id="main"[^>]*>)/, '$1\n' + AURORA);
const curM = (href, active) => href === active ? ' aria-current="page"' : '';

const header = active => `  <a class="skip-link" href="#main">Saltar al contenido</a>

  <!-- ============================================================
       NAVBAR (shared: identical on every page except the active link)
  ============================================================ -->
  <header>
    <nav class="nav" id="nav" aria-label="Navegación principal">
      <div class="nav-inner">
        <a href="/" class="wordmark" aria-label="Automa, inicio"><svg class="logo" viewBox="0 0 168.57 37.44" width="117.1" height="26" aria-hidden="true" focusable="false"><use href="#logo-automa-pequeno"/></svg></a>

        <div class="nav-links" id="navLinks">
${NAV.map(([h, t]) => `          <a href="${h}"${cur(h, active)}>${t}${navInd(h, active)}</a>`).join('\n')}
        </div>

        <div class="nav-right">
          <button class="burger" id="burger" type="button" aria-label="Abrir menú de navegación" aria-expanded="false" aria-controls="mobilePanel">
            <svg viewBox="0 0 20 14" aria-hidden="true" focusable="false"><path d="M0 1h20"/><path d="M0 7h20"/><path d="M0 13h20"/></svg>
          </button>
          <a class="btn btn-primary nav-cta js-wa" href="https://wa.me/573178878200" target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp">
            <svg aria-hidden="true" focusable="false"><use href="#i-wa"/></svg>
            <span>Escríbenos</span>
          </a>
        </div>
      </div>
    </nav>

    <div class="mobile-panel" id="mobilePanel">
${NAV.map(([h, t]) => `      <a class="m-link" href="${h}"${curM(h, active)}>${t}</a>`).join('\n')}
      <a class="btn btn-primary m-cta js-wa" href="https://wa.me/573178878200" target="_blank" rel="noopener noreferrer">
        <svg aria-hidden="true" focusable="false"><use href="#i-wa"/></svg>
        Escríbenos por WhatsApp
      </a>
    </div>
  </header>
`;

const ext = 'target="_blank" rel="noopener noreferrer"';
const { EMAIL } = require('./content.js');
const FOOTER = `  <!-- ============================================================
       FOOTER (shared: byte-identical on every page)
  ============================================================ -->
  <footer id="footer" class="footer">
    <div class="container">
      <div class="footer-grid grid12">
        <div class="footer-brand">
          <p class="wordmark"><svg class="logo" viewBox="0 0 169.23 37.44" width="135.6" height="30" role="img" aria-label="Automa"><use href="#logo-automa"/></svg></p>
          <p class="small">Automatización con inteligencia artificial para negocios reales. Bogotá, Colombia.</p>
        </div>
        <nav class="footer-nav" aria-label="Navegación del pie de página">
          <p class="footer-h">Navegación</p>
          <div class="footer-links two">
            <a href="/">Inicio</a>
            <a href="/asesoria">Asesoría</a>
            <a href="/soluciones">Soluciones</a>
            <a href="/casos">Casos</a>
            <a href="/precios">Precios</a>
            <a href="/nosotros">Nosotros</a>
            <a href="/precios#faq">Preguntas frecuentes</a>
          </div>
        </nav>
        <div class="footer-contact">
          <p class="footer-h">Contacto</p>
          <div class="footer-links">
            <a href="mailto:${EMAIL}">${EMAIL}</a>
            <a class="js-wa" href="https://wa.me/573178878200" ${ext} aria-label="Escríbenos por WhatsApp al +57 317 887 8200">+57 317 887 8200</a>
          </div>
          <p class="footer-h">Síguenos</p>
          <div class="footer-links">
            <a href="https://www.linkedin.com/company/flowautoma/" ${ext}>LinkedIn de Automa</a>
            <a href="https://www.linkedin.com/in/juancampoher/" ${ext}>LinkedIn de Juan Campo</a>
            <a href="https://www.instagram.com/automaflow.col/" ${ext}>Instagram</a>
          </div>
        </div>
      </div>
      <div class="footer-bottom">
        <p>&copy; 2026 Automa — C&amp;L RDM SAS · NIT 901713525</p>
        <div class="footer-legal">
          <a href="/privacidad">Política de Privacidad</a>
          <a href="/terminos">Términos y Condiciones</a>
        </div>
      </div>
    </div>
  </footer>

  <!-- ============================================================
       WHATSAPP — floating circle (≥768px) / sticky bar (<768px)
  ============================================================ -->
  <a class="wa-float js-wa" id="waFloat" href="https://wa.me/573178878200" ${ext} aria-label="Escríbenos por WhatsApp">
    <svg aria-hidden="true" focusable="false"><use href="#i-wa"/></svg>
  </a>
  <div class="m-bar" id="mBar">
    <a class="btn btn-primary js-wa" href="https://wa.me/573178878200" ${ext}>
      <svg aria-hidden="true" focusable="false"><use href="#i-wa"/></svg>
      Escríbenos por WhatsApp
    </a>
  </div>
`;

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
  <meta property="og:image:alt" content="Automa — Procesos que funcionan solos.">

  <!-- ===================== TWITTER ===================== -->
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${p.ogTitle}">
  <meta name="twitter:description" content="${p.ogDesc || p.desc}">
  <meta name="twitter:image" content="${SITE}/og-image-1200x630.png">
  <meta name="twitter:image:alt" content="Automa — Procesos que funcionan solos.">

  <!-- ===================== FONTS & STYLES ===================== -->
  <link rel="preload" href="/fonts/geist-latin-v5.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="/fonts/instrument-serif-latin-v5.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  <noscript><style>[data-motion-state="ready"] :is(.doc-row,.doc-foot,.mini-row,.bubble,.ok-pill,.bar,.act-row,tbody tr,.import-row,.mail-row,.extract-head,.iso-badge,.pull p){opacity:1!important}</style></noscript>
${p.extraHead || ''}</head>
`;
}

function page(p) {
  return head(p) + `
<body data-wa="${p.wa}">
  <!-- Icon sprite. Lucide icons (ISC License, lucide.dev) plus the WhatsApp mark. -->
${SPRITE}${header(p.active)}
${withAurora(p.main)}
${FOOTER}${p.jsonld ? `
  <!-- ============================================================
       JSON-LD
  ============================================================ -->
  <script type="application/ld+json">
${JSON.stringify(p.jsonld, null, 2).replace(/^/gm, '  ')}
  </script>
` : ''}
  <script src="/assets/site.js"></script>
</body>
</html>
`;
}

/* ---------------- reusable blocks ---------------- */
const waBtn = (cls, label, attrs = '') => `<a class="btn ${cls} js-wa"${attrs} href="https://wa.me/573178878200" ${ext}>
              <svg aria-hidden="true" focusable="false"><use href="#i-wa"/></svg>
              ${label}
            </a>`;
const arrow = '<svg aria-hidden="true" focusable="false"><use href="#i-arrow"/></svg>';
// Text link. The last word and the arrow are kept together, so when the link wraps the arrow
// follows the last word instead of being pushed to the right edge.
const link = (href, text) => {
  const i = text.lastIndexOf(' ');
  const head = i < 0 ? '' : text.slice(0, i + 1), last = i < 0 ? text : text.slice(i + 1);
  return `<a class="link" href="${href}"><span>${head}<span class="nw">${last}${arrow}</span></span></a>`;
};

function contactBand(lead) {
  return `    <!-- ============================================================
         CONTACTO — DARK BAND
    ============================================================ -->
    <section id="contacto" class="band-wrap">
      <div class="band">
        <!-- Emerald flow lines, drawn by site.js around the content (decorative). -->
        <svg class="cflow" aria-hidden="true" focusable="false" data-motion="contacto" data-motion-kind="loop"></svg>
        <div class="container">
          <div class="contact-inner reveal">
            <p class="eyebrow">Contacto</p>
            <h2>Cuéntanos qué te está <em class="accent">quitando tiempo.</em></h2>
            <p class="lead">${lead || 'En la misma conversación te decimos si lo podemos automatizar, cuánto cuesta y cómo lo haríamos. Sin formularios y sin compromiso.'}</p>

            <div class="contact-founder">
              <img src="/avatar-juan-v1-224.jpg" alt="" width="48" height="48" loading="lazy" decoding="async">
              <p>Te responde Juan, el fundador.</p>
              <a class="link" href="/nosotros">Conoce a Juan${arrow}</a>
            </div>

            <p class="small chip-label" id="sectorLabel">¿En qué sector estás? (opcional)</p>
            <div class="chip-row" role="group" aria-labelledby="sectorLabel">
              <button type="button" class="chip js-chip" aria-pressed="false">Restaurante</button>
              <button type="button" class="chip js-chip" aria-pressed="false">Salud y bienestar</button>
              <button type="button" class="chip js-chip" aria-pressed="false">Fondo de inversión</button>
              <button type="button" class="chip js-chip" aria-pressed="false">Ecommerce</button>
              <button type="button" class="chip js-chip" aria-pressed="false">Servicios profesionales</button>
              <button type="button" class="chip js-chip" aria-pressed="false">Inmobiliaria</button>
              <button type="button" class="chip js-chip" aria-pressed="false">Concesionario</button>
              <button type="button" class="chip js-chip" aria-pressed="false">Otro</button>
            </div>

            <a class="btn btn-on-dark" id="ctaContact" href="https://wa.me/573178878200" ${ext}>
              <svg aria-hidden="true" focusable="false"><use href="#i-wa"/></svg>
              Escríbenos por WhatsApp
            </a>

            <div class="contact-secondary">
              <a href="mailto:${EMAIL}"><svg aria-hidden="true" focusable="false"><use href="#i-mail"/></svg>${EMAIL}</a>
              <a class="js-wa" href="https://wa.me/573178878200" ${ext} aria-label="Escríbenos por WhatsApp al +57 317 887 8200"><svg aria-hidden="true" focusable="false"><use href="#i-phone"/></svg>+57 317 887 8200</a>
            </div>
          </div>
        </div>
      </div>
    </section>
`;
}

// surface: extra section class (e.g. 'band-sand'), empty to stay on the canvas.
function faqBlock(qa, surface, title) {
  const items = qa.map(([q, aHtml], i) => {
    const k = i + 1, open = i === 0;
    return `          <div class="faq-item${open ? ' open' : ''}">
            <button class="faq-q" type="button" id="fq${k}" aria-expanded="${open}" aria-controls="fp${k}">
              <span class="faq-q-text">${q}</span>
              <span class="faq-toggle" aria-hidden="true"><svg><use href="#i-plus"/></svg></span>
            </button>
            <div class="faq-panel" id="fp${k}" role="region" aria-labelledby="fq${k}"${open ? '' : ' inert'}>
              <div><p class="body">${aHtml}</p></div>
            </div>
          </div>`;
  }).join('\n\n');
  return `    <!-- ============================================================
         FAQ — 4/8: heading column stays in view, questions on the right
    ============================================================ -->
    <section id="faq"${surface ? ` class="${surface}"` : ''}>
      <div class="container faq-split">
        <div class="faq-aside">
          <div class="faq-head reveal">
            <p class="eyebrow">Preguntas frecuentes</p>
            <h2>${title || 'Lo que siempre <em class="accent">nos preguntan.</em>'}</h2>
            <p class="lead">Si tu duda no está aquí, <a class="js-wa" href="https://wa.me/573178878200" ${ext}>escríbenos por&nbsp;WhatsApp</a>.</p>
          </div>
        </div>

        <div class="faq-list" id="faqList">
${items}
        </div>
      </div>
    </section>
`;
}

/* Page ending: a contextual next step. Eyebrow + one large serif sentence that is the link,
   with an inline arrow kept on the same line as the last words. */
const nextArrow = '<svg class="next-arrow" aria-hidden="true" focusable="false"><use href="#i-arrow"/></svg>';
const nextLine = line => /<\/em>$/.test(line) ? line.replace(/<\/em>$/, nextArrow + '</em>') : line + nextArrow;
function nextStep(line, href) {
  return `    <!-- ============================================================
         SIGUIENTE PASO
    ============================================================ -->
    <section class="next-step" aria-label="Siguiente paso">
      <div class="container next-grid">
        <p class="eyebrow reveal">Siguiente paso</p>
        <a class="next-link reveal" href="${href}">${nextLine(line)}</a>
      </div>
    </section>
`;
}
const stripTags = s => s.replace(/<[^>]+>/g, '');
const faqLd = (path, qa) => ({
  '@type': 'FAQPage', '@id': SITE + path + '#faq',
  mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: stripTags(a) } }))
});
const ld = graph => ({ '@context': 'https://schema.org', '@graph': graph });

/* ---------------- content ---------------- */
const C = require('./content.js')({ waBtn, link, arrow, ext, contactBand, faqBlock, nextStep });

const PAGES = [
  { file: 'index.html', path: '/', active: '/', wa: 'general', ...C.inicio },
  { file: 'asesoria.html', path: '/asesoria', active: '/asesoria', wa: 'asesoria', ...C.asesoria, jsonld: ld([C.ORG, faqLd('/asesoria', C.asesoria.faq)]) },
  { file: 'soluciones.html', path: '/soluciones', active: '/soluciones', wa: 'soluciones', ...C.soluciones, jsonld: ld([C.ORG]) },
  { file: 'casos.html', path: '/casos', active: '/casos', wa: 'casos', ...C.casos, jsonld: ld([C.ORG]) },
  { file: 'precios.html', path: '/precios', active: '/precios', wa: 'precios', ...C.precios, jsonld: ld([C.ORG, faqLd('/precios', C.precios.faq)]) },
  { file: 'nosotros.html', path: '/nosotros', active: '/nosotros', wa: 'general', ...C.nosotros, jsonld: ld([C.ORG]) },
  { file: '404.html', path: '/404', active: '', wa: 'general', noindex: true, ...C.notFound }
];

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
  const bodyMail = noWidow(laid).replace(/flowautomainfo@gmail[.]com/g, EMAIL);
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
  <link rel="preload" href="/fonts/instrument-serif-latin-v5.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="/assets/site.css">
  <noscript><style>[data-motion-state="ready"] :is(.doc-row,.doc-foot,.mini-row,.bubble,.ok-pill,.bar,.act-row,tbody tr,.import-row,.mail-row,.extract-head,.iso-badge,.pull p){opacity:1!important}</style></noscript>

  <style>
${legalCss}  </style>
</head>

<body data-wa="general">
  <!-- Icon sprite. Lucide icons (ISC License, lucide.dev) plus the WhatsApp mark. -->
${SPRITE}${header('')}
  <main id="main" class="ruled">
${AURORA}
${bodyMail}
  </main>

${FOOTER}
  <script type="application/ld+json">
${JSON.stringify(ld([C.ORG]), null, 2).replace(/^/gm, '  ')}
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
