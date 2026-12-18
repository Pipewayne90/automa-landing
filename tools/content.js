// Page content for site-v2. Moved blocks are copied verbatim from the
// one-page index (main @ f0c0254); new blocks use only approved copy.
// Contact email: one constant, used by the footer, Contacto, Nosotros, JSON-LD and the legal pages.
const EMAIL = 'flowautomainfo@gmail.com';

module.exports = ({ waBtn, link, arrow, ext, contactBand, faqBlock, nextStep }) => {
  const chk = '<svg class="ico-check" aria-hidden="true" focusable="false"><use href="#i-check"/></svg>';
  const tile = id => `<span class="tile" aria-hidden="true"><svg><use href="#${id}"/></svg></span>`;
  // Steps as white cards joined by the flow motif: a thin path behind the cards; in view, an emerald
  // dot travels from the first to the last step once and each card lights up as it is reached (site.js).
  const flowSteps = (steps, name) => `        <div class="steps-wrap" data-motion="${name}" data-motion-kind="once" data-motion-state="ready">
          <svg class="steps-flow" aria-hidden="true" focusable="false"></svg>
          <ol class="flow-steps flow-steps--${steps.length}">
${steps.map(([icon, title, body], i) => `            <li class="fstep"><div class="fstep-top">${tile(icon)}<p class="eyebrow">Paso ${i + 1}</p></div><h3>${title}</h3><p class="body">${body}</p></li>`).join('\n')}
          </ol>
        </div>`;

  /* ======================= shared section bodies ======================= */

  /* ---------------- Soluciones: the customer journey ---------------- */
  // Each stage: label, serif title (accent part), narrative, services ([name, href|null]), panel mockup key.
  const JOURNEY = [
    ['1 · Te encuentra', 'Alguien busca', 'lo que vendes.',
      'Tu anuncio aparece en Meta o Google frente a quien puede comprarte. Cuando alguien muestra interés, el sistema lo registra y te dice a quién atender primero.',
      [['Campañas y automatización', null]], 'leads'],
    ['2 · Te escribe', 'Pregunta y', 'recibe respuesta.',
      'Pregunta por precios, horarios o disponibilidad y le responden enseguida, también de noche o en fin de semana. Si la conversación necesita criterio, pasa a ti o a tu equipo.',
      [['Atención y ventas por WhatsApp', '/casos#case1']], 'chat'],
    ['3 · Agenda o compra', 'Reserva o compra', 'sin vueltas.',
      'La cita queda en tu agenda o el pedido llega a tu equipo. Antes de la fecha, el cliente recibe la confirmación y un recordatorio, sin que nadie tenga que llamar.',
      [['Agendamiento y recordatorios', null]], 'agenda'],
    ['4 · Vuelve', 'Nadie se queda', 'en el olvido.',
      'Si alguien preguntó y no compró, o hace tiempo no vuelve, el sistema le escribe en el momento indicado. Cada conversación queda registrada.',
      [['Seguimiento automático de clientes', null]], 'follow'],
    ['5 · Detrás, tu operación en orden', 'Tú ves todo', 'en un solo lugar.',
      'Pedidos, clientes y números quedan en una plataforma hecha a tu medida. Cada mañana te llega un resumen con lo que importa para decidir.',
      [['Plataformas de gestión a la medida', '/casos#case2'], ['Reportes automáticos', '/casos#case4']], 'fund']
  ];

  // Small illustrative mockups for the journey panel (dark, like the case mockups; no numbers).
  const miniRows = rows => rows.map(([a, b, ok]) => `            <div class="mini-row"><span class="mini-dot"></span><span class="skel" style="width:${a}px"></span><span class="mini-src">${b}</span><span class="${ok ? 'ok-pill' : 'mini-pill'}">${ok || 'Por revisar'}</span></div>`).join('\n');
  const MINI = {
    leads: () => `<div class="dash mini-mock">
            <div class="dash-top"><span class="dash-name">Interesados de la campaña</span><span class="mini-src">Meta · Google</span></div>
${miniRows([[96, 'Meta', 'Calificado'], [72, 'Google', 'Calificado'], [84, 'Meta', ''], [64, 'Google', 'Calificado'], [90, 'Meta', '']])}
          </div>`,
    agenda: () => `<div class="dash mini-mock">
            <div class="dash-top"><span class="dash-name">Agenda de mañana</span><span class="mini-src">Confirmaciones</span></div>
${miniRows([[88, 'Cita', 'Confirmada'], [70, 'Cita', 'Recordatorio enviado'], [96, 'Pedido', 'Confirmada'], [62, 'Cita', 'Recordatorio enviado']])}
          </div>`,
    follow: () => `<div class="dash mini-mock">
            <div class="dash-top"><span class="dash-name">Seguimiento</span><span class="mini-src">Automático</span></div>
${miniRows([[90, 'Sin respuesta', 'Mensaje enviado'], [72, 'Cliente inactivo', 'Mensaje enviado'], [84, 'Sin respuesta', 'Respondió'], [66, 'Cliente inactivo', 'Mensaje enviado']])}
          </div>`,
    chat: () => MOCK_WA.replace(/\s*<span class="typing"[^]*?<\/span>/, ''),
    fund: () => MOCK_FUND
  };

  const SERVICIOS = (n, h) => `    <!-- ============================================================
         SOLUCIONES — the customer journey (line draws as you scroll)
    ============================================================ -->
    <section id="servicios" class="page-top">
      <div class="container">
        <div class="page-head reveal">
          <p class="eyebrow">Qué construimos</p>
          <${h} class="h-section">Sistemas que acompañan a tu cliente. <em class="accent wraps line">De principio a fin.</em></${h}>
          <p class="lead">Cada negocio pierde tiempo en un lugar distinto. Así se ve el recorrido de tu cliente cuando el sistema hace la parte repetitiva.</p>
          ${link('/asesoria', '¿No sabes cuál necesitas? Conoce la&nbsp;asesoría')}
        </div>

        <div class="journey" id="recorrido">
          <div class="journey-steps">
            <span class="journey-track" aria-hidden="true"><i></i></span>
            <ol class="stages">
${JOURNEY.map(([label, t1, t2, body, svcs], i) => `              <li class="stage" id="etapa-${i + 1}" data-stage="${i}">
                <span class="stage-node" aria-hidden="true"></span>
                <p class="eyebrow">${label}</p>
                <h2 class="stage-title">${t1} <em class="accent">${t2}</em></h2>
                <p class="body">${body}</p>
                <ul class="stage-svc">
${svcs.map(([name, href]) => href ? `                  <li><a href="${href}">${name}${arrow}</a></li>` : `                  <li><span>${name}</span></li>`).join('\n')}
                </ul>
              </li>`).join('\n')}
            </ol>
          </div>
          <!-- Desktop only: sticky panel with the mockup of the stage in view. -->
          <div class="journey-panel" aria-hidden="true">
            <div class="jp-sticky">
              <div class="jp-frame">
${JOURNEY.map((s, i) => `                <div class="jp-item jp-${s[5]}${i ? '' : ' is-on'}" data-stage="${i}" data-motion="etapa-${i + 1}" data-motion-group="recorrido" data-motion-kind="once" data-motion-state="ready">
          ${MINI[s[5]]()}
                </div>`).join('\n')}
              </div>
              <p class="caption">Ejemplo ilustrativo</p>
            </div>
          </div>
        </div>

        <div class="sol-strip reveal">
          <p class="small">Ya operando en restaurantes, fondos de inversión inmobiliaria y distribución de repuestos diésel.</p>
          ${link('/casos', 'Ver los proyectos')}
        </div>
      </div>
    </section>
`;

  const STEPS4 = [
    ['i-step1', '01', 'Conversación', 'Nos cuentas qué te consume el día. Sin formularios largos ni propuestas antes de entender el problema.'],
    ['i-step2', '02', 'Propuesta clara', 'Qué vamos a automatizar, cómo funciona, cuánto cuesta y cómo se divide por etapas. En español, sin&nbsp;tecnicismos.'],
    ['i-step3', '03', 'Construcción', 'Lo probamos con datos reales de tu negocio. Lo ves funcionando antes del pago final.'],
    ['i-step4', '04', 'Entrega y soporte', 'Queda entregado, funcionando y monitoreado. Si tu negocio cambia, lo&nbsp;ajustamos.']
  ];

  const PROCESO_FULL = n => `    <!-- ============================================================
         CÓMO TRABAJAMOS
    ============================================================ -->
    <section id="proceso" class="band-sand grid-dots">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Cómo trabajamos</p>
          <h2>Cuatro pasos. <em class="accent">Cero sorpresas.</em></h2>
          <p class="lead">Sabes qué pasa en cada etapa, cuánto cuesta y qué necesitamos de ti. Y la IA trabaja con reglas que no se negocian.</p>
        </div>

${flowSteps(STEPS4.map(([i, , t, b]) => [i, t, b]), 'pasos')}

        <!-- Its own white card: three columns split by hairlines, a short emerald bar above each rule. No icons. -->
        <div class="rules-card reveal" id="confianza">
          <h3 class="rules-title">Reglas que no negociamos</h3>
          <div class="rules-cols">
            <div class="rule-col"><h4>Hace solo lo que acordamos</h4><p class="body">Trabaja dentro de las reglas de tu negocio: precios, horarios, tono y límites.</p></div>
            <div class="rule-col"><h4>Te pasa la conversación</h4><p class="body">Si una pregunta sale de lo previsto o necesita criterio, la atiende una persona de tu&nbsp;equipo.</p></div>
            <div class="rule-col"><h4>Tus datos no se mezclan</h4><p class="body">Cada cliente opera en un entorno separado, conforme a la Ley 1581 de 2012.</p></div>
          </div>
        </div>
      </div>
    </section>
`;

  const avatar = `<div class="avatar avatar--cv">
              <!-- To swap: point src at a head-and-shoulders photo (about 1200×1500px) and remove the avatar--cv class. -->
              <picture>
                <source media="(max-width: 1023px)" srcset="/avatar-juan-v1-224.jpg 224w, /avatar-juan-v1-336.jpg 336w" sizes="(max-width: 767px) 112px, 144px">
                <img src="/Foto_CV.jpg" alt="Juan Campo, fundador de Automa" width="1224" height="1848" loading="lazy" decoding="async">
              </picture>
            </div>`;

  /* ---------------- mockups (shared by /casos and the collages) ---------------- */
  const MOCK_WA = `<div class="wa-mock" data-mock>
  <div class="wa-head">
    <span class="wa-avatar" aria-hidden="true">R</span>
    <span><span class="wa-name">Restaurante</span><span class="wa-status">en línea</span></span>
  </div>
  <p class="bubble in">Buenas, quiero 2 bandejas paisas a domicilio<time>7:42 p. m.</time></p>
  <p class="bubble out">Claro. 2 bandejas paisas $56.000 más $5.000 de domicilio. Total $61.000. ¿Te la enviamos a la dirección de siempre?<time>7:42 p. m.</time></p>
  <p class="bubble in">Sí, la misma<time>7:43 p. m.</time></p>
  <p class="bubble out">Perfecto. Puedes pagar por Nequi y me envías el comprobante.<time>7:43 p. m.</time></p>
  <div class="bubble in">
    <span class="img-bubble" aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M5 2h14v20l-2.3-1.6-2.4 1.6-2.3-1.6L9.7 22l-2.4-1.6L5 22z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg>
      <small>comprobante.jpg</small>
    </span>
    <time>7:45 p. m.</time>
  </div>
  <p class="bubble out"><svg class="inline-check" aria-hidden="true" focusable="false"><use href="#i-check"/></svg>Pago verificado. Tu pedido ya está en cocina. Llega en 35 minutos.<time>7:45 p. m.</time></p>
  <span class="typing" aria-hidden="true"><i></i><i></i><i></i></span>
</div>`;

  const MOCK_FUND = `<div class="dash" data-mock role="img" aria-label="Plataforma del fondo de inversión inmobiliario: estado del fondo, 5 socios y actividad reciente">
  <div class="dash-top" aria-hidden="true">
    <span class="dash-name">Fondo inmobiliario</span>
    <span class="avatars">
      <i style="background:#047857"></i><i style="background:#374151"></i><i style="background:#1F2937"></i>
      <span class="plus-chip">+2</span>
    </span>
  </div>
  <div class="stats" aria-hidden="true">
    <div class="stat"><p class="stat-label">Capital</p><span class="skel"></span></div>
    <div class="stat"><p class="stat-label">Propiedades</p><span class="skel" style="width:48%"></span></div>
    <div class="stat"><p class="stat-label">Socios</p><p class="stat-val">5</p></div>
  </div>
  <div class="chart" aria-hidden="true">
    <span class="bar" style="height:58%"></span>
    <span class="bar" style="height:80%"></span>
    <span class="bar" style="height:46%"></span>
    <span class="bar" style="height:70%"></span>
    <span class="bar" style="height:52%"></span>
    <span class="bar" style="height:64%"></span>
  </div>
  <div class="chart-axis" aria-hidden="true"></div>
  <div class="chart-labels" aria-hidden="true"><span>Ene</span><span>Feb</span><span>Mar</span><span>Abr</span><span>May</span><span>Jun</span></div>
  <div class="act-row" aria-hidden="true"><span class="act-left"><i style="background:#10B981"></i>Operación registrada</span><span class="act-time">hace 2 h</span></div>
  <div class="act-row" aria-hidden="true"><span class="act-left"><i style="background:#8B95A7"></i>Reporte generado</span><span class="act-time">hace 1 d</span></div>
  <div class="act-row" aria-hidden="true"><span class="act-left"><i style="background:#374151"></i>Nuevo inmueble</span><span class="act-time">hace 3 d</span></div>
</div>`;

  const MOCK_MULTI = `<div class="dash dash-multi" data-mock role="img" aria-label="Plataforma del fondo de inversión: dos subfondos con datos aislados, 9 socios e importación de Excel">
  <span class="iso-badge" aria-hidden="true"><svg aria-hidden="true" focusable="false"><use href="#i-lock"/></svg>Datos aislados</span>
  <div class="dash-top" aria-hidden="true">
    <span class="fund-pill">Fondo de inversión<svg viewBox="0 0 24 24" focusable="false"><path d="m6 9 6 6 6-6"/></svg></span>
    <span class="avatars">
      <i style="background:#047857"></i><i style="background:#374151"></i><i style="background:#0E7490"></i><i style="background:#1F2937"></i><i style="background:#4B5563"></i>
      <span class="plus-chip">+4</span>
    </span>
  </div>
  <div class="seg" aria-hidden="true"><span class="on">Subfondo A</span><span>Subfondo B</span></div>
  <table class="partner-table" aria-hidden="true">
    <thead><tr><th>Socio</th><th>Participación</th><th>Estado</th></tr></thead>
    <tbody>
      <tr><td>Socio 1</td><td><span class="skel"></span></td><td><span class="ok-pill">Al día</span></td></tr>
      <tr><td>Socio 2</td><td><span class="skel"></span></td><td><span class="ok-pill">Al día</span></td></tr>
      <tr><td>Socio 3</td><td><span class="skel"></span></td><td><span class="ok-pill">Al día</span></td></tr>
      <tr><td>Socio 4</td><td><span class="skel"></span></td><td><span class="ok-pill">Al día</span></td></tr>
    </tbody>
  </table>
  <div class="import-row" aria-hidden="true">
    <svg viewBox="0 0 24 24" focusable="false"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/></svg>
    <span>Importación de Excel completada</span>
    <span class="act-time">hace 1 d</span>
  </div>
</div>`;

  const MOCK_MAIL = `<div class="dash mail-mock" data-mock role="img" aria-label="Correo con el archivo de importaciones y, debajo, el análisis listo con referencia, descripción, marca y cantidad">
  <div class="mail-row" aria-hidden="true">
    <span class="mail-ico"><svg focusable="false"><use href="#i-mail"/></svg></span>
    <span class="mail-meta">
      <span class="mail-from">Cliente</span>
      <span class="mail-subj">Archivo de importaciones y exportaciones</span>
      <span class="mail-file"><svg focusable="false"><use href="#i-sheet"/></svg>importaciones.xlsx</span>
    </span>
    <span class="act-time">ahora</span>
  </div>
  <div class="extract-head" aria-hidden="true">
    <span class="extract-title">Análisis listo</span>
    <span class="ok-pill">Enviado</span>
  </div>
  <table class="partner-table parts-table" aria-hidden="true">
    <thead><tr><th>Referencia</th><th>Descripción</th><th>Marca</th><th>Cantidad</th></tr></thead>
    <tbody>
      <tr><td><span class="skel"></span></td><td><span class="skel"></span></td><td><span class="skel"></span></td><td><span class="skel"></span></td></tr>
      <tr><td><span class="skel"></span></td><td><span class="skel"></span></td><td><span class="skel"></span></td><td><span class="skel"></span></td></tr>
      <tr><td><span class="skel"></span></td><td><span class="skel"></span></td><td><span class="skel"></span></td><td><span class="skel"></span></td></tr>
      <tr><td><span class="skel"></span></td><td><span class="skel"></span></td><td><span class="skel"></span></td><td><span class="skel"></span></td></tr>
      <tr><td><span class="skel"></span></td><td><span class="skel"></span></td><td><span class="skel"></span></td><td><span class="skel"></span></td></tr>
    </tbody>
  </table>
  <div class="import-row" aria-hidden="true">
    <svg focusable="false"><use href="#i-mail"/></svg>
    <span>Análisis enviado por correo</span>
    <span class="act-time">ahora</span>
  </div>
</div>`;

  /* ---------------- case labels and lines (shared by home strip and /casos) ---------------- */

  /* ---------------- home: routes, proof line, collage ---------------- */
  const ROUTES = [
    ['/asesoria#diagnostico', 'Diagnóstico', '¿No sabes por dónde empezar? Revisamos tu operación y te decimos qué vale la pena automatizar y cómo.'],
    ['/soluciones', 'Implementación', '¿Ya sabes qué necesitas? Lo construimos, lo probamos con tus datos y te lo entregamos&nbsp;funcionando.'],
    ['/asesoria#acompanamiento', 'Acompañamiento con IA', '¿Ya usas inteligencia artificial? Te ayudamos a usarla mejor en tu negocio.']
  ];
  const PROOF_LINE = 'Sistemas en producción, que sus dueños y equipos usan en su operación real.';
  // Three existing mockups, scaled and overlapped. Decorative copy of /casos: hidden from assistive tech.
  const collage = cls => `        <div class="collage-wrap ${cls} reveal">
          <div class="collage" aria-hidden="true" data-motion="tilt" data-motion-kind="hover">
            <div class="collage-stage">
              <div class="collage-item c-fund">${MOCK_FUND}</div>
              <div class="collage-item c-mail">${MOCK_MAIL}</div>
              <div class="collage-item c-chat">${MOCK_WA.replace(/\s*<span class="typing"[^]*?<\/span>/, '')}</div>
            </div>
          </div>
          <p class="caption">Recreaciones ilustrativas</p>
        </div>`;

  /* ---------------- cases (/casos) ---------------- */
  const CASES = [
    { tab: 'Restaurante', sector: 'Restaurante', title: 'Pedidos por WhatsApp que se atienden solos',
      before: 'Cada pedido por WhatsApp lo tomaba una persona, uno por&nbsp;uno.',
      after: 'El asistente toma el pedido, calcula el total, verifica el pago y manda la comanda a&nbsp;cocina.',
      made: 'WhatsApp Business, Claude, n8n y&nbsp;Supabase', mock: () => MOCK_WA, kind: 'chat' },
    { tab: 'Fondo inmobiliario', sector: 'Fondo de inversión inmobiliario', title: 'La posición de cada socio, al día y en un solo lugar',
      before: 'La información del fondo vivía en archivos de Excel que se&nbsp;desactualizaban.',
      after: 'Los cinco socios ven su posición al día, en una sola&nbsp;plataforma.',
      made: 'React, Supabase y&nbsp;Claude', mock: () => MOCK_FUND, kind: 'dash' },
    { tab: 'Fondo de inversión', sector: 'Fondo de inversión', title: 'Nueve socios, cada fondo con sus datos aparte',
      before: 'Necesitaban la misma plataforma, pero con los datos de su fondo totalmente&nbsp;aparte.',
      after: 'Nueve socios trabajan sobre un sistema que mantiene cada fondo&nbsp;separado.',
      made: 'React y Supabase, con importación desde&nbsp;Excel', mock: () => MOCK_MULTI, kind: 'dash' },
    { tab: 'Repuestos', sector: 'Distribuidor de repuestos diésel', title: 'Análisis de importaciones que llega solo por correo',
      before: 'Revisar cada archivo de importaciones y sacar las columnas necesarias se hacía a&nbsp;mano.',
      after: 'Envían el archivo por correo y reciben el análisis listo para&nbsp;trabajar.',
      made: 'n8n, Claude, correo y&nbsp;Excel', mock: () => MOCK_MAIL, kind: 'mail' }
  ];

  // One editorial row per case, alternating sides. Three text styles: label, title, body.
  // Project sheet ("ficha"): the mockup on a mint inner panel, then status + sector + title, then a
  // three-row definition list (Antes / Ahora / Hecho con). All sheets share one cell of the card on desktop.
  const caseRow = (c, i) => `          <article class="case case-row ficha" id="case${i + 1}" data-motion="caso-${i + 1}" data-motion-group="casos" data-motion-kind="once" data-motion-state="ready">
            <div class="ficha-visual">
              <div class="ficha-media ficha-media--${c.kind}">
${c.mock().replace(/^/gm, '                ')}
              </div>
              <p class="caption">Recreación ilustrativa</p>
            </div>
            <div class="ficha-head">
              <div class="case-meta"><span class="case-state"><span class="live-dot" aria-hidden="true"></span>Entregado · Operando</span><span class="case-sector">${c.sector}</span></div>
              <h2 class="case-title">${c.title}</h2>
            </div>
            <dl class="ficha-dl">
              <div><dt>Antes</dt><dd>${c.before}</dd></div>
              <div><dt>Ahora</dt><dd>${c.after}</dd></div>
              <div><dt>Hecho con</dt><dd>${c.made}.</dd></div>
            </dl>
          </article>`;

  const casosPage = () => `    <!-- ============================================================
         CASOS — light page: header with a project index, editorial rows
    ============================================================ -->
    <section id="casos" class="page-top casos-page">
      <div class="container">
        <div class="casos-top">
          <div class="casos-intro reveal">
            <p class="eyebrow">Proyectos entregados</p>
            <h1 class="h-section">Algunos de los proyectos <em class="accent wraps">que hemos entregado.</em></h1>
            <p class="lead">${PROOF_LINE}</p>
            <div class="head-actions">
              ${waBtn('btn-primary', 'Escríbenos por WhatsApp', ' id="ctaHead" data-wa-inline')}
            </div>
          </div>
        </div>
      </div>

      <!-- Demo/prueba: one large white card on a mint panel. Left 4/12: the projects as navigation rows
           (ARIA tabs set up by site.js; without JS they are plain anchors). Right 8/12: the selected sheet. -->
      <div class="panel-mint casos-panel">
        <div class="container">
          <div class="ficha-card reveal">
            <div class="ficha-nav">
              <div class="case-index" id="caseIndex" aria-label="Proyectos entregados">
${CASES.map((c, i) => `                <a class="ci-row" id="tabCase${i + 1}" href="#case${i + 1}"><span class="ci-sector">${c.sector}</span><span class="ci-title">${c.title}</span>${arrow}</a>`).join('\n')}
              </div>
              <!-- Previous / next case (same selection as the rows: hash, demo). Shown only once the tabs are active. -->
              <div class="ficha-step">
                <button type="button" class="ficha-step-btn" id="casePrev"><svg class="flip" aria-hidden="true" focusable="false"><use href="#i-arrow"/></svg>Anterior</button>
                <button type="button" class="ficha-step-btn" id="caseNext">Siguiente<svg aria-hidden="true" focusable="false"><use href="#i-arrow"/></svg></button>
              </div>
              <div class="ficha-cta">
                <p class="ficha-cta-title">¿Quieres algo así para tu negocio?</p>
                <p class="small">Cuéntanos tu caso y te decimos cómo lo haríamos.</p>
                ${waBtn('btn-secondary', 'Escríbenos por WhatsApp', ' data-wa-inline')}
              </div>
            </div>
            <div class="case-list" id="caseList">
${CASES.map(caseRow).join('\n\n')}
            </div>
          </div>
        </div>
      </div>
    </section>
`;

  /* =============================== INICIO =============================== */
  const inicio = {
    title: 'Automa | Automatización con IA para negocios en Colombia',
    desc: 'Te ayudamos a decidir qué automatizar y construimos sistemas con inteligencia artificial que atienden clientes, toman pedidos y arman reportes. Proyectos entregados y operando.',
    ogTitle: 'Automa — Automatización con IA para negocios',
    ogDesc: 'Sistemas con inteligencia artificial que atienden clientes, toman pedidos y arman reportes.',
    // Old one-page anchors that now live on other pages (links already shared in outreach).
    preHead: `  <script>(function(){var m={'#servicios':'/soluciones','#confianza':'/soluciones#confianza','#inversion':'/precios','#nosotros':'/nosotros','#proceso':'/soluciones#proceso','#faq':'/precios#faq'};function go(){var t=m[location.hash];if(t)location.replace(t);}go();addEventListener('hashchange',go);})();</script>
`,
    main: `  <main id="main">

    <!-- ============================================================
         HERO
    ============================================================ -->
    <section class="hero" id="top">
      <div class="container grid12">
        <p class="eyebrow hero-eyebrow">Automatización con IA · Bogotá</p>
        <h1><span class="hl">La IA hace lo repetitivo.</span><span class="hl">Tú sigues <em class="accent">al mando.</em></span></h1>

        <div class="hero-copy">
          <p class="lead">Te ayudamos a decidir qué automatizar y construimos sistemas con inteligencia artificial que atienden clientes, toman pedidos y arman reportes. Tú pones las reglas.</p>
          <div class="hero-ctas">
            ${waBtn('btn-primary', 'Escríbenos por WhatsApp', ' id="ctaHero" data-wa-inline')}
          </div>
          <ul class="assure">
            <li>${chk}Hablas directamente con el fundador</li>
            <li>${chk}Primera conversación sin costo</li>
            <li>${chk}Lo ves funcionando antes del pago final</li>
          </ul>
        </div>

        <!-- An event travels from its source (WhatsApp, agenda, payments) into the activity card: one choreography with the feed. -->
        <div class="hero-visual" data-motion="flow" data-motion-kind="loop">
          <svg class="flow" aria-hidden="true" focusable="false"></svg>
          <div class="mock-card feed-card" id="feedCard" data-mock>
            <div class="feed-head">
              <span class="feed-title">Actividad del sistema</span>
              <span class="feed-sample"><i aria-hidden="true"></i>Vista de ejemplo</span>
              <button type="button" class="motion-toggle" id="motionToggle" aria-label="Pausar animación"><svg class="i-pause" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><rect x="2" y="1.5" width="2.6" height="9" rx=".8"/><rect x="7.4" y="1.5" width="2.6" height="9" rx=".8"/></svg><svg class="i-play" viewBox="0 0 12 12" aria-hidden="true" focusable="false"><path d="M3 1.6v8.8a.6.6 0 0 0 .9.5l7-4.4a.6.6 0 0 0 0-1L3.9 1.1a.6.6 0 0 0-.9.5z"/></svg></button>
            </div>
            <!-- First rows are in the HTML so the card is complete without JS; the script rotates them. -->
            <div class="feed-list" id="feedList" aria-live="off">
              <div class="feed-item"><div><div class="feed-row"><span class="tile" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg></span><span class="feed-text">Pedido confirmado y enviado a cocina</span><span class="feed-time">ahora</span></div></div></div>
              <div class="feed-item"><div><div class="feed-row"><span class="tile" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2.5"/><path d="M16 2v4M8 2v4M3 10h18"/></svg></span><span class="feed-text">Cita agendada para el jueves, 10:00 a. m.</span><span class="feed-time">hace 1 min</span></div></div></div>
              <div class="feed-item"><div><div class="feed-row"><span class="tile" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/></svg></span><span class="feed-text">Recordatorios de mañana enviados</span><span class="feed-time">hace 4 min</span></div></div></div>
              <div class="feed-item"><div><div class="feed-row"><span class="tile" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 2h14v20l-2.3-1.6-2.4 1.6-2.3-1.6L9.7 22l-2.4-1.6L5 22z"/><path d="M9 7h6M9 11h6M9 15h4"/></svg></span><span class="feed-text">Comprobante de pago verificado</span><span class="feed-time">hace 9 min</span></div></div></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
         EL PROBLEMA
    ============================================================ -->
    <section id="problema" class="has-panel">
      <div class="panel-mint">
      <div class="container">
        <div class="grid12">
          <div class="problem-copy reveal">
            <p class="eyebrow">El problema</p>
            <h2>Tus mejores horas se van en tareas que <em class="accent">no te necesitan.</em></h2>
            <p class="lead">Confirmar citas una por una, responder las mismas preguntas, perseguir clientes que no contestaron. Y fuera de horario, nadie responde y la venta se pierde.</p>
            <p class="lead">Un sistema puede hacer ese trabajo por ti. Prueba el&nbsp;interruptor.</p>
          </div>

          <div class="problem-visual reveal">
            <div class="mock-card day-card" id="dayCard" data-mock data-motion="interruptor" data-motion-kind="once">
              <div class="ctl">
                <span class="ctl-label is-on" id="ctlOff">Modo manual</span>
                <button type="button" class="switch" id="ctlSwitch" role="switch" aria-checked="false" aria-label="Con Automa">
                  <span class="switch-track" aria-hidden="true"><span class="switch-knob"></span></span>
                </button>
                <span class="ctl-label ctl-on" id="ctlOn">Con Automa</span>
              </div>
              <p class="day-title">Un día en un consultorio</p>
              <p class="day-sub">¿Quién hace cada tarea?</p>

              <div class="task-row"><span class="task-name">Confirmar las citas de mañana</span><span class="owner"><span class="o-tu">Tú</span><span class="o-sys"><svg aria-hidden="true" focusable="false"><use href="#i-check"/></svg>Sistema</span></span></div>
              <div class="task-row"><span class="task-name">Responder «¿cuánto cuesta?»</span><span class="owner"><span class="o-tu">Tú</span><span class="o-sys"><svg aria-hidden="true" focusable="false"><use href="#i-check"/></svg>Sistema</span></span></div>
              <div class="task-row"><span class="task-name">Recordar pagos pendientes</span><span class="owner"><span class="o-tu">Tú</span><span class="o-sys"><svg aria-hidden="true" focusable="false"><use href="#i-check"/></svg>Sistema</span></span></div>
              <div class="task-row"><span class="task-name">Reagendar cancelaciones</span><span class="owner"><span class="o-tu">Tú</span><span class="o-sys"><svg aria-hidden="true" focusable="false"><use href="#i-check"/></svg>Sistema</span></span></div>
              <div class="task-row"><span class="task-name">Enviar el resumen del día</span><span class="owner"><span class="o-tu">Tú</span><span class="o-sys"><svg aria-hidden="true" focusable="false"><use href="#i-check"/></svg>Sistema</span></span></div>

              <p class="day-close" id="dayClose"><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/></svg><span id="dayCloseText">Tu tiempo se va en tareas repetitivas.</span></p>
            </div>
            <p class="caption">Ejemplo ilustrativo</p>
          </div>
        </div>
      </div>
      </div>
    </section>

    <!-- ============================================================
         TRES CAMINOS — typographic rows, no icons
    ============================================================ -->
    <section id="caminos" class="band-sand">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Cómo podemos ayudarte</p>
          <h2>Tres caminos. <em class="accent wraps">Tú eliges por dónde empezar.</em></h2>
        </div>

        <div class="routes">
${ROUTES.map(([href, t, line]) => `          <a class="route reveal" href="${href}"><span class="route-title">${t}</span><span class="route-line">${line}</span><span class="route-arrow" aria-hidden="true">${arrow}</span></a>`).join('\n')}
        </div>
      </div>
    </section>

    <!-- ============================================================
         PRUEBA — light, copy left, collage of the mockups right
    ============================================================ -->
    <section id="casos" class="proof has-panel">
      <div class="panel-mint">
      <div class="container grid12">
        <div class="proof-copy reveal">
          <p class="eyebrow">Proyectos entregados</p>
          <h2>Algunos de los proyectos <em class="accent wraps">que hemos entregado.</em></h2>
          <p class="lead">${PROOF_LINE}</p>
          <ul class="proj-list">
${CASES.map((c, i) => `            <li><a href="/casos#case${i + 1}">${c.title}${arrow}</a></li>`).join('\n')}
          </ul>
          ${link('/casos', 'Ver los proyectos')}
        </div>
${collage('proof-visual')}
      </div>
      </div>
    </section>


${contactBand()}
  </main>
`,
    jsonld: null
  };

  // Organization node: on every indexable page. Same @id everywhere, so search engines read it as one entity.
  const ORG = {
    '@type': ['Organization', 'ProfessionalService'],
    '@id': 'https://www.flowautoma.com/#organization',
    name: 'Automa',
    alternateName: ['flowautoma', 'Automa Flow', 'automaflow'],
    legalName: 'C&L RDM SAS',
    taxID: '901713525',
    url: 'https://www.flowautoma.com/',
    logo: 'https://www.flowautoma.com/icon-512.png',
    description: inicio.desc,
    telephone: '+57 317 887 8200',
    email: EMAIL,
    foundingDate: '2026',
    areaServed: 'Colombia',
    address: { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressCountry: 'CO' },
    founder: { '@type': 'Person', name: 'Juan Campo', jobTitle: 'Fundador', url: 'https://www.flowautoma.com/nosotros' },
    sameAs: ['https://www.linkedin.com/company/flowautoma/', 'https://www.instagram.com/automaflow.col/']
  };

  inicio.jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      ORG,
      {
        '@type': 'WebSite',
        '@id': 'https://www.flowautoma.com/#website',
        url: 'https://www.flowautoma.com/',
        name: 'Automa',
        inLanguage: 'es-CO',
        publisher: { '@id': 'https://www.flowautoma.com/#organization' }
      }
    ]
  };

  /* =============================== ASESORÍA =============================== */
  const advFaq = [
    ['¿Tengo que tener algo construido?', 'No. La asesoría empieza desde cero, con tu operación tal como está hoy.'],
    ['¿Después tengo que implementar con ustedes?', 'No. Te damos las opciones, incluidas las que puedes hacer por tu cuenta. Si quieres que lo construyamos nosotros, lo cotizamos aparte.'],
    ['¿Esto sirve si ya uso ChatGPT o Claude?', 'Sí. Para eso está el acompañamiento: usar mejor lo que ya tienes, con tus casos reales.']
  ];
  // Three text styles per card: serif (title + hook), small label, body.
  const DOC_ROWS = [
    ['Confirmación de citas', 'Automatizar primero', 'is-first', 30, 88],
    ['Respuestas frecuentes', 'Automatizar primero', 'is-first', 40, 76],
    ['Seguimiento a clientes', 'Automatizar después', 'is-later', 68, 60],
    ['Negociación con proveedores', 'No vale la pena', 'is-skip', 56, 22]
  ];
  // Comparison: two columns whose rows line up (subgrid). Three text styles: serif, label, body.
  const FORMATS = [
    { id: 'diagnostico', tab: 'Diagnóstico', name: 'Diagnóstico', q: '¿No sabes qué automatizar?',
      who: 'Dueños de negocio que sienten que pierden tiempo, pero no saben por dónde empezar o les preocupa cambiar su forma de&nbsp;trabajar.',
      label: 'Qué recibes', items: [
        'Una conversación para entender tu operación',
        'Un mapa de los procesos que más tiempo consumen',
        'Qué automatizar primero y qué no vale la pena',
        'Opciones de cómo hacerlo, con distintas herramientas y niveles de inversión',
        'Un documento claro, en español y sin&nbsp;tecnicismos'],
      format: 'Conversación, revisión de tu operación y documento final.',
      cta: 'Quiero un diagnóstico', msg: 'diagnostico' },
    { id: 'acompanamiento', tab: 'Acompañamiento', name: 'Acompañamiento con IA', q: '¿Ya usas IA?',
      who: 'Personas y equipos que ya usan herramientas de inteligencia artificial y quieren sacarles más provecho en su negocio.',
      label: 'Qué incluye', items: [
        'Sesiones de trabajo sobre tus casos reales',
        'Cómo organizar tus flujos de trabajo con IA',
        'Buenas prácticas para manejar información sensible',
        'Recomendaciones de herramientas según lo que haces'],
      format: 'Sesiones de trabajo sobre tus casos reales.',
      cta: 'Quiero acompañamiento', msg: 'acompanamiento' }
  ];
  const cmpCol = (f, i) => `            <article class="cmp-col" id="${f.id}">
              <h3 class="cmp-head">${f.name}<em class="accent wraps">${f.q}</em></h3>
              <div class="cmp-cell"><p class="cmp-label">Para quién</p><p class="body">${f.who}</p></div>
              <div class="cmp-cell"><p class="cmp-label">${f.label}</p><ul class="format-list">
${f.items.map(t => `                <li>${chk}${t}</li>`).join('\n')}
              </ul></div>
              <div class="cmp-cell"><p class="cmp-label">Formato</p><p class="body">${f.format}</p></div>
              <div class="cmp-cell"><p class="cmp-label">Inversión</p><p class="body">Se cotiza según el tamaño de tu operación.</p></div>
              <div class="cmp-cta">${waBtn('btn-secondary', f.cta, ` data-wa-msg="${f.msg}" data-wa-inline="bar"`)}</div>
            </article>`;

  const asesoria = {
    title: 'Asesoría en automatización e IA | Automa',
    desc: 'Diagnóstico de tu operación y acompañamiento para usar mejor la inteligencia artificial en tu negocio. Te decimos qué automatizar, cómo y con qué herramientas.',
    ogTitle: 'Automa — Asesoría en automatización e IA',
    faq: advFaq,
    main: `  <main id="main" class="ruled">

    <!-- ============================================================
         ASESORÍA — encabezado en una columna y formatos
    ============================================================ -->
    <section id="asesoria" class="page-top">
      <div class="container">
        <div class="adv-top">
          <div class="page-head reveal">
            <p class="eyebrow">Asesoría</p>
            <h1 class="h-section">Antes de invertir, <em class="accent wraps line">sabes qué vale la pena.</em></h1>
            <p class="lead">No necesitas tener nada construido. Revisamos tu operación y te decimos qué automatizar, cómo y con qué herramientas, incluso lo que puedes hacer por tu cuenta.</p>
            <div class="head-actions">
              ${waBtn('btn-primary', 'Escríbenos por WhatsApp', ' id="ctaHead" data-wa-inline')}
              ${link('/soluciones', '¿Ya sabes qué necesitas? Mira lo que&nbsp;construimos')}
            </div>
          </div>

          <!-- Illustrative Diagnóstico deliverable (>=1024px only). Generic rows, no numbers. -->
          <figure class="doc-preview reveal">
            <div class="doc-card" data-motion="diagnostico" data-motion-kind="once" data-motion-state="ready" role="img" aria-label="Ejemplo ilustrativo de un diagnóstico de procesos: cada proceso con su prioridad, esfuerzo e impacto">
              <div class="doc-head" aria-hidden="true"><span class="doc-title">Diagnóstico de procesos</span><span class="skel-l" style="width:72px"></span></div>
              <div class="doc-cols" aria-hidden="true"><span>Proceso</span><span>Prioridad</span><span>Esfuerzo</span><span>Impacto</span></div>
${DOC_ROWS.map(([p, tag, cls, eff, imp]) => `              <div class="doc-row" aria-hidden="true"><span class="doc-proc">${p}</span><span class="doc-tag ${cls}">${tag}</span><span class="doc-bar"><i style="width:${eff}%"></i></span><span class="doc-bar"><i style="width:${imp}%"></i></span></div>`).join('\n')}
              <div class="doc-foot" aria-hidden="true"><span class="skel-l" style="width:46%"></span><span class="skel-l" style="width:28%"></span></div>
            </div>
            <figcaption class="caption">Ejemplo ilustrativo</figcaption>
          </figure>
        </div>
      </div>
    </section>

    <!-- ============================================================
         FORMATOS — los dos formatos comparados fila por fila
    ============================================================ -->
    <section class="formats has-panel">
      <div class="panel-mint">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Dos formatos</p>
          <h2>Elige cómo&nbsp;<em class="accent">empezar.</em></h2>
        </div>

        <!-- Two formats compared row by row, in a white card. Below 768px a segmented control shows one column at a time. -->
        <div class="compare reveal" id="formatos">
          <div class="compare-switch" role="tablist" aria-label="Formatos de asesoría">
${FORMATS.map((f, i) => `            <button type="button" class="cmp-tab" role="tab" id="cmpTab${i + 1}" aria-controls="${f.id}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${f.tab}</button>`).join('\n')}
          </div>
          <div class="compare-grid">
${FORMATS.map(cmpCol).join('\n')}
          </div>
        </div>
      </div>
      </div>
    </section>

    <!-- ============================================================
         CÓMO FUNCIONA
    ============================================================ -->
    <section id="proceso" class="soft band-sand grid-dots">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow">Cómo funciona</p>
          <h2>Tres pasos. <em class="accent wraps line">Sin compromiso de&nbsp;implementar.</em></h2>
        </div>

${flowSteps([
          ['i-step1', 'Conversación inicial sin costo', 'Nos cuentas cómo opera tu negocio y dónde se te va el tiempo.'],
          ['i-step2', 'Propuesta de alcance', 'Te decimos qué incluye, cuántas sesiones toma y cuánto cuesta antes de empezar.'],
          ['i-step4', 'Sesiones y entrega', 'Trabajamos sobre tu operación real. Al final sabes qué hacer, cómo y con qué.']
        ], 'pasos')}
      </div>
    </section>

${faqBlock(advFaq, '', 'Antes de empezar. <em class="accent wraps line">Lo que suelen&nbsp;preguntarnos.</em>')}
${nextStep('Mira proyectos que <em class="accent">ya están operando.</em>', '/casos')}
  </main>
`
  };

  /* =============================== SOLUCIONES =============================== */
  const soluciones = {
    title: 'Soluciones de automatización con IA | Automa',
    desc: 'Atención y ventas por WhatsApp, plataformas de gestión, seguimiento de clientes, agendamiento, reportes y campañas. Así trabajamos, en cuatro pasos.',
    ogTitle: 'Automa — Soluciones de automatización con IA',
    main: `  <main id="main" class="ruled">

${SERVICIOS('01', 'h1')}
${PROCESO_FULL('02')}
${nextStep('Mira estos sistemas&nbsp;<em class="accent">funcionando.</em>', '/casos')}
  </main>
`
  };

  /* =============================== CASOS =============================== */
  const casos = {
    title: 'Casos: proyectos entregados y operando | Automa',
    desc: 'Un restaurante, dos fondos de inversión y un distribuidor de repuestos diésel. Sistemas con inteligencia artificial entregados y operando hoy.',
    ogTitle: 'Automa — Proyectos entregados y operando',
    main: `  <main id="main" class="ruled">

${casosPage()}
${nextStep('Sabes cuánto cuesta <em class="accent">antes de empezar.</em>', '/precios')}
  </main>
`
  };

  /* =============================== PRECIOS =============================== */
  const generalFaq = [
    ['¿Esto sirve para un negocio pequeño como el mío?', 'Sí. Los proyectos que tenemos operando son de negocios pequeños y medianos, como un restaurante, dos fondos de inversión y un distribuidor de repuestos. Cuanto más manual sea tu operación, más sentido tiene.'],
    ['¿Cuánto tarda tener el sistema funcionando?', 'Depende del alcance. Un sistema sencillo puede estar listo en pocos días; un asistente de WhatsApp o una plataforma de gestión toma más. En la propuesta queda el plan por etapas y lo que necesitamos de tu parte en cada una.'],
    ['¿Necesito saber de tecnología para usarlo?', 'No. El sistema se entrega funcionando y con capacitación. Lo que necesitas cambiar seguido, como precios, horarios o mensajes, queda en herramientas que ya conoces.'],
    ['¿Qué pasa si la inteligencia artificial responde algo mal?', 'El sistema opera dentro de reglas que definimos contigo. Cuando algo sale de lo previsto, le pasa la conversación a una persona. Antes de entregarlo lo probamos con casos reales de tu negocio, y durante el mantenimiento lo seguimos ajustando.'],
    ['¿De quién es el sistema?', 'Si contratas solo la implementación, los desarrollos hechos para tu proyecto pasan a ser tuyos al completar el pago. Si contratas implementación con mantenimiento, recibes una licencia de uso mientras el contrato esté vigente. Todo está detallado en nuestros <a href="/terminos">Términos y&nbsp;Condiciones</a>.'],
    ['¿Qué pasa con los datos de mis clientes?', 'Cada cliente opera en un entorno separado y los datos no se mezclan. Actuamos como encargados del tratamiento y seguimos las instrucciones de tu negocio, conforme a la Ley 1581 de 2012. Consulta nuestra <a href="/privacidad">Política de&nbsp;Privacidad</a>.'],
    ['¿Trabajan con negocios fuera de Bogotá?', 'Sí. Todo el sistema funciona por WhatsApp y en la nube, así que no necesitamos estar en tu ciudad para construirlo ni para darle soporte. Hoy nuestros proyectos entregados son en Bogotá, y las reuniones y la implementación las hacemos a distancia para cualquier negocio en Colombia.'],
    ['¿Y si al final no funciona como esperaba?', 'Ves el sistema funcionando antes del pago final. Si en la entrega no cumple lo que quedó escrito en la propuesta, lo ajustamos hasta que lo cumpla.']
  ];

  const precios = {
    title: 'Precios de automatización con IA | Automa',
    desc: 'Implementación desde $1.200.000 COP y mantenimiento desde $400.000 COP al mes, sin permanencia. La asesoría se cotiza según el tamaño de tu operación.',
    ogTitle: 'Automa — Precios de automatización con IA',
    faq: generalFaq,
    main: `  <main id="main" class="ruled">

    <!-- ============================================================
         INVERSIÓN — three open columns
    ============================================================ -->
    <section id="inversion" class="page-top">
      <div class="container">
        <div class="page-head reveal">
          <p class="eyebrow">Inversión</p>
          <h1 class="h-section">Sabes cuánto cuesta <em class="accent">antes de empezar.</em></h1>
          <p class="lead">La implementación y el mantenimiento tienen un precio de partida. La asesoría se cotiza según el tamaño de tu operación.</p>
        </div>

      </div>

      <!-- Mint panel: the three plans (Mantenimiento is the elevated white card) and, below, an 8/4 row:
           the hint and the legal note | the primary button. -->
      <div class="panel-mint plans-panel">
      <div class="container">
        <!-- Pricing table card: three columns whose rows line up (subgrid): name / price / condition /
             included / action. A hairline under the header rows spans all columns; columns are split by
             hairlines; Mantenimiento is tinted. The footer row sits inside the same card. -->
        <div class="price-table reveal">
          <div class="pt-grid">
            <article class="pt-col" id="plan-asesoria">
              <div class="pt-name"><p class="plan-name">Asesoría</p></div>
              <p class="plan-figure plan-figure--text">Se cotiza según el tamaño de tu operación</p>
              <ul class="plan-list">
                <li>${chk}Diagnóstico</li>
                <li>${chk}Acompañamiento con IA</li>
              </ul>
              <div class="pt-action"><a class="plan-link" href="/asesoria">Conoce la asesoría${arrow}</a></div>
            </article>
            <article class="pt-col">
              <div class="pt-name"><p class="plan-name">Implementación</p></div>
              <p class="plan-figure"><span class="plan-text">desde</span> $1.200.000</p>
              <p class="plan-text plan-sub">COP · pago único</p>
              <ul class="plan-list">
                <li>${chk}Análisis del proceso a&nbsp;automatizar</li>
                <li>${chk}Diseño y construcción del sistema</li>
                <li>${chk}Pruebas con datos reales de tu negocio</li>
                <li>${chk}Entrega, documentación y&nbsp;capacitación</li>
                <li>${chk}Plan por etapas, definido en la propuesta</li>
              </ul>
              <div class="pt-action"></div>
            </article>
            <article class="pt-col pt-col--rec" data-motion="brillo" data-motion-kind="hover">
              <span class="rec-sheen" aria-hidden="true"><i></i></span>
              <div class="pt-name"><p class="plan-name">Mantenimiento</p><span class="plan-name rec-pill">Recomendado</span></div>
              <p class="plan-figure"><span class="plan-text">desde</span> $400.000</p>
              <p class="plan-text plan-sub">COP al mes · sin permanencia</p>
              <ul class="plan-list">
                <li>${chk}Monitoreo del sistema en&nbsp;producción</li>
                <li>${chk}Corrección de fallas del sistema</li>
                <li>${chk}Ajustes menores cuando cambie tu operación</li>
                <li>${chk}Infraestructura incluida</li>
                <li>${chk}Cancelas con 30 días de aviso</li>
              </ul>
              <div class="pt-action"></div>
            </article>
          </div>
          <div class="pt-foot">
            <div class="pt-foot-copy">
              <p class="plans-hint">¿No sabes cuál necesitas? <a href="/asesoria">Empieza por el diagnóstico${arrow}</a></p>
              <p class="small">El valor final depende de la complejidad del proceso, del uso de inteligencia artificial y de cuántas herramientas hay que conectar. La pauta se cotiza aparte; el presupuesto publicitario lo pagas directamente a Meta o Google.</p>
            </div>
            <a class="btn btn-primary" id="ctaPricing" data-wa-inline="bar" href="https://wa.me/573178878200" ${ext}>
              <svg aria-hidden="true" focusable="false"><use href="#i-wa"/></svg>
              Preguntar por mi caso
            </a>
          </div>
        </div>
      </div>
      </div>
    </section>

${faqBlock(generalFaq, 'band-sand')}
${nextStep('Conoce a quien <em class="accent">está detrás.</em>', '/nosotros')}
  </main>
`
  };

  /* =============================== NOSOTROS =============================== */
  /* Founder photo: one constant. Until Foto_CV.jpg is replaced by a bust photo,
     `crop` shows a head-and-shoulders window of the source (x, y, width in source
     px; the frame is 4:5), below the banner text. With a proper bust photo set
     `crop: null` (object-fit: cover) and raise `frame` to enlarge it. `frame` is
     the display width in CSS px; keep it at or below the crop width so the photo
     is never upscaled beyond the source. */
  // foto-juan-v1.jpg is the head-and-shoulders window of Foto_CV.jpg (source x 458, y 296, 400×500) with a
  // margin around the visible 320×400 crop for the parallax; 30 KB instead of 190 KB.
  const PHOTO = { src: '/foto-juan-v1.jpg', width: 400, height: 500, frame: 320, crop: { x: 40, y: 50, w: 320 }, position: '50% 20%' };
  const portrait = () => {
    const c = PHOTO.crop, h = c ? c.w * 5 / 4 : 0;
    const style = c
      ? `width:${(PHOTO.width / c.w * 100).toFixed(3)}%;left:${(-c.x / c.w * 100).toFixed(3)}%;top:${(-c.y / h * 100).toFixed(3)}%`
      : `object-position:${PHOTO.position}`;
    return `<figure class="portrait${c ? ' portrait--crop' : ''}" style="--portrait-w:${PHOTO.frame}px" data-motion="parallax" data-motion-kind="scroll">
            <img src="${PHOTO.src}" alt="Juan Campo, fundador de Automa" width="${PHOTO.width}" height="${PHOTO.height}" loading="eager" fetchpriority="high" decoding="async" style="${style}">
          </figure>`;
  };
  const nosotros = {
    title: 'Nosotros: Juan Campo, fundador | Automa',
    desc: 'Ingeniero Industrial de la Javeriana con Máster en Dirección de Marketing y Gestión Comercial de ESIC. Pasó por Omnicom Media Group y Mars Inc. antes de fundar Automa en Bogotá.',
    ogTitle: 'Automa — Quién está detrás',
    main: `  <main id="main" class="ruled">

    <!-- ============================================================
         NOSOTROS — photo, name, role, bio
    ============================================================ -->
    <section id="perfil" class="page-top about">
      <div class="container">
        <div class="page-head reveal">
          <p class="eyebrow">Quién está detrás</p>
          <h1 class="h-section">Detrás de cada sistema hay <em class="accent">una persona.</em></h1>
        </div>

        <div class="about-grid">
          ${portrait()}
          <div class="about-text reveal">
            <h2 class="about-name">Juan Campo</h2>
            <p class="about-role">Fundador de Automa · Ingeniero Industrial</p>
            <p class="body">Ingeniero Industrial de la Javeriana, con un Máster en Dirección de Marketing y Gestión Comercial de ESIC Business School, en&nbsp;Barcelona.</p>
            <p class="body">Gestioné pauta digital para Frito Lay, Gatorade y Kaiser Permanente en Omnicom Media Group. Después lideré las operaciones de ecommerce en Amazon para mercados europeos en Mars Inc.</p>
            <p class="body">Al volver a Colombia vi el mismo patrón en todos lados: gente muy capaz perdiendo sus mejores horas en tareas que no la necesitaban. Automa nació ahí.</p>
            <p class="body">Por eso Automa une tres cosas que pocas veces van juntas: ingeniería de procesos para entender cómo opera tu negocio, atracción de clientes para traer más ventas y automatización con IA para que la operación no dependa de hacerlo todo a mano.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
         CITA
    ============================================================ -->
    <section class="about-quote band-sand">
      <div class="container">
        <blockquote class="pull" data-motion="cita" data-motion-kind="once" data-motion-state="ready">
          <p>«No construimos tecnología por construirla. Construimos sistemas que liberan tiempo real para personas reales.»</p>
        </blockquote>
      </div>
    </section>

    <!-- ============================================================
         HABLEMOS DIRECTAMENTE — personal contact row
    ============================================================ -->
    <section class="closing direct">
      <div class="container">
        <div class="closing-inner reveal">
          <p class="closing-line">Hablemos <em class="accent">directamente.</em></p>
          <div class="direct-row">
            ${waBtn('btn-primary', 'Escríbenos por WhatsApp', ' data-wa-inline')}
            <a class="link" href="https://www.linkedin.com/in/juancampoher/" ${ext}>LinkedIn${arrow}</a>
            <a class="link" href="mailto:${EMAIL}">${EMAIL}${arrow}</a>
          </div>
        </div>
      </div>
    </section>
  </main>
`
  };

  /* =============================== 404 =============================== */
  const notFound = {
    title: 'Página no encontrada | Automa',
    desc: 'Esta página no existe. Vuelve al inicio de Automa o escríbenos por WhatsApp.',
    ogTitle: 'Automa — Página no encontrada',
    main: `  <main id="main" class="ruled">

    <section class="page-top nf">
      <div class="container nf-grid">
        <div class="nf-main">
          <p class="eyebrow">Error 404</p>
          <h1 class="h-section">Esta página <em class="accent">no existe.</em></h1>
          <p class="lead">Es posible que el enlace haya cambiado o que la dirección tenga un error. Estas son las páginas principales:</p>
        </div>
        <nav class="nf-links" aria-label="Páginas principales">
          ${link('/', 'Inicio')}
          ${link('/asesoria', 'Asesoría')}
          ${link('/soluciones', 'Soluciones')}
          ${link('/casos', 'Casos')}
        </nav>
        <div class="nf-cta">${waBtn('btn-primary', 'Escríbenos por WhatsApp', ' data-wa-inline')}</div>
      </div>
    </section>

  </main>
`
  };

  return { inicio, asesoria, soluciones, casos, precios, nosotros, notFound, ORG };
};
module.exports.EMAIL = EMAIL;
