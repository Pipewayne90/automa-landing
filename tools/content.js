// Page content for site-v2. Moved blocks are copied verbatim from the
// one-page index (main @ f0c0254); new blocks use only approved copy.
module.exports = ({ waBtn, link, arrow, ext, contactBand, faqBlock }) => {
  const chk = '<svg class="ico-check" aria-hidden="true" focusable="false"><use href="#i-check"/></svg>';
  const tile = id => `<span class="tile" aria-hidden="true"><svg><use href="#${id}"/></svg></span>`;

  /* ======================= shared section bodies ======================= */

  const SERVICIOS = (n, h) => `    <!-- ============================================================
         SERVICIOS
    ============================================================ -->
    <section id="servicios" class="page-top">
      <div class="container">
        <div class="section-head split reveal">
          <div class="head-left">
            <p class="eyebrow"><span class="n">${n}</span>Qué construimos</p>
            <${h} class="h-section">Sistemas hechos sobre <em class="accent wraps">tu forma de trabajar.</em></${h}>
          </div>
          <p class="lead">Cada negocio pierde tiempo en un lugar distinto. Empezamos por encontrar el tuyo.</p>
        </div>

        <div class="svc-grid">
          <article class="svc reveal">${tile('i-msg')}<h3>Atención y ventas por WhatsApp</h3><p class="body">Responde preguntas, toma pedidos y agenda citas. A las once de la noche igual que a las diez de la mañana.</p></article>
          <article class="svc reveal">${tile('i-dash')}<h3>Plataformas de gestión a la medida</h3><p class="body">La información de tu negocio en un solo lugar, al día y sin archivos sueltos.</p></article>
          <article class="svc reveal">${tile('i-user-check')}<h3>Seguimiento automático de clientes</h3><p class="body">Contacta a quien quedó sin respuesta en el momento correcto y registra cada interacción.</p></article>
          <article class="svc reveal">${tile('i-cal')}<h3>Agendamiento y recordatorios</h3><p class="body">Confirmaciones y recordatorios que salen solos. Menos citas perdidas, cero llamadas manuales.</p></article>
          <article class="svc reveal">${tile('i-chart')}<h3>Reportes automáticos</h3><p class="body">Los números que importan llegan a tu celular cada mañana, listos para decidir.</p></article>
          <article class="svc reveal">${tile('i-mega')}<h3>Campañas y automatización</h3><p class="body">Pauta en Meta y Google para atraer clientes, y un sistema que los califica y les hace seguimiento.</p></article>
        </div>

        <div class="sectors grid12 reveal">
          <p class="eyebrow">Ya operando en</p>
          <p class="body">Restaurantes, fondos de inversión inmobiliaria y distribución de repuestos diésel. Podemos construir sistemas para salud y bienestar, ecommerce, servicios profesionales, inmobiliarias, concesionarios y educación.</p>
        </div>
      </div>
    </section>
`;

  const STEPS4 = [
    ['i-step1', '01', 'Conversación', 'Nos cuentas qué te consume el día. Sin formularios largos ni propuestas antes de entender el problema.'],
    ['i-step2', '02', 'Propuesta clara', 'Qué vamos a automatizar, cómo funciona, cuánto cuesta y cuánto tarda. En español, sin tecnicismos.'],
    ['i-step3', '03', 'Construcción', 'Lo probamos con datos reales de tu negocio. Lo ves funcionando antes de pagar el saldo.'],
    ['i-step4', '04', 'Entrega y soporte', 'Queda entregado, funcionando y monitoreado. Si tu negocio cambia, lo ajustamos.']
  ];

  const PROCESO_FULL = n => `    <!-- ============================================================
         CÓMO TRABAJAMOS
    ============================================================ -->
    <section id="proceso" class="soft">
      <div class="container">
        <div class="section-head split reveal">
          <div class="head-left">
            <p class="eyebrow"><span class="n">${n}</span>Cómo trabajamos</p>
            <h2>Cuatro pasos. <em class="accent">Cero sorpresas.</em></h2>
          </div>
          <p class="lead">Sabes qué pasa en cada etapa, cuánto cuesta y cuándo termina. Y la IA trabaja con reglas que no se negocian.</p>
        </div>

        <ol class="steps">
${STEPS4.map(([i, num, t, b]) => `          <li class="step reveal">${tile(i)}<span class="step-num" aria-hidden="true">${num}</span><div><h3>${t}</h3><p class="body">${b}</p></div></li>`).join('\n')}
        </ol>

        <div class="rules-panel reveal" id="confianza">
          <h3 class="panel-title">Reglas que no negociamos</h3>
          <div class="rules">
            <div class="rule">${tile('i-sliders')}<div><h3>Hace solo lo que acordamos</h3><p class="body">Trabaja dentro de las reglas de tu negocio: precios, horarios, tono y límites.</p></div></div>
            <div class="rule">${tile('i-user')}<div><h3>Te pasa la conversación</h3><p class="body">Si una pregunta sale de lo previsto o necesita criterio, la atiende una persona de tu equipo.</p></div></div>
            <div class="rule">${tile('i-lock')}<div><h3>Tus datos no se mezclan</h3><p class="body">Cada cliente opera en un entorno separado, conforme a la Ley 1581 de 2012.</p></div></div>
          </div>
        </div>

        <div class="page-links link-row reveal">
          ${link('/casos', 'Ver los casos entregados')}
          ${link('/precios', 'Ver precios')}
          ${link('/asesoria', '¿No sabes por dónde empezar? Conoce la asesoría')}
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

  /* ---------------- case labels and lines (shared by home strip and /casos) ---------------- */
  const CASES = [
    { tab: 'Restaurante', cat: 'Restaurante · Bogotá', icon: 'i-msg', line: 'Pedidos por WhatsApp que se atienden solos.' },
    { tab: 'Fondo inmobiliario', cat: 'Fondo de inversión inmobiliario · Bogotá', icon: 'i-dash', line: 'Cinco socios entran a una sola plataforma que consolida el estado del fondo.' },
    { tab: 'Fondo de inversión', cat: 'Fondo de inversión · Bogotá', icon: 'i-lock', line: 'Nueve socios sobre una arquitectura que mantiene los datos de cada fondo totalmente separados.' },
    { tab: 'Repuestos', cat: 'Distribuidor de repuestos diésel · Bogotá', icon: 'i-mail', line: 'Análisis de importaciones que llega solo por correo.' }
  ];

  const statusLine = '<p class="case-status"><span class="live-dot" aria-hidden="true"></span>Entregado · Operando</p>';

  const CASOS_PAGE = `    <!-- ============================================================
         CASOS — DARK BAND (light below 1024px)
    ============================================================ -->
    <section id="casos" class="band-wrap">
      <div class="band">
        <div class="band-glow" aria-hidden="true" style="top:-320px;right:-240px"></div>
        <div class="container">

          <div class="section-head casos-head reveal">
            <p class="eyebrow"><span class="n">01</span>Proyectos entregados</p>
            <h1 class="h-section">Cuatro sistemas entregados. <em class="accent">Operando hoy.</em></h1>
            <p class="lead">No son demos ni pilotos. Son proyectos cerrados, entregados a sus clientes y funcionando en producción.</p>
            <div class="hero-ctas head-cta">
              ${waBtn('btn-primary', 'Escríbenos por WhatsApp', ' id="ctaHead" data-wa-inline')}
            </div>
          </div>

          <!-- Below 1024px the four cases become tabs; on desktop the tablist is hidden. -->
          <div class="case-tabs four" role="tablist" aria-label="Proyectos entregados">
${CASES.map((c, i) => `            <button type="button" class="case-tab" role="tab" id="tabCase${i + 1}" aria-controls="case${i + 1}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${c.tab}</button>`).join('\n')}
          </div>

          <!-- CASE 1 · featured -->
          <div class="case case-feature reveal" id="case1">
            <div class="case-copy">
              ${statusLine}
              <p class="case-cat">${CASES[0].cat}</p>
              <h2 class="h3">Pedidos por WhatsApp que se atienden solos</h2>
              <p class="body">Un asistente de WhatsApp entiende el pedido, confirma disponibilidad y calcula el total. Después verifica el comprobante de pago y manda la comanda a cocina. El restaurante solo cocina.</p>
              <div class="stack-tags"><span>WhatsApp Business API</span><span>Claude AI</span><span>n8n</span><span>Supabase</span></div>
            </div>
            <div class="case-visual">
              <div class="wa-mock" data-mock>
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
              </div>
              <p class="caption">Recreación ilustrativa</p>
            </div>

          </div>

          <!-- CASES 2 & 3 -->
          <div class="case-pair">
            <div class="case case-col reveal" id="case2">
              <div class="case-copy">
                ${statusLine}
                <p class="case-cat">${CASES[1].cat}</p>
                <h2 class="h3">Plataforma de gestión — Fondo de inversión inmobiliario</h2>
                <p class="body">Cinco socios entran a una sola plataforma que consolida el estado del fondo. Registra cada compra y venta de inmuebles y muestra la posición de cada socio en tiempo real. Se acabaron los Excel desactualizados.</p>
                <div class="stack-tags"><span>React</span><span>Supabase</span><span>Claude AI</span></div>
              </div>
              <div class="case-visual">
                <div class="mock-slot">
                  <div class="dash" data-mock role="img" aria-label="Plataforma del fondo de inversión inmobiliario: estado del fondo, 5 socios y actividad reciente">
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
                  </div>
                </div>
                <p class="caption">Recreación ilustrativa</p>
              </div>

            </div>

            <div class="case case-col reveal" id="case3">
              <div class="case-copy">
                ${statusLine}
                <p class="case-cat">${CASES[2].cat}</p>
                <h2 class="h3">Plataforma de gestión — Fondo de inversión</h2>
                <p class="body">Un segundo fondo, un cliente distinto. Nueve socios sobre una arquitectura que mantiene los datos de cada fondo totalmente separados. El mismo sistema, escalado para otra operación.</p>
                <div class="stack-tags"><span>React</span><span>Supabase</span><span>Multi-tenant</span><span>Importación Excel</span></div>
              </div>
              <div class="case-visual">
                <div class="mock-slot">
                  <div class="dash dash-multi" data-mock role="img" aria-label="Plataforma del fondo de inversión: dos subfondos con datos aislados, 9 socios e importación de Excel">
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
                  </div>
                </div>
                <p class="caption">Recreación ilustrativa</p>
              </div>

            </div>
          </div>

          <!-- CASE 4 · second feature, mockup on the right -->
          <div class="case case-feature flip reveal" id="case4">
            <div class="case-copy">
              ${statusLine}
              <p class="case-cat">${CASES[3].cat}</p>
              <h2 class="h3">Análisis de importaciones que llega solo por correo</h2>
              <p class="body">El cliente envía por correo el archivo de importaciones y exportaciones. El sistema lo recibe, extrae solo la información que necesita, como referencia, descripción, marca y cantidad, y le devuelve el análisis listo para trabajar.</p>
              <div class="stack-tags"><span>n8n</span><span>Correo</span><span>Excel</span></div>
            </div>
            <div class="case-visual">
              <div class="dash mail-mock" data-mock role="img" aria-label="Correo con el archivo de importaciones y, debajo, el análisis listo con referencia, descripción, marca y cantidad">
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
              </div>
              <p class="caption">Recreación ilustrativa</p>
            </div>
          </div>

          <div class="case-cta reveal">
            <p class="lead">¿Quieres algo así para tu negocio? Cuéntanos tu caso.</p>
            <a class="btn btn-on-dark js-wa" data-wa-inline="bar" href="https://wa.me/573178878200" ${ext}>
              <svg aria-hidden="true" focusable="false"><use href="#i-wa"/></svg>
              Escríbenos por WhatsApp
            </a>
          </div>

          <div class="page-links link-row reveal">
            ${link('/soluciones', 'Ver qué construimos')}
            ${link('/precios', 'Ver precios')}
          </div>

        </div>
      </div>
    </section>
`;

  /* =============================== INICIO =============================== */
  const inicio = {
    title: 'Automa | Automatización con IA para negocios en Colombia',
    desc: 'Te ayudamos a decidir qué automatizar y construimos sistemas con inteligencia artificial que atienden clientes, toman pedidos, agendan y arman reportes. Cuatro sistemas entregados y operando.',
    ogTitle: 'Automa — Automatización con IA para negocios',
    ogDesc: 'Sistemas con inteligencia artificial que atienden clientes, toman pedidos, agendan y arman reportes.',
    // Old one-page anchors that now live on other pages (links already shared in outreach).
    preHead: `  <script>(function(){var m={'#servicios':'/soluciones','#confianza':'/soluciones#confianza','#inversion':'/precios','#faq':'/precios#faq'};function go(){var t=m[location.hash];if(t)location.replace(t);}go();addEventListener('hashchange',go);})();</script>
`,
    main: `  <main id="main">

    <!-- ============================================================
         HERO
    ============================================================ -->
    <section class="hero" id="top">
      <div class="container grid12">
        <p class="eyebrow hero-eyebrow">Automatización con inteligencia artificial · Bogotá, Colombia</p>
        <h1><span class="hl">La IA hace lo repetitivo.</span><span class="hl">Tú sigues <em class="accent">al mando.</em></span></h1>

        <div class="hero-copy">
          <p class="lead">Te ayudamos a decidir qué automatizar y construimos los sistemas con inteligencia artificial que atienden clientes, toman pedidos, agendan y arman reportes. Tú pones las reglas.</p>
          <div class="hero-ctas">
            ${waBtn('btn-primary', 'Escríbenos por WhatsApp', ' id="ctaHero" data-wa-inline')}
          </div>
          <ul class="assure">
            <li>${chk}4 sistemas entregados y operando</li>
            <li>${chk}Primera conversación sin costo</li>
            <li>${chk}Lo ves funcionando antes de pagar el saldo</li>
          </ul>
        </div>

        <div class="hero-visual">
          <div class="hero-glow" aria-hidden="true"></div>
          <div class="mock-card feed-card" id="feedCard" data-mock>
            <div class="feed-head">
              <span class="feed-title">Actividad del sistema</span>
              <span class="feed-sample"><i aria-hidden="true"></i>Vista de ejemplo</span>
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
    <section id="problema" class="soft">
      <div class="container">
        <p class="eyebrow reveal"><span class="n">01</span>El problema</p>
        <div class="grid12">
          <div class="problem-copy reveal">
            <h2>Tus mejores horas se van en tareas que <em class="accent">no te necesitan.</em></h2>
            <p class="lead">Confirmar citas una por una, responder las mismas preguntas, perseguir clientes que no contestaron. Y fuera de horario, nadie responde y la venta se pierde.</p>
            <p class="lead">Un sistema puede hacer ese trabajo por ti. Prueba el interruptor.</p>
          </div>

          <div class="problem-visual reveal">
            <div class="mock-card day-card" id="dayCard" data-mock>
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
    </section>

    <!-- ============================================================
         TRES CAMINOS
    ============================================================ -->
    <section id="caminos">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow"><span class="n">02</span>Cómo podemos ayudarte</p>
          <h2>Tres caminos. <em class="accent wraps">Tú eliges por dónde empezar.</em></h2>
        </div>

        <div class="paths">
          <article class="path reveal">${tile('i-search')}<h3>Diagnóstico</h3><p class="body">¿No sabes por dónde empezar? Revisamos tu operación y te decimos qué vale la pena automatizar y cómo.</p>${link('/asesoria#diagnostico', 'Conoce el diagnóstico')}</article>
          <article class="path reveal">${tile('i-step3')}<h3>Implementación</h3><p class="body">¿Ya sabes qué necesitas? Lo construimos, lo probamos con tus datos y te lo entregamos funcionando.</p>${link('/soluciones', 'Ver qué construimos')}</article>
          <article class="path reveal">${tile('i-sparkles')}<h3>Acompañamiento con IA</h3><p class="body">¿Ya usas inteligencia artificial? Te ayudamos a usarla mejor en tu negocio.</p>${link('/asesoria#acompanamiento', 'Conoce el acompañamiento')}</article>
        </div>
      </div>
    </section>

    <!-- ============================================================
         PRUEBA CORTA — dark band on desktop, light below 1024px
    ============================================================ -->
    <section id="casos" class="band-wrap">
      <div class="band">
        <div class="band-glow" aria-hidden="true" style="top:-320px;right:-240px"></div>
        <div class="container">
          <div class="section-head casos-head reveal">
            <p class="eyebrow"><span class="n">03</span>Proyectos entregados</p>
            <h2>4 sistemas entregados. <em class="accent">Operando hoy.</em></h2>
            <p class="lead">No son demos ni pilotos. Son proyectos cerrados, entregados a sus clientes y funcionando en producción.</p>
          </div>

          <ul class="proof-grid">
${CASES.map(c => `            <li class="proof-item reveal">${tile(c.icon)}<p class="case-cat">${c.cat}</p><p class="body">${c.line}</p></li>`).join('\n')}
          </ul>

          <div class="proof-foot reveal">
            ${link('/casos', 'Ver los casos')}
          </div>
        </div>
      </div>
    </section>

    <!-- ============================================================
         CÓMO TRABAJAMOS — resumen
    ============================================================ -->
    <section id="proceso">
      <div class="container">
        <div class="section-head split reveal">
          <div class="head-left">
            <p class="eyebrow"><span class="n">04</span>Cómo trabajamos</p>
            <h2>Cuatro pasos. <em class="accent">Cero sorpresas.</em></h2>
          </div>
          <p class="lead">Sabes qué pasa en cada etapa, cuánto cuesta y cuándo termina.</p>
        </div>

        <ol class="steps steps-compact">
${STEPS4.map(([i, num, t]) => `          <li class="step reveal">${tile(i)}<span class="step-num" aria-hidden="true">${num}</span><div><h3>${t}</h3></div></li>`).join('\n')}
        </ol>

        <div class="proc-foot reveal">
          ${link('/soluciones#proceso', 'Ver cómo trabajamos')}
        </div>
      </div>
    </section>

    <!-- ============================================================
         FUNDADOR — breve
    ============================================================ -->
    <section id="nosotros" class="soft">
      <div class="container grid12">
        <div class="brief-left reveal">
          <p class="eyebrow"><span class="n">05</span>Quién está detrás</p>
          <h2>Detrás de cada sistema hay <em class="accent">una persona.</em></h2>
        </div>
        <div class="brief-right reveal">
          <div class="founder-id">
            ${avatar}
            <div>
              <h3>Juan Campo</h3>
              <p class="small">Fundador · Ingeniero Industrial · MSc Marketing</p>
            </div>
          </div>
          <p class="body">Ingeniero Industrial de la Javeriana, MSc en Marketing de ESIC. Pasó por Omnicom Media Group y Mars Inc.</p>
          ${link('/nosotros', 'Conoce a quien está detrás')}
        </div>
      </div>
    </section>

${contactBand('06')}
  </main>
`,
    jsonld: null
  };

  inicio.jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        logo: 'https://www.flowautoma.com/icon-512.png',
        '@id': 'https://www.flowautoma.com/#organization',
        name: 'Automa',
        legalName: 'C&L RDM SAS',
        taxID: '901713525',
        url: 'https://www.flowautoma.com/',
        email: 'flowautomainfo@gmail.com',
        telephone: '+573178878200',
        foundingDate: '2026',
        address: { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressCountry: 'CO' },
        founder: { '@type': 'Person', name: 'Juan Campo', jobTitle: 'Fundador', sameAs: 'https://www.linkedin.com/in/juancampoher/' },
        sameAs: ['https://www.linkedin.com/company/flowautoma/', 'https://www.instagram.com/automaflow.col/']
      },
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
  const advCard = (id, icon, name, q, who, label, items) => `          <article class="price-card adv-card reveal" id="${id}">
            ${tile(icon)}
            <h2 class="adv-title">${name}</h2>
            <p class="adv-q">${q}</p>
            <p class="adv-label">Para quién</p>
            <p class="body">${who}</p>
            <p class="adv-label">${label}</p>
            <ul class="price-list">
${items.map(t => `              <li>${chk}${t}</li>`).join('\n')}
            </ul>
            <div class="adv-foot"><p>Se cotiza según el tamaño de tu operación.</p></div>
          </article>`;

  const asesoria = {
    title: 'Asesoría en automatización e IA | Automa',
    desc: 'Diagnóstico de tu operación y acompañamiento para usar mejor la inteligencia artificial en tu negocio. Te decimos qué automatizar, cómo y con qué herramientas.',
    ogTitle: 'Automa — Asesoría en automatización e IA',
    faq: advFaq,
    main: `  <main id="main">

    <!-- ============================================================
         ASESORÍA — encabezado y formatos
    ============================================================ -->
    <section id="asesoria" class="page-top">
      <div class="container">
        <div class="section-head split reveal">
          <div class="head-left">
            <p class="eyebrow"><span class="n">01</span>Asesoría</p>
            <h1 class="h-section">Antes de construir, <em class="accent wraps">sabes qué vale la pena.</em></h1>
          </div>
          <div class="head-right">
            <p class="lead">No necesitas tener nada construido. Revisamos tu operación con calma y te decimos qué automatizar, cómo hacerlo y con qué herramientas, incluidas las opciones que puedes hacer por tu cuenta.</p>
            <div class="hero-ctas head-cta">
              ${waBtn('btn-primary', 'Escríbenos por WhatsApp', ' id="ctaHead" data-wa-inline')}
            </div>
          </div>
        </div>

        <div class="adv-grid">
${advCard('diagnostico', 'i-search', 'Diagnóstico', '¿No sabes qué automatizar?',
  'Dueños de negocio que saben que pierden tiempo, pero no saben por dónde empezar o les preocupa cambiar cómo trabajan.',
  'Qué recibes', [
    'Una conversación para entender tu operación',
    'Un mapa de los procesos que más tiempo consumen',
    'Qué automatizar primero y qué no vale la pena',
    'Opciones de cómo hacerlo, con distintas herramientas y niveles de inversión',
    'Un documento claro, en español y sin tecnicismos'
  ])}
${advCard('acompanamiento', 'i-sparkles', 'Acompañamiento con IA', '¿Ya usas IA?',
  'Personas y equipos que ya usan herramientas de inteligencia artificial y quieren sacarles más provecho en su negocio.',
  'Qué incluye', [
    'Sesiones de trabajo sobre tus casos reales',
    'Cómo organizar tus flujos de trabajo con IA',
    'Buenas prácticas para manejar información sensible',
    'Recomendaciones de herramientas según lo que haces'
  ])}
        </div>

        <div class="page-links link-row reveal">
          ${link('/soluciones', '¿Ya sabes qué necesitas? Mira lo que construimos')}
          ${link('/precios', 'Ver precios de implementación')}
        </div>
      </div>
    </section>

    <!-- ============================================================
         CÓMO FUNCIONA
    ============================================================ -->
    <section id="proceso" class="soft">
      <div class="container">
        <div class="section-head reveal">
          <p class="eyebrow"><span class="n">02</span>Cómo funciona</p>
          <h2>Tres pasos. <em class="accent wraps line">Sin compromiso de implementar.</em></h2>
        </div>

        <ol class="steps steps-3">
          <li class="step reveal">${tile('i-step1')}<span class="step-num" aria-hidden="true">01</span><div><h3>Conversación inicial sin costo</h3><p class="body">Nos cuentas cómo opera tu negocio y dónde se te va el tiempo.</p></div></li>
          <li class="step reveal">${tile('i-step2')}<span class="step-num" aria-hidden="true">02</span><div><h3>Propuesta de alcance</h3><p class="body">Te decimos qué incluye, cuánto tarda y cuánto cuesta antes de empezar.</p></div></li>
          <li class="step reveal">${tile('i-step4')}<span class="step-num" aria-hidden="true">03</span><div><h3>Sesiones y entrega</h3><p class="body">Trabajamos sobre tu operación real. Al final sabes qué hacer, cómo y con qué.</p></div></li>
        </ol>
      </div>
    </section>

${faqBlock('03', advFaq, false)}
${contactBand('04', 'La conversación inicial no tiene costo.')}
  </main>
`
  };

  /* =============================== SOLUCIONES =============================== */
  const soluciones = {
    title: 'Soluciones de automatización con IA | Automa',
    desc: 'Atención y ventas por WhatsApp, plataformas de gestión, seguimiento de clientes, agendamiento, reportes y campañas. Así trabajamos, en cuatro pasos.',
    ogTitle: 'Automa — Soluciones de automatización con IA',
    main: `  <main id="main">

${SERVICIOS('01', 'h1')}
${PROCESO_FULL('02')}
${contactBand('03')}
  </main>
`
  };

  /* =============================== CASOS =============================== */
  const casos = {
    title: 'Casos: 4 sistemas entregados y operando | Automa',
    desc: 'Un restaurante, dos fondos de inversión y un distribuidor de repuestos diésel. Cuatro sistemas con inteligencia artificial entregados y operando hoy.',
    ogTitle: 'Automa — Cuatro sistemas entregados y operando',
    main: `  <main id="main">

${CASOS_PAGE}
  </main>
`
  };

  /* =============================== PRECIOS =============================== */
  const generalFaq = [
    ['¿Esto sirve para un negocio pequeño como el mío?', 'Sí. Los cuatro sistemas que tenemos operando son de negocios pequeños y medianos: un restaurante, dos fondos de inversión con menos de diez socios cada uno y un distribuidor de repuestos diésel. Entre más manual sea tu operación, más sentido tiene.'],
    ['¿Cuánto tarda tener el sistema funcionando?', 'Depende del alcance. Un sistema sencillo puede estar listo en pocos días. Un asistente de WhatsApp o una plataforma de gestión toma varias semanas. El plazo exacto queda escrito en la propuesta, antes de empezar.'],
    ['¿Necesito saber de tecnología para usarlo?', 'No. El sistema se entrega funcionando y con capacitación. Lo que necesitas cambiar seguido, como precios, horarios o mensajes, queda en herramientas que ya conoces.'],
    ['¿Qué pasa si la inteligencia artificial responde algo mal?', 'El sistema opera dentro de reglas que definimos contigo. Cuando algo sale de lo previsto, le pasa la conversación a una persona. Antes de entregarlo lo probamos con casos reales de tu negocio, y durante el mantenimiento lo seguimos ajustando.'],
    ['¿De quién es el sistema?', 'Si contratas solo la implementación, los desarrollos hechos para tu proyecto pasan a ser tuyos al completar el pago. Si contratas implementación con mantenimiento, recibes una licencia de uso mientras el contrato esté vigente. Todo está detallado en nuestros <a href="/terminos">Términos y Condiciones</a>.'],
    ['¿Qué pasa con los datos de mis clientes?', 'Cada cliente opera en un entorno separado y los datos no se mezclan. Actuamos como encargados del tratamiento y seguimos las instrucciones de tu negocio, conforme a la Ley 1581 de 2012. Consulta nuestra <a href="/privacidad">Política de Privacidad</a>.'],
    ['¿Trabajan con negocios fuera de Bogotá?', 'Sí. Todo el sistema funciona por WhatsApp y en la nube, así que no necesitamos estar en tu ciudad para construirlo ni para darle soporte. Hoy nuestros proyectos entregados son en Bogotá, y las reuniones y la implementación las hacemos a distancia para cualquier negocio en Colombia.'],
    ['¿Y si al final no funciona como esperaba?', 'Ves el sistema funcionando antes de pagar el saldo. Si en la entrega no cumple lo que quedó escrito en la propuesta, lo ajustamos hasta que lo cumpla. Por eso cobramos la mitad al inicio y no el total.']
  ];

  const precios = {
    title: 'Precios de automatización con IA | Automa',
    desc: 'Implementación desde $1.200.000 COP y mantenimiento desde $600.000 COP al mes, sin permanencia. La asesoría se cotiza según el tamaño de tu operación.',
    ogTitle: 'Automa — Precios de automatización con IA',
    faq: generalFaq,
    main: `  <main id="main">

    <!-- ============================================================
         INVERSIÓN
    ============================================================ -->
    <section id="inversion" class="page-top">
      <div class="container">
        <div class="section-head split reveal">
          <div class="head-left">
            <p class="eyebrow"><span class="n">01</span>Inversión</p>
            <h1 class="h-section">Sabes cuánto cuesta <em class="accent">antes de empezar.</em></h1>
          </div>
          <p class="lead">Cada proyecto tiene dos partes: la implementación y el mantenimiento mensual. Estos son los puntos de partida.</p>
        </div>

        <div class="price-grid">
          <article class="price-card reveal">
            <div class="price-head"><p class="price-name">Implementación</p></div>
            <p class="price-row"><span class="small">desde</span><span class="price">$1.200.000</span></p>
            <p class="small price-sub">COP · pago único</p>
            <ul class="price-list">
              <li>${chk}Análisis del proceso a automatizar</li>
              <li>${chk}Diseño y construcción del sistema</li>
              <li>${chk}Pruebas con datos reales de tu negocio</li>
              <li>${chk}Entrega, documentación y capacitación</li>
              <li>${chk}50% al inicio y 50% contra entrega funcional</li>
            </ul>
          </article>

          <span class="plus" aria-hidden="true"><svg><use href="#i-plus"/></svg></span>

          <article class="price-card featured reveal">
            <div class="price-head"><p class="price-name">Mantenimiento</p><span class="pill">Recomendado</span></div>
            <p class="price-row"><span class="small">desde</span><span class="price">$600.000</span></p>
            <p class="small price-sub">COP al mes · sin permanencia</p>
            <ul class="price-list">
              <li>${chk}Monitoreo del sistema en producción</li>
              <li>${chk}Corrección de fallas del sistema</li>
              <li>${chk}Ajustes menores cuando cambie tu operación</li>
              <li>${chk}Infraestructura incluida</li>
              <li>${chk}Cancelas con 30 días de aviso</li>
            </ul>
          </article>
        </div>

        <div class="price-foot grid12 reveal">
          <p class="small">El valor final depende de la complejidad del proceso, del uso de inteligencia artificial y de cuántas herramientas hay que conectar. La pauta se cotiza aparte; el presupuesto publicitario lo pagas directamente a Meta o Google.</p>
          <a class="btn btn-primary" id="ctaPricing" data-wa-inline="bar" href="https://wa.me/573178878200" ${ext}>
            <svg aria-hidden="true" focusable="false"><use href="#i-wa"/></svg>
            Preguntar por mi caso
          </a>
        </div>

        <div class="sectors price-adv grid12 reveal">
          <p class="eyebrow">Asesoría</p>
          <p class="body">Se cotiza según el tamaño de tu operación. <a href="/asesoria">Conoce la asesoría</a></p>
        </div>
      </div>
    </section>

${faqBlock('02', generalFaq, true)}
${contactBand('03')}
  </main>
`
  };

  /* =============================== NOSOTROS =============================== */
  const nosotros = {
    title: 'Nosotros: Juan Campo, fundador | Automa',
    desc: 'Ingeniero Industrial de la Javeriana con MSc en Marketing de ESIC. Pasó por Omnicom Media Group y Mars Inc. antes de fundar Automa en Bogotá.',
    ogTitle: 'Automa — Quién está detrás',
    main: `  <main id="main">

    <!-- ============================================================
         NOSOTROS
    ============================================================ -->
    <section id="nosotros" class="page-top">
      <div class="container grid12">
        <div class="founder-left reveal">
          <p class="eyebrow"><span class="n">01</span>Quién está detrás</p>
          <h1 class="h-section">Detrás de cada sistema hay <em class="accent">una persona.</em></h1>
          <blockquote class="quote">
            <p>«No construimos tecnología por construirla. Construimos sistemas que liberan tiempo real para personas reales.»</p>
          </blockquote>
          <p class="eyebrow track-label">Trayectoria</p>
          <dl class="track">
            <div><dt>Formación</dt><dd>Javeriana · ESIC</dd></div>
            <div><dt>Pauta</dt><dd>Omnicom Media Group</dd></div>
            <div><dt>Ecommerce</dt><dd>Mars Inc.</dd></div>
          </dl>
        </div>

        <div class="founder-right reveal">
          <div class="founder-id">
            ${avatar.replace('loading="lazy"', 'loading="eager"')}
            <div>
              <h2 class="h3">Juan Campo</h2>
              <p class="small">Fundador · Ingeniero Industrial · MSc Marketing</p>
            </div>
          </div>
          <div class="bio">
            <p class="body">Ingeniero Industrial de la Javeriana, con un Máster en Marketing de ESIC Business School, en Barcelona.</p>
            <p class="body">Gestioné pauta digital para Frito Lay, Gatorade y Kaiser Permanente en Omnicom Media Group. Después lideré las operaciones de ecommerce en Amazon para mercados europeos en Mars Inc.</p>
            <p class="body">Al volver a Colombia vi el mismo patrón en todos lados: gente muy capaz perdiendo sus mejores horas en tareas que no la necesitaban. Automa nació ahí.</p>
          </div>
          <a class="link" href="https://www.linkedin.com/in/juancampoher/" ${ext}>Ver perfil en LinkedIn${arrow}</a>
        </div>
      </div>
    </section>

${contactBand('02')}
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
      <div class="container">
        <p class="eyebrow">Error 404</p>
        <h1 class="h-section">Esta página <em class="accent">no existe.</em></h1>
        <p class="lead">Es posible que el enlace haya cambiado o que la dirección tenga un error. Estas son las páginas principales:</p>
        <div class="link-row">
          ${link('/', 'Inicio')}
          ${link('/asesoria', 'Asesoría')}
          ${link('/soluciones', 'Soluciones')}
          ${link('/casos', 'Casos')}
        </div>
        ${waBtn('btn-primary', 'Escríbenos por WhatsApp', ' data-wa-inline')}
      </div>
    </section>

  </main>
`
  };

  return { inicio, asesoria, soluciones, casos, precios, nosotros, notFound };
};
