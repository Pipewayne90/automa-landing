// Design QA. Node built-ins only: drives the installed Chrome through the DevTools protocol (cdp.js).
// Usage (from the repo root): node tools/qa.js [balance|type|widows|rhythm|taps|motion|surface|all]
//   balance  rule 1 (12-column grid, compositions, left edges, orphan shapes) at 1024/1280/1440
//   type     every text maps to a type token (main + footer, outside mockups) at 1440 and 390
//   widows   no single word on a last line, FAQs open, every case/format selected, 7 widths
//   rhythm   eyebrow→heading 16 · heading→lead 20/16 · header→content 48/32 on every page
//   taps     links/buttons >= 44px and no horizontal overflow at 360/390/768
//   motion   <= 2 autonomous animations per viewport, pauses (off-screen, hidden tab, button),
//            reduced motion final states, layout shift while everything plays
//   surface  canvas / sand / mint / dark: adjacent sections never share a surface, at most ~900px
//            of plain canvas in a row at 1440 (hero, page close and footer aside; the Soluciones
//            journey is a documented exception), grain only on the body and the sand
//            bands, dot grid only on one Sequence section, AA text on sand, bands full-bleed on phones
// Exit code 1 if anything is flagged.
const { launch, newPage, serve, sleep } = require('./cdp.js');

const PORT = 5198, BASE = 'http://localhost:' + PORT;
const PAGES = ['/', '/asesoria', '/soluciones', '/casos', '/precios', '/nosotros', '/privacidad', '/terminos', '/no-existe'];
const which = process.argv[2] || 'all';
const only = process.argv[3] ? process.argv[3].split(',') : null;
const pages = only || PAGES;
let flags = 0;
const flag = m => { flags++; console.log('  FLAG ' + m); };
const table = rows => rows.forEach(r => console.log('  ' + r.map(c => String(c).padEnd(c === r[0] ? 22 : 12)).join('')));

/* ---------------- in-page library ---------------- */
function QA_LIB() {
  const Q = window.__qa = {};
  // Illustrations: their inner text and shapes are not page typography or layout.
  Q.MOCK = '.mock-card,.dash,.doc-card,.wa-mock,.collage,.mini-mock,.jp-frame,.m-bar,.mobile-panel,.wa-float,.flow,.cflow,.aurora,.case-media';
  Q.vis = e => {
    if (!e.checkVisibility || !e.checkVisibility({ visibilityProperty: true, opacityProperty: true, contentVisibilityAuto: true })) return false;
    const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0;
  };
  Q.prep = o => {
    document.documentElement.classList.remove('reveal-on');
    document.querySelectorAll('.reveal').forEach(e => e.classList.add('in'));
    if (o && o.still) {
      const s = document.createElement('style');
      s.textContent = '*,*::before,*::after{transition:none!important;animation-duration:0s!important;animation-delay:0s!important;animation-iteration-count:1!important}';
      document.head.appendChild(s);
    }
    if (o && o.faq) document.querySelectorAll('.faq-item').forEach(i => { i.classList.add('open'); const p = i.querySelector('.faq-panel'); if (p) p.inert = false; });
    return true;
  };
  Q.grid = root => {
    const cs = getComputedStyle(root), r = root.getBoundingClientRect();
    const L = r.left + parseFloat(cs.paddingLeft), W = r.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const g = document.querySelector('.grid12'); const gap = g ? parseFloat(getComputedStyle(g).columnGap) || 24 : 24;
    const cw = (W - 11 * gap) / 12;
    return { L, W, R: L + W, C: L + W / 2, starts: [...Array(12)].map((_, i) => L + i * (cw + gap)) };
  };
  Q.label = e => {
    const t = (e.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 38);
    const c = typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.') : '';
    return `${e.tagName.toLowerCase()}${c}${t ? ' «' + t + '»' : ''}`;
  };
  // Components: checked as one block (their inside is not on the page grid).
  Q.COMP = '.mock-card,.ficha-card,.price-table,.legal-toc,.nf-links,.meta-row,.mock-panel,.jp-frame,.fstep,.flow-steps,.steps-wrap,.rules-card,.sol-strip .link,.doc-preview,.doc-card,.dash,.wa-mock,.collage-wrap,.collage,.compare,.plan,.plans,.step,.steps,.journey-steps,.stages,.journey-panel,.rules-panel,.faq-list,#faqList,.routes,.proj-list,.case-index,.case-media,.portrait,.chips,.contact-founder,.info-card,table,.meta-row,.btn,.btn-secondary,.nf-links,.flow,.assure,.head-actions,.hero-ctas,.closing-inner,.footer-links,.legal-toc,.sector-chips,.contact-secondary,.feed-card,.day-card,.next-link,.plans-foot,.stage-svc';
  Q.LEAF = 'p,h1,h2,h3,h4,li,figcaption,blockquote,a,button,img,figure,dt,dd,label';
  Q.isHeader = e => !!e.closest('.section-head,.page-head,.faq-head,.legal-hero,.casos-intro') || e.matches('.eyebrow,h1,h2,.lead,.hero-eyebrow');
  Q.stickyRect = e => {
    for (let a = e; a && a !== document.body; a = a.parentElement) {
      if (getComputedStyle(a).position === 'sticky') { const p = a.parentElement.getBoundingClientRect(), r = e.getBoundingClientRect(); return { left: r.left, right: r.right, top: p.top, bottom: p.bottom }; }
    }
    return e.getBoundingClientRect();
  };
  // Rule 1: compositions per horizontal band, left edges on column lines, orphan shapes.
  Q.balance = () => {
    const out = [];
    const sections = [...document.querySelectorAll('main > section, main > div > section, main > .legal-wrapper, footer')];
    for (const sec of sections) {
      // Every top-level container of the section (e.g. a header and a mint panel below it) is read together.
      const roots = sec.matches('.container') ? [sec] : [...sec.querySelectorAll('.container')].filter(c => Q.vis(c) && !c.parentElement.closest('.container'));
      if (!roots.length) continue;
      const root = roots[0];
      const G = Q.grid(root), name = sec.id ? '#' + sec.id : Q.label(sec).split(' ')[0];
      const centered = sec.id === 'contacto';
      // blocks for the bands
      const blocks = [];
      const walk = el => {
        for (const c of el.children) {
          if (!Q.vis(c)) continue;
          const cs = getComputedStyle(c);
          if (cs.position === 'absolute' || cs.position === 'fixed') continue;
          if (c.matches(Q.COMP) || (c.matches(Q.LEAF) && !c.querySelector('p,h1,h2,h3,h4,li,figure,blockquote'))) {
            const r = Q.stickyRect(c); blocks.push({ e: c, l: r.left, r: r.right, t: r.top, b: r.bottom, h: Q.isHeader(c) && !c.matches(Q.COMP + ',.btn') || c.closest('.head-actions') && Q.isHeader(c.closest('.head-actions')) });
          } else walk(c);
        }
      };
      roots.forEach(walk);
      blocks.sort((a, b) => a.t - b.t);
      const bands = [];
      for (const k of blocks) {
        // A caption belongs to the figure right above it (within 32px).
        const B = bands.find(x => k.t < x.b - 1 && k.b > x.t + 1) || (k.e.matches('.caption, figcaption') ? bands.filter(x => k.t >= x.b - 1 && k.t - x.b < 32).pop() : null);
        if (B) { B.l = Math.min(B.l, k.l); B.r = Math.max(B.r, k.r); B.t = Math.min(B.t, k.t); B.b = Math.max(B.b, k.b); B.k.push(k); }
        else bands.push({ l: k.l, r: k.r, t: k.t, b: k.b, k: [k] });
      }
      // merge bands created out of order
      bands.sort((a, b) => a.t - b.t);
      bands.forEach((B, i) => {
        const w = (B.r - B.l) / G.W;
        B.wide = w >= 0.6;
        B.w = w;
      });
      bands.forEach((B, i) => {
        if (B.wide) return;
        if (centered) { if (Math.abs((B.l + B.r) / 2 - G.C) > 4) out.push(`${name}: centered block off-center «${Q.label(B.k[0].e)}»`); return; }
        const header = B.k.every(k => k.h);
        const laterWide = bands.slice(i + 1).some(x => x.wide);
        if (header && laterWide) return;
        out.push(`${name}: narrow block ${Math.round(B.w * 100)}% of the container, right side empty — ${B.k.slice(0, 3).map(k => Q.label(k.e)).join(' + ')}`);
      });
      // left edges of layout nodes on column starts
      const nodes = [];
      const lw = el => {
        for (const c of el.children) {
          if (!Q.vis(c)) continue;
          const cs = getComputedStyle(c);
          if (cs.position === 'absolute' || cs.position === 'fixed') continue;
          nodes.push(c);
          if (c.matches(Q.COMP) || c.matches(Q.LEAF)) continue;
          const grid = /grid/.test(cs.display) && cs.gridTemplateColumns.split(' ').length >= 2;
          const column = /^(block|flow-root)$/.test(cs.display) || (/flex/.test(cs.display) && /column/.test(cs.flexDirection)) || /grid/.test(cs.display);
          if (grid || column) lw(c);
        }
      };
      if (!centered) {
        roots.forEach(lw);
        const seen = new Set();
        for (const n of nodes) {
          const x = n.getBoundingClientRect().left;
          if (G.starts.some(s => Math.abs(s - x) <= 2)) continue;
          const key = Math.round(x);
          if (seen.has(key + n.tagName)) continue; seen.add(key + n.tagName);
          out.push(`${name}: left edge ${Math.round(x - G.L)}px from the container edge (not a column line) — ${Q.label(n)}`);
        }
      }
    }
    // Orphan shapes: painted boxes without content outside components, pseudo-elements, cut shapes.
    const PAINT_OK = '.panel-mint,.band,.band-sand,.grid-dots,.aurora,.flow,.cflow,.portrait,.switch,.switch-track,.switch-knob,.tile,.live-dot,.step-dot,.skel,.skel-l,.doc-bar,.chk,.ok-pill,.mini-pill,.mini-dot,.stage-node,.journey-track,.journey-track i,.faq-icon,.faq-q span,.ci-row,.cmp-tab,.compare-switch,.chip,.avatar,.motion-toggle,.feed-sample i,.next-arrow,.route-arrow,.steps-flow,.steps-flow *,.rule-bar,.plan-rec';
    const COMPO = Q.MOCK + ',' + Q.COMP + ',header,.nav';
    document.querySelectorAll('main, main *, footer *').forEach(e => {
      if (!Q.vis(e)) return;
      const inComp = e.closest(COMPO) && !e.matches(COMPO);
      const cs = getComputedStyle(e);
      const painted = cs.backgroundColor !== 'rgba(0, 0, 0, 0)' || cs.backgroundImage !== 'none' || cs.boxShadow !== 'none';
      if (painted && !inComp && !e.matches(PAINT_OK) && !e.matches(COMPO)) {
        const content = (e.textContent || '').trim() || e.querySelector('img,svg,video,canvas,input,button,a');
        if (!content) out.push(`orphan shape: ${Q.label(e)} (painted, no content, not part of a component)`);
      }
      for (const pe of ['::before', '::after']) {
        const ps = getComputedStyle(e, pe);
        if (ps.content === 'none' || ps.content === 'normal' || ps.display === 'none') continue;
        const pp = ps.backgroundColor !== 'rgba(0, 0, 0, 0)' || ps.backgroundImage !== 'none' || ps.boxShadow !== 'none';
        if (!pp) continue;
        if (e.closest(COMPO) || e.matches(PAINT_OK) || e.matches('.legal-content li') || e.closest('.faq-item,.route,.ci-row,.step,.nav-links,.plan--rec,.cmp-col,.proj-list,.routes,.next-step,.btn')) continue;
        out.push(`orphan pseudo-element: ${Q.label(e)}${pe}`);
      }
      // painted boxes cut by an ancestor that clips
      if (painted && !e.closest(Q.MOCK) && !e.matches('.aurora,.aurora *')) {
        const r = e.getBoundingClientRect();
        for (let a = e.parentElement; a && a !== document.documentElement; a = a.parentElement) {
          const as = getComputedStyle(a);
          if (as.overflowX === 'visible' && as.overflowY === 'visible') continue;
          const ar = a.getBoundingClientRect();
          const iw = Math.max(0, Math.min(r.right, ar.right) - Math.max(r.left, ar.left)), ih = Math.max(0, Math.min(r.bottom, ar.bottom) - Math.max(r.top, ar.top));
          const f = (iw * ih) / (r.width * r.height);
          if (f > 0 && f < 0.98 && !a.matches('.faq-panel > div, .chips, .case-list, .feed-list, .mock-card, body')) out.push(`cut shape: ${Q.label(e)} only ${Math.round(f * 100)}% visible inside ${Q.label(a).split(' ')[0]}`);
          break;
        }
      }
    });
    return [...new Set(out)];
  };
  // Type tokens: [family, size, weight, uppercase] at 1440 and at 390.
  Q.TOKENS = {
    1440: { display: ['serif', 92, 400], title: ['serif', 60, 400], heading: ['serif', 44, 400], subheading: ['serif', 30, 400], price: ['serif', 48, 400], lead: ['sans', 19, 400], body: ['sans', 16, 400], label: ['sans', 17, 500], button: ['sans', 17, 600], small: ['sans', 14, 400], caption: ['sans', 13, 400], eyebrow: ['sans', 12, 600, 1] },
    390: { display: ['serif', 44, 400], title: ['serif', 38, 400], heading: ['serif', 30, 400], subheading: ['serif', 24, 400], price: ['serif', 40, 400], lead: ['sans', 17, 400], body: ['sans', 17, 400], label: ['sans', 17, 500], button: ['sans', 17, 600], small: ['sans', 14, 400], caption: ['sans', 13, 400], eyebrow: ['sans', 12, 600, 1] }
  };
  Q.type = w => {
    const T = Q.TOKENS[w], combos = {}, bad = [];
    const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n; (n = tw.nextNode());) {
      const e = n.parentElement; if (!n.textContent.trim() || !e) continue;
      if (!e.closest('main, footer') || e.closest(Q.MOCK) || e.closest('svg,script,style,noscript') || !Q.vis(e)) continue;
      const cs = getComputedStyle(e);
      const fam = /Instrument Serif/i.test(cs.fontFamily) ? 'serif' : 'sans';
      const size = Math.round(parseFloat(cs.fontSize)), wt = +cs.fontWeight, up = cs.textTransform === 'uppercase' ? 1 : 0;
      const key = `${fam} ${size}/${wt}${up ? ' U' : ''}`;
      const tok = Object.keys(T).find(k => T[k][0] === fam && T[k][1] === size && T[k][2] === wt && (T[k][3] || 0) === up);
      if (!combos[key]) combos[key] = { tok: tok || '—', n: 0, ex: Q.label(e) };
      combos[key].n++;
      if (!tok) bad.push(`${key} ${Q.label(e)}`);
    }
    return { combos, bad: [...new Set(bad)].slice(0, 20) };
  };
  // Widows: a single word on the last line of a text block.
  Q.widows = () => {
    const SEL = 'main h1,main h2,main h3,main h4,main p,main li,main .route-title,main .route-line,main .next-link,main .faq-q-text,main .ci-title,main figcaption,main a.link,main .link,main blockquote,main dd,footer p';
    const out = [];
    document.querySelectorAll(SEL).forEach(el => {
      if (el.closest(Q.MOCK) || !Q.vis(el)) return;
      if (el.querySelector('h1,h2,h3,h4,p,li')) return;
      const words = [];
      const tw = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
      for (let n; (n = tw.nextNode());) {
        if (n.parentElement.closest('svg')) continue;
        const t = n.textContent, re = /[^\s ]+/g; let m;
        while ((m = re.exec(t))) {
          const rg = document.createRange(); rg.setStart(n, m.index); rg.setEnd(n, m.index + m[0].length);
          const rc = rg.getClientRects()[0]; if (rc && rc.width) words.push({ w: m[0], t: rc.top, b: rc.bottom, m: (rc.top + rc.bottom) / 2 });
        }
      }
      if (words.length < 2) return;
      const lines = [];
      words.forEach(x => { const L = lines.find(l => (x.m > l.t && x.m < l.b) || (l.m > x.t && l.m < x.b)); if (L) { L.n.push(x.w); L.t = Math.min(L.t, x.t); L.b = Math.max(L.b, x.b); } else lines.push({ t: x.t, b: x.b, m: x.m, n: [x.w] }); });
      lines.sort((a, b) => a.t - b.t);
      if (lines.length > 1 && lines[lines.length - 1].n.length === 1) out.push(`${Q.label(el).split(' ')[0]} «…${lines[lines.length - 2].n.slice(-3).join(' ')} / ${lines[lines.length - 1].n[0]}»`);
    });
    return out;
  };
  // Vertical rhythm inside header blocks.
  Q.rhythm = () => {
    const out = [];
    document.querySelectorAll('main .eyebrow').forEach(eb => {
      if (eb.closest(Q.MOCK) || !Q.vis(eb) || eb.closest('.stage,.case-row,.plan,.cmp-col')) return;
      const h = eb.nextElementSibling;
      if (!h || !/^H[12]$/.test(h.tagName)) return;
      const ebR = eb.getBoundingClientRect(), hR = h.getBoundingClientRect();
      const row = { where: Q.label(h).slice(0, 44), eh: Math.round(hR.top - ebR.bottom) };
      // The intro may sit right after the heading or in the next column block (home hero).
      let lead = h.nextElementSibling;
      if (!lead || !lead.matches('.lead')) {
        const sec = h.closest('section');
        lead = sec && [...sec.querySelectorAll('.lead')].find(l => Q.vis(l) && (h.compareDocumentPosition(l) & Node.DOCUMENT_POSITION_FOLLOWING) && l.getBoundingClientRect().top - hR.bottom < 64);
      }
      if (lead) row.hl = Math.round(lead.getBoundingClientRect().top - hR.bottom);
      const head = eb.parentElement;
      const isHead = head.matches('.section-head,.page-head,.faq-head,.casos-intro');
      if (isHead) {
        const cs = getComputedStyle(head.parentElement);
        const split = /grid/.test(cs.display) && cs.gridTemplateColumns.split(' ').length >= 2 && head.getBoundingClientRect().width < head.parentElement.getBoundingClientRect().width * 0.7;
        // Next visible block after the header, also across containers (a mint panel below a page header).
        let next = null;
        for (let a = head; a && !next && !a.matches('section, main'); a = a.parentElement) {
          let n = a.nextElementSibling;
          while (n && (!Q.vis(n) || getComputedStyle(n).position === 'absolute')) n = n.nextElementSibling;
          next = n;
        }
        if (split || head.closest('.faq-split')) row.hc = 'split';
        else if (next) row.hc = Math.round(next.getBoundingClientRect().top - head.getBoundingClientRect().bottom);
      }
      out.push(row);
    });
    return out;
  };
  // Tap targets.
  Q.taps = () => {
    const out = [];
    document.querySelectorAll('a[href], button, [role="tab"], [role="switch"], summary, input, select').forEach(e => {
      if (!Q.vis(e) || e.closest('[inert]')) return;
      const r = e.getBoundingClientRect();
      if (r.height < 44 || r.width < 44) out.push(`${Math.round(r.width)}×${Math.round(r.height)} ${Q.label(e)}`);
    });
    return out;
  };
  Q.overflow = () => {
    const w = document.documentElement.clientWidth, out = [];
    if (document.documentElement.scrollWidth > w) out.push(`page scrolls sideways: ${document.documentElement.scrollWidth} > ${w}`);
    document.querySelectorAll('main *, footer *, header *').forEach(e => {
      if (!Q.vis(e)) return;
      const r = e.getBoundingClientRect();
      if (r.right > w + 1 || r.left < -1) {
        for (let a = e.parentElement; a; a = a.parentElement) { const s = getComputedStyle(a); if (s.overflowX !== 'visible') return; }
        out.push(`${Q.label(e)} ${Math.round(r.left)}→${Math.round(r.right)}`);
      }
    });
    return out.slice(0, 8);
  };
  // Motion: autonomous animations (data-motion roots with kind loop/once) running inside the viewport.
  Q.running = () => {
    const vh = innerHeight, roots = new Map(), stray = [];
    document.getAnimations().forEach(a => {
      if (a.playState !== 'running') return;
      const t = a.effect && a.effect.target; if (!t) return;
      const root = t.closest('[data-motion]');
      // Transitions count only inside an autonomous component (reveals and hovers do not).
      if (a instanceof CSSTransition && (!root || !/^(loop|once)$/.test(root.getAttribute('data-motion-kind') || 'loop'))) return;
      if (!root) { stray.push(Q.label(t) + ' ' + (a.animationName || a.id || 'waapi')); return; }
      const kind = root.getAttribute('data-motion-kind') || 'loop';
      if (kind !== 'loop' && kind !== 'once') return;
      const r = root.getBoundingClientRect();
      const inView = r.bottom > 0 && r.top < vh && r.width > 0;
      // Parts of one component (e.g. the mockups of the Soluciones panel) share a group name.
      roots.set(root.getAttribute('data-motion-group') || root.getAttribute('data-motion'), { inView, kind });
    });
    return { inView: [...roots].filter(([, v]) => v.inView).map(([k]) => k), all: [...roots.keys()], stray: [...new Set(stray)] };
  };
  Q.cls = () => window.__cls || 0;

  /* ---- Surfaces: canvas (body + grain), sand (.band-sand), mint (.panel-mint), dark (Contacto band) ---- */
  Q.Y = e => { const r = e.getBoundingClientRect(); return [r.top + scrollY, r.bottom + scrollY]; };
  // Page close: the "Siguiente paso" / "Hablemos" sections and the footer end the page; they are not
  // a surface of their own, so they are left out of the adjacency check and of the canvas run.
  Q.CLOSE = 'main > section.next-step, main > section.closing';
  // Documented exception: the Soluciones stages journey (#recorrido) is the page's main content and
  // stays on the canvas by design (brief 16.x); it does not count towards the canvas run.
  Q.RUN_EXEMPT = '#recorrido';
  Q.surfaces = () => {
    const all = [...document.querySelectorAll('main > section')];
    const close = all.filter(sec => sec.matches(Q.CLOSE)), secs = all.filter(sec => !sec.matches(Q.CLOSE));
    const kind = sec => {
      if (sec.querySelector('.band')) return 'dark';
      if (sec.classList.contains('band-sand')) return 'sand';
      const p = sec.querySelector('.panel-mint');
      return p && p.getBoundingClientRect().height >= sec.getBoundingClientRect().height / 2 ? 'mint' : 'canvas';
    };
    const name = sec => sec.id ? '#' + sec.id : '.' + sec.className.trim().split(/\s+/)[0];
    const list = secs.map(sec => ({ name: name(sec), kind: kind(sec) }));
    // Longest run of plain canvas from the end of the hero to the page close (or the footer).
    const first = secs[0];
    let heroEnd;
    if (!first) { const h = document.querySelector('.legal-hero'); heroEnd = h ? Q.Y(h)[1] : 0; }
    else if (first.classList.contains('hero')) heroEnd = Q.Y(first)[1];
    else heroEnd = Q.Y(first.querySelector('.container > *') || first)[1];
    const solid = [...document.querySelectorAll('main > section.band-sand, .panel-mint, main .band, ' + Q.RUN_EXEMPT)].map(Q.Y).sort((a, b) => a[0] - b[0]);
    const exempt = [...document.querySelectorAll(Q.RUN_EXEMPT)].map(e => '#' + e.id);
    let y = heroEnd, run = 0, at = heroEnd;
    for (const [t, bt] of solid) { if (bt <= y) continue; if (t - y > run) { run = t - y; at = y; } y = Math.max(y, bt); }
    const foot = document.querySelector('body > footer, .footer');
    const end = close.length ? Q.Y(close[0])[0] : foot ? Q.Y(foot)[0] : document.documentElement.scrollHeight;
    if (end - y > run) { run = end - y; at = y; }
    return { list, close: close.map(name), exempt, run: Math.round(run), at: Math.round(at), doc: !first };
  };
  Q.surfaceRules = () => {
    const out = [];
    // Grain: only the body (canvas) and the sand bands paint it.
    for (const e of document.querySelectorAll('*')) {
      if (e === document.body || e.matches('main > section.band-sand')) continue;
      if (getComputedStyle(e).backgroundImage.includes('feTurbulence')) out.push('grain painted on ' + Q.label(e));
    }
    if (!getComputedStyle(document.body).backgroundImage.includes('feTurbulence')) out.push('body has no grain');
    // White cards, mockups and the dark band stay opaque, so the grain never shows on them.
    for (const e of document.querySelectorAll('.card-w,.fstep,.rules-card,.price-table,.ficha-card,.mock-card,.mock-panel,main .band')) {
      const a = (getComputedStyle(e).backgroundColor.match(/[\d.]+/g) || []).map(Number);
      if (!a.length || (a.length === 4 && a[3] < 1)) out.push('not opaque: ' + Q.label(e));
    }
    // Dot grid: at most one per page, only on a Sequence section.
    const dots = [...document.querySelectorAll('.grid-dots')];
    if (dots.length > 1) out.push(dots.length + ' dot grids (max 1)');
    dots.forEach(d => { if (!d.querySelector('.steps-wrap')) out.push('dot grid outside a Sequence section: ' + Q.label(d)); });
    return out;
  };
  // Text set directly on a sand band (not inside a white card): contrast against the sand and
  // against the sand under a dense grain speck (5% ink). AA: 4.5, or 3 for large text.
  Q.sandContrast = () => {
    const nums = c => (c.match(/[\d.]+/g) || []).map(Number);
    const lum = ([r, g, b]) => { const f = v => { v /= 255; return v <= .03928 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4; }; return .2126 * f(r) + .7152 * f(g) + .0722 * f(b); };
    const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
    const out = [];
    for (const band of document.querySelectorAll('main > section.band-sand')) {
      const sand = nums(getComputedStyle(band).backgroundColor).slice(0, 3);
      const speck = sand.map((v, i) => v * .95 + [11, 18, 32][i] * .05);
      for (const e of band.querySelectorAll('*')) {
        if (![...e.childNodes].some(n => n.nodeType === 3 && n.textContent.trim()) || !Q.vis(e)) continue;
        let bg = null;
        for (let a = e; a; a = a.parentElement) { const c = nums(getComputedStyle(a).backgroundColor); if (c.length === 3 || c[3] > 0) { bg = a; break; } }
        if (bg !== band) continue;
        const cs = getComputedStyle(e), col = nums(cs.color), al = col.length === 4 ? col[3] : 1;
        const fg = col.slice(0, 3).map((v, i) => v * al + speck[i] * (1 - al));
        const size = parseFloat(cs.fontSize), large = size >= 24 || (size >= 18.66 && +cs.fontWeight >= 700);
        const kind = e.closest('.eyebrow') ? 'eyebrow' : cs.color.replace(/\s/g, '') === 'rgb(71,85,105)' ? 'muted' : 'text';
        out.push({ kind, color: cs.color, label: Q.label(e), sand: +ratio(fg, sand).toFixed(2), speck: +ratio(fg, speck).toFixed(2), need: large ? 3 : 4.5 });
      }
    }
    return out;
  };
  Q.bleed = () => [...document.querySelectorAll('main > section.band-sand')].map(b => {
    const r = b.getBoundingClientRect(), W = document.documentElement.clientWidth;
    return Math.abs(r.left) < .5 && Math.abs(r.width - W) < .5 ? null : 'band ' + Q.label(b).slice(0, 40) + ' spans ' + Math.round(r.left) + '..' + Math.round(r.right) + ' of ' + W;
  }).filter(Boolean);
  return true;
}

/* ---------------- runner ---------------- */
async function open(b, url, opt) {
  const pg = await newPage(b, opt);
  await pg.goto(BASE + url);
  await pg.eval(QA_LIB);
  return pg;
}

async function balance(b) {
  console.log('\n=== a) balance and alignment (rule 1) ===');
  for (const w of [1024, 1280, 1440]) {
    let n = 0;
    for (const p of pages) {
      const pg = await open(b, p, { width: w, height: 900 });
      await pg.eval('__qa.prep({ still: true })'); await sleep(150);
      const r = await pg.eval('__qa.balance()');
      r.forEach(m => flag(`${p} @${w} ${m}`)); n += r.length;
      await pg.close();
    }
    console.log(`  @${w}: ${n} flags`);
  }
}

async function type(b) {
  console.log('\n=== b1) type tokens (main + footer, outside mockups) ===');
  for (const w of [1440, 390]) {
    const all = {};
    for (const p of pages) {
      const pg = await open(b, p, { width: w, height: w < 768 ? 844 : 900, mobile: w < 768 });
      await pg.eval('__qa.prep({ still: true, faq: true })'); await sleep(150);
      const r = await pg.eval(`__qa.type(${w})`);
      for (const [k, v] of Object.entries(r.combos)) { if (!all[k]) all[k] = { ...v, pages: new Set() }; all[k].n += 0; all[k].pages.add(p); }
      r.bad.forEach(m => flag(`${p} @${w} no token: ${m}`));
      await pg.close();
    }
    console.log(`  @${w}:`);
    table(Object.entries(all).sort((a, b) => a[1].tok.localeCompare(b[1].tok)).map(([k, v]) => [k, v.tok, [...v.pages].length + ' pages']));
  }
}

async function widows(b) {
  console.log('\n=== b2) widows (FAQs open, every case and format selected) ===');
  for (const w of [360, 390, 768, 1024, 1280, 1440, 1920]) {
    let n = 0;
    for (const p of pages) {
      const m = w < 768;
      const pg = await open(b, p, { width: w, height: m ? 844 : 900, mobile: m });
      await pg.eval('__qa.prep({ still: true, faq: true })'); await sleep(120);
      const found = new Set();
      const tabs = await pg.eval(`document.querySelectorAll('.ci-row, .compare.switch-on .cmp-tab').length`);
      for (let i = 0; i < Math.max(1, tabs); i++) {
        if (tabs) { await pg.eval(`document.querySelectorAll('.ci-row, .compare.switch-on .cmp-tab')[${i}].click()`); await sleep(120); }
        (await pg.eval('__qa.widows()')).forEach(x => found.add(x));
      }
      found.forEach(x => flag(`${p} @${w} widow ${x}`)); n += found.size;
      await pg.close();
    }
    console.log(`  @${w}: ${n} widows`);
  }
}

async function rhythm(b) {
  console.log('\n=== c) vertical rhythm (eyebrow→heading · heading→lead · header→content) ===');
  for (const w of [1440, 390]) {
    const exp = w < 768 ? { eh: 16, hl: 16, hc: 32 } : { eh: 16, hl: 20, hc: 48 };
    console.log(`  @${w} expected ${exp.eh} · ${exp.hl} · ${exp.hc}`);
    for (const p of pages) {
      const pg = await open(b, p, { width: w, height: w < 768 ? 844 : 900, mobile: w < 768 });
      await pg.eval('__qa.prep({ still: true })'); await sleep(120);
      const rows = await pg.eval('__qa.rhythm()');
      for (const r of rows) {
        const bad = (r.eh !== exp.eh) || (r.hl !== undefined && r.hl !== exp.hl) || (typeof r.hc === 'number' && r.hc !== exp.hc);
        console.log(`  ${(p + ' ').padEnd(12)}${String(r.eh).padStart(4)} ${String(r.hl ?? '—').padStart(4)} ${String(r.hc ?? '—').padStart(6)}  ${r.where}`);
        if (bad) flag(`${p} @${w} rhythm ${JSON.stringify(r)}`);
      }
      await pg.close();
    }
  }
}

async function taps(b) {
  console.log('\n=== d) tap targets and horizontal overflow ===');
  for (const w of [360, 390, 768]) {
    let nt = 0, no = 0;
    for (const p of pages) {
      const pg = await open(b, p, { width: w, height: 844, mobile: true });
      await pg.eval('__qa.prep({ still: true, faq: true })'); await sleep(120);
      const t = await pg.eval('__qa.taps()'), o = await pg.eval('__qa.overflow()');
      t.forEach(m => flag(`${p} @${w} tap ${m}`)); o.forEach(m => flag(`${p} @${w} overflow ${m}`));
      nt += t.length; no += o.length;
      await pg.close();
    }
    console.log(`  @${w}: ${nt} small targets, ${no} overflows`);
  }
}

/* Motion: scroll through every section, sample what runs, then test the pauses. */
async function motion(b) {
  console.log('\n=== e) motion ===');
  const CLS_HOOK = `window.__cls = 0; new PerformanceObserver(l => l.getEntries().forEach(e => { if (!e.hadRecentInput) window.__cls += e.value; })).observe({ type: 'layout-shift', buffered: true }); true`;
  for (const w of [1440, 390]) {
    const m = w < 768;
    console.log(`  @${w}`);
    for (const p of pages) {
      const pg = await open(b, p, { width: w, height: m ? 844 : 900, mobile: m });
      await pg.eval(CLS_HOOK);
      const secs = await pg.eval(`[...document.querySelectorAll('main > section, main > div > section')].map((s, i) => ({ i, id: s.id || s.className.split(' ')[0] || 'section', top: s.getBoundingClientRect().top + scrollY, h: s.offsetHeight }))`);
      for (const s of secs) {
        let max = 0, seen = new Set(), stray = new Set();
        for (const at of [s.top - 80, s.top + s.h / 2 - (m ? 422 : 450)]) {
          await pg.eval(`scrollTo(0, ${Math.max(0, Math.round(at))}); true`);
          for (const t of [250, 700, 1300, 2200]) {
            await sleep(t === 250 ? 250 : t - [250, 700, 1300, 2200][[250, 700, 1300, 2200].indexOf(t) - 1]);
            const r = await pg.eval('__qa.running()');
            max = Math.max(max, r.inView.length); r.inView.forEach(x => seen.add(x)); r.stray.forEach(x => stray.add(x));
          }
        }
        console.log(`    ${(p + ' ' + s.id).padEnd(34)} max ${max}  ${[...seen].join(', ')}`);
        if (max > 2) flag(`${p} @${w} ${s.id}: ${max} autonomous animations at once`);
        stray.forEach(x => flag(`${p} @${w} ${s.id}: animation outside the motion registry ${x}`));
      }
      // Off-screen: nothing that is out of view keeps running.
      await pg.eval(`scrollTo(0, document.body.scrollHeight); true`); await sleep(600);
      const off = await pg.eval(`(() => { const r = __qa.running(); return r.all.filter(k => !r.inView.includes(k)); })()`);
      if (off.length) flag(`${p} @${w} still running off-screen: ${off.join(', ')}`);
      // Hidden tab.
      await pg.eval(`scrollTo(0, 0); true`); await sleep(500);
      await pg.eval(`Object.defineProperty(document, 'hidden', { value: true, configurable: true }); Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); true`);
      await sleep(500);
      const hid = await pg.eval(`__qa.running().all`);
      const loops = await pg.eval(`(() => { const out = []; document.getAnimations().forEach(a => { const t = a.effect && a.effect.target; const r = t && t.closest('[data-motion]'); if (a.playState === 'running' && r && r.getAttribute('data-motion-kind') === 'loop') out.push(r.getAttribute('data-motion')); }); return [...new Set(out)]; })()`);
      if (loops.length) flag(`${p} @${w} loops keep running with the tab hidden: ${loops.join(', ')}`);
      await pg.eval(`delete document.hidden; delete document.visibilityState; document.dispatchEvent(new Event('visibilitychange')); true`);
      const cls = await pg.eval('__qa.cls()');
      console.log(`    ${(p + ' off-screen/hidden').padEnd(34)} off-screen ${off.length ? off.join(',') : 'ok'} · hidden ${hid.length ? 'ok (only once-only demos)' : 'ok'} · CLS ${cls.toFixed(3)}`);
      if (cls >= 0.05) flag(`${p} @${w} CLS ${cls.toFixed(3)}`);
      await pg.close();
    }
  }
  // Pause button (home): pauses every loop on the page, survives a reload in the same session.
  {
    const pg = await open(b, '/', { width: 1440, height: 900 });
    await sleep(1200);
    const before = await pg.eval('__qa.running().inView');
    await pg.eval(`document.getElementById('motionToggle').click(); true`); await sleep(400);
    const loopsAfter = async () => pg.eval(`(() => { const out = []; document.getAnimations().forEach(a => { const t = a.effect && a.effect.target; const r = t && t.closest('[data-motion]'); if (a.playState === 'running' && r && r.getAttribute('data-motion-kind') === 'loop') out.push(r.getAttribute('data-motion')); }); return [...new Set(out)]; })()`);
    const a1 = await loopsAfter();
    const label = await pg.eval(`document.getElementById('motionToggle').getAttribute('aria-label')`);
    await pg.eval(`scrollTo(0, document.getElementById('contacto').offsetTop - 100); true`); await sleep(900);
    const a2 = await loopsAfter();
    await pg.goto(BASE + '/'); await pg.eval(QA_LIB); await sleep(1200);
    const a3 = await loopsAfter();
    const label2 = await pg.eval(`document.getElementById('motionToggle').getAttribute('aria-label')`);
    await pg.eval(`document.getElementById('motionToggle').click(); true`); await sleep(1200);
    const a4 = await loopsAfter();
    console.log(`  pause button: running before [${before.join(', ')}] · after click hero [${a1.join(', ')}] label «${label}» · Contacto [${a2.join(', ')}] · after reload [${a3.join(', ')}] label «${label2}» · resumed [${a4.join(', ')}]`);
    if (a1.length || a2.length || a3.length) flag('pause button leaves loops running');
    if (label !== 'Reanudar animación' || label2 !== 'Reanudar animación') flag('pause button label/state not kept');
    if (!a4.length) flag('resume does not restart the loops');
    await pg.eval(`sessionStorage.clear(); true`);
    await pg.close();
  }
  // Reduced motion: nothing animates; every demo shows its final state.
  console.log('  reduced motion:');
  for (const p of pages) {
    const pg = await open(b, p, { width: 1440, height: 900, reduced: true });
    let any = new Set();
    const H = await pg.eval('document.body.scrollHeight');
    for (let y = 0; y < H; y += 700) {
      await pg.eval(`scrollTo(0, ${y}); true`); await sleep(220);
      (await pg.eval(`document.getAnimations().filter(a => a.playState === 'running' && !(a instanceof CSSTransition)).map(a => __qa.label(a.effect.target).split(' ')[0] + ' ' + (a.animationName || a.id || 'waapi'))`)).forEach(x => any.add(x));
    }
    const fin = await pg.eval(`[...document.querySelectorAll('[data-motion]')].map(r => ({ k: r.getAttribute('data-motion'), done: r.getAttribute('data-motion-state') })).filter(x => x.done !== 'final')`);
    console.log(`    ${p.padEnd(12)} running ${any.size ? [...any].join(', ') : 'none'} · not in final state: ${fin.length ? fin.map(x => x.k).join(', ') : 'none'}`);
    if (any.size) flag(`${p} reduced motion: still animating ${[...any].join(', ')}`);
    if (fin.length) flag(`${p} reduced motion: not in final state ${fin.map(x => x.k).join(', ')}`);
    await pg.close();
  }
}

/* Surfaces: one surface per section, no long stretch of plain canvas, grain and dots where allowed. */
async function surface(b) {
  console.log('\n=== g) surfaces (canvas / sand / mint / dark) ===');
  const worst = {};
  for (const p of pages) {
    const pg = await open(b, p, { width: 1440, height: 900 });
    await pg.eval('__qa.prep({ still: true })'); await sleep(150);
    const s = await pg.eval('__qa.surfaces()');
    console.log('  ' + p.padEnd(12) + (s.list.map(x => x.name + ' ' + x.kind).join(' · ') || '(document)') + (s.close.length ? ' | close: ' + s.close.join(', ') + ' + footer' : '') + '   ·  longest canvas ' + s.run + 'px' + (s.exempt.length ? ' (exception: ' + s.exempt.join(', ') + ')' : ''));
    for (let i = 1; i < s.list.length; i++) {
      if (s.list[i].kind === s.list[i - 1].kind) flag(p + ' adjacent sections share the ' + s.list[i].kind + ' surface: ' + s.list[i - 1].name + ' + ' + s.list[i].name);
    }
    if (s.doc) console.log('    canvas-run rule not applied: legal document (plain text type)');
    else if (s.run > 900) flag(p + ' ' + s.run + 'px of plain canvas in a row at 1440 (from y=' + s.at + '), max ~900');
    (await pg.eval('__qa.surfaceRules()')).forEach(m => flag(p + ' ' + m));
    for (const c of await pg.eval('__qa.sandContrast()')) {
      if (!worst[c.kind] || c.speck < worst[c.kind].speck) worst[c.kind] = { ...c, p };
      if (c.speck < c.need) flag(p + ' contrast on sand ' + c.speck + ' < ' + c.need + ': ' + c.label);
    }
    await pg.close();
  }
  console.log('  text on sand (lowest per kind, AA):');
  for (const [k, c] of Object.entries(worst)) console.log('    ' + k.padEnd(8) + c.color.padEnd(20) + c.sand + ':1 on sand · ' + c.speck + ':1 on a grain speck (needs ' + c.need + ')  ' + c.p + ' ' + c.label);
  for (const w of [360, 390]) {
    let n = 0;
    for (const p of pages) {
      const pg = await open(b, p, { width: w, height: 844, mobile: true });
      const r = await pg.eval('__qa.bleed()'); r.forEach(m => flag(p + ' @' + w + ' ' + m)); n += r.length;
      await pg.close();
    }
    console.log('  bands full-bleed @' + w + ': ' + (n ? n + ' off' : 'ok'));
  }
}

(async () => {
  const server = serve(PORT); await sleep(400);
  const b = await launch();
  try {
    const run = { balance, type, widows, rhythm, taps, motion, surface };
    for (const k of Object.keys(run)) if (which === 'all' || which === k) await run[k](b);
  } catch (e) { console.log('ERROR', e.message); flags++; }
  finally { await b.close(); server.kill(); }
  console.log(flags ? `\n${flags} FLAGS` : '\nQA PASSED (0 flags)');
  process.exit(flags ? 1 : 0);
})();
