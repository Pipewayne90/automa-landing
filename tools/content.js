// Textos y estructura del sitio (v9). Una sola fuente de verdad para contacto, mensajes, proyectos y precios.
// Regla: si un dueño de negocio no lo necesita para decidir si escribe, no va.
const EMAIL = 'flowautomainfo@gmail.com';
const PHONE = '573178878200', PHONE_TXT = '+57 317 887 8200';
// Píxel de Meta. Vacío = no se carga nada y no hay aviso de cookies.
// Con un ID, el sitio muestra el aviso y solo carga el píxel si la persona acepta.
const PIXEL_ID = '2764807580521357'; // Automa_pixel
const PHOTO = '/foto-juan-v1.jpg';

const MSG = {
  general: 'Hola Juan, vi la página de Automa y quiero automatizar un proceso de mi negocio.',
  servicios: 'Hola Juan, vi los servicios de Automa y quiero saber cuál le sirve a mi negocio.',
  casos: 'Hola Juan, vi los proyectos de Automa y quiero algo así para mi negocio.',
  precios: 'Hola Juan, quiero saber cuánto costaría automatizar un proceso de mi negocio.',
  asesoria: 'Hola Juan, quiero información sobre la asesoría de Automa.'
};
const ext = 'target="_blank" rel="noopener noreferrer"';
const wa = m => `https://wa.me/${PHONE}?text=${encodeURIComponent(m)}`;
const ico = id => `<svg class="ico" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
const waBtn = (m, label, cls = '') => `<a class="btn ${cls}" data-wa href="${wa(m)}" ${ext}>${ico('i-wa')}<span>${label}</span></a>`;
const more = (href, t, attrs = '') => `<a class="more" href="${href}"${attrs}>${t}${ico('i-arrow')}</a>`;
const list = a => `<ul class="ticks">${a.map(t => `<li>${ico('i-check')}<span>${t}</span></li>`).join('')}</ul>`;

/* ============================ piezas compartidas ============================ */
const NAV = [['/servicios', 'Servicios'], ['/casos', 'Proyectos'], ['/precios', 'Precios'], ['/nosotros', 'Nosotros']];
const navLinks = active => NAV.map(([h, t]) => `<a href="${h}"${h === active ? ' aria-current="page"' : ''}>${t}</a>`).join('');

const header = (active, msg) => `  <a class="skip" href="#main">Saltar al contenido</a>
<header class="top" id="top-bar">
  <nav class="wrap" aria-label="Navegación principal">
    <a class="logo" href="/" aria-label="Automa, inicio"><svg viewBox="0 0 168.57 37.44" width="117" height="26" aria-hidden="true" focusable="false"><use href="#logo-automa-pequeno"/></svg></a>
    <div class="links">${navLinks(active)}</div>
    ${waBtn(msg, 'Escríbenos', 'btn-s')}
    <button class="burger" id="burger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><i></i><i></i></button>
  </nav>
  <div class="menu" id="menu" hidden>${navLinks(active)}</div>
</header>
`;

const footer = msg => `<footer class="foot">
  <div class="wrap foot-top">
    <svg viewBox="0 0 169.23 37.44" width="117" height="26" role="img" aria-label="Automa"><use href="#logo-automa"/></svg>
    <nav aria-label="Contacto y redes"><a data-wa href="${wa(msg)}" ${ext} aria-label="Escríbenos por WhatsApp al ${PHONE_TXT}">${PHONE_TXT}</a><a href="mailto:${EMAIL}">${EMAIL}</a><a href="https://www.instagram.com/automaflow.col/" ${ext}>Instagram</a><a href="https://www.linkedin.com/company/flowautoma/" ${ext}>LinkedIn</a></nav>
  </div>
  <div class="wrap foot-legal"><p>© 2026 Automa, Bogotá. C&amp;L RDM SAS · NIT 901713525</p><p><a href="/privacidad">Política de Privacidad</a><a href="/terminos">Términos y Condiciones</a>${PIXEL_ID ? '<button type="button" id="ckOpen">Cookies</button>' : ''}</p></div>
</footer>
`;
const tail = () => '';

const pageHead = (h1, lead) => `<section class="head paper glow"><div class="wrap"><h1>${h1}</h1><p class="lead">${lead}</p></div></section>`;
const closing = (msg, h2 = '¿Quieres algo así para tu negocio?') => `<section class="close-sec paper" id="contacto"><div class="wrap"><div class="close"><div><h2>${h2}</h2><p>Cuéntame qué te quita tiempo.</p></div>${waBtn(msg, 'Escríbele a Juan', 'btn-w')}</div></div></section>`;
const faqLd = (url, qa) => ({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });

/* ============================ ilustraciones ============================ */
const sk = w => `<i class="sk" style="width:${w}%"></i>`;
const row = (a, b) => `<p class="k-row"><span>${a}</span><b>${b}</b></p>`;
const card = (inner, cls = '') => `<div class="k ${cls}">${inner}</div>`;
const vis = (inner, cls = '') => `<div class="vis ${cls}" aria-hidden="true">${inner}</div>`;
const bars = a => `<div class="bars">${a.map((h, i) => `<i style="height:${h}%;--i:${i}"></i>`).join('')}</div>`;
const V = {
  fondo: card(`<p class="k-t">Fondo inmobiliario</p>${bars([48, 58, 54, 70, 79, 94])}${row('Socios', '5')}${row('Reporte', 'Al día')}`),
  excel: card(`<p class="k-file">${ico('i-sheet')}<span>importaciones.xlsx<small>Llegó por correo</small></span></p>`, 'k-back') + card(`<p class="k-t">Análisis</p>${[[70, 46], [54, 62], [64, 38]].map(r => `<p class="k-cells">${sk(r[0])}${sk(r[1])}</p>`).join('')}${row('Respuesta', 'Enviada')}`, 'k-front'),
  pedido: card(`<p class="msg in">Quiero 2 bandejas paisas</p><p class="msg out">Son $61.000 con domicilio. ¿A la dirección de siempre?</p>`, 'k-chat') + card(`<p class="k-ok">${ico('i-check')}Pago verificado</p>`, 'k-float'),
  dos: `<div class="k-two">${['Subfondo A', 'Subfondo B'].map((n, k) => card(`<p class="k-t">${ico('i-lock')}${n}</p>${[78, 56, 84].map(w => sk(k ? 130 - w : w)).join('')}`)).join('')}</div>`
};

/* ============================ proyectos ============================ */
// id, sector, título, antes, qué hace, ilustración, color de fondo
const CASES = [
  ['case2', 'Fondo de inversión inmobiliario', 'Cada socio ve su posición al día', 'Archivos de Excel que se desactualizaban.', 'Una plataforma donde los cinco socios consultan lo mismo.', V.fondo, 'c-green'],
  ['case4', 'Distribuidor de repuestos diésel', 'El análisis llega solo por correo', 'Revisar cada archivo de importaciones a mano.', 'Recibe el archivo por correo y devuelve el análisis listo.', V.excel, 'c-mint'],
  ['case1', 'Restaurante', 'Pedidos por WhatsApp de principio a fin', 'Una persona tomaba cada pedido, uno por uno.', 'Toma el pedido, verifica el pago y envía la comanda.', V.pedido, 'c-sand'],
  ['case3', 'Fondo de inversión', 'Nueve socios, cada fondo por separado', 'Necesitaban sus datos totalmente aparte.', 'Importa desde Excel y mantiene cada fondo aislado.', V.dos, 'c-ink']
];

/* ============================ inicio ============================ */
// Demostración: [negocio, «mi…» para WhatsApp, hora, mensajes (cliente, sistema, cliente, sistema), aviso al dueño]
const DEMO = [
  ['Consultorio', 'mi consultorio', '8:25 p. m.', ['Buenas noches, ¿tienen cita esta semana?', 'Sí. Jueves 10:00 a. m. o viernes 3:30 p. m. ¿Cuál te sirve?', 'El jueves', 'Listo, quedaste para el jueves. Te escribo un día antes.'], ['Cita nueva', 'Jueves, 10:00 a. m.']],
  ['Concesionario', 'mi concesionario', '1:10 p. m.', ['¿Todavía tienen la moto del anuncio?', 'Sí, está disponible. ¿La buscas de contado o financiada?', 'Financiada', 'Perfecto. Un asesor te llama hoy con las opciones.'], ['Interesado para llamar', 'Busca financiación']],
  ['Inmobiliaria', 'mi inmobiliaria', '7:40 p. m.', ['Busco arriendo de dos habitaciones en Cedritos', 'Claro. ¿Cuál es tu presupuesto mensual?', 'Hasta 2.500.000', 'Hay tres que cumplen. Te los envío y agendamos visita.'], ['Cliente calificado', 'Quiere visitar']],
  ['Restaurante', 'mi restaurante', '9:05 p. m.', ['Quiero 2 bandejas paisas a domicilio', 'Son $61.000 con domicilio. ¿A la dirección de siempre?', 'Sí, ya te mando el comprobante', 'Pago verificado. Tu pedido ya está en cocina.'], ['Pedido pagado', '$61.000, en cocina']]
];
const d0 = DEMO[0];
const demo = `<div class="demo" id="demo">
  <div class="tabs" role="group" aria-label="Elige un negocio">${DEMO.map((d, i) => `<button type="button" aria-pressed="${!i}">${d[0]}</button>`).join('')}</div>
  <div class="phone"><p class="phone-h"><span class="dot">${ico('i-wa')}</span><strong id="dName">${d0[0]}</strong><span id="dTime">${d0[2]}</span></p>
    <div class="chat">${d0[3].map((t, i) => `<p class="msg ${i % 2 ? 'out' : 'in'} on">${t}</p>`).join('')}</div></div>
  <div class="alert on" id="dAlert"><span>${ico('i-check')}</span><p><small>Te avisa a ti</small><strong>${d0[4][0]}</strong><em>${d0[4][1]}</em></p></div>
  <p class="demo-foot"><span>Ejemplo ilustrativo</span><button type="button" id="demoBtn" hidden>Repetir</button></p>
  <script type="application/json" id="demoData">${JSON.stringify(DEMO)}</script>
</div>`;

const calcMsg = h => `Hola Juan, hice la cuenta en la página: se me van unas ${h} horas al mes en tareas repetitivas. Quiero ver qué se puede automatizar.`;

const inicio = {
  file: 'index.html', path: '/', msg: MSG.general,
  title: 'Automa | Automatización con IA para negocios en Colombia',
  desc: 'Asistentes de WhatsApp, agendas y plataformas a la medida para negocios en Colombia. La inteligencia artificial hace lo repetitivo y tú sigues al mando.',
  ogTitle: 'Automa — Automatización con IA para negocios',
  // Anclas de versiones anteriores que ya se compartieron.
  preHead: `  <script>(function(){var m={'#servicios':'/servicios','#confianza':'/precios#faq','#inversion':'/precios','#nosotros':'/nosotros','#proceso':'/precios#proceso','#faq':'/precios#faq'};function go(){var t=m[location.hash];if(t)location.replace(t);}go();addEventListener('hashchange',go);})();</script>\n`,
  main: `<section class="hero paper glow" id="top"><div class="wrap hero-grid">
  <div><h1><span>La IA hace lo repetitivo.</span> <span>Tú sigues al mando.</span></h1>
    <p class="lead">Creamos asistentes de WhatsApp, agendas y plataformas a la medida para negocios en Colombia.</p>
    ${waBtn(MSG.general, 'Escríbenos por WhatsApp', 'btn-l')}
    <p class="note">Te responde Juan, el fundador. La primera conversación no tiene costo.</p></div>
  ${demo}
</div></section>
<section class="sec white" id="que-hacemos"><div class="wrap">
  <h2>Lo que dejas de hacer a mano</h2>
  <div class="bento">
    <article class="b-main c-green"><div><h3>Responder por WhatsApp</h3><p>Precios, horarios y pedidos, a cualquier hora. Si algo necesita tu criterio, te pasa la conversación.</p></div>
      ${vis(card('<p class="msg in">¿Atienden los sábados?</p><p class="msg out">Sí, de 8:00 a. m. a 1:00 p. m. ¿Te aparto un espacio?</p>', 'k-chat') + card(`<p class="k-ok">${ico('i-user-check')}Pasó una conversación a tu equipo</p>`, 'k-float'))}</article>
    <article class="c-mint"><div><h3>Agendar y hacer seguimiento</h3><p>Aparta citas, las recuerda y retoma a quien no volvió.</p></div>${vis(card(row('9:00 a. m.', 'Confirmada') + row('10:30 a. m.', 'Confirmada') + row('2:00 p. m.', 'Recordatorio')))}</article>
    <article class="c-sand"><div><h3>Ordenar tu operación</h3><p>Clientes, pedidos y números en una plataforma a tu medida.</p></div>${vis(card(bars([46, 58, 52, 70, 80, 94]) + row('Reporte del día', 'Enviado')))}</article>
  </div>
  <p class="from">${more('/servicios', 'Ver todos los servicios')}<span>Implementación desde $1.200.000 COP. <a href="/precios">Ver precios</a></span></p>
</div></section>
<section class="mint" id="cuenta"><div class="wrap"><div class="calc">
  <div><h2 id="cL">¿Cuántas horas al día se te van en tareas repetitivas?</h2>
    <div class="range"><input type="range" id="cR" min="0.5" max="6" step="0.5" value="2" aria-labelledby="cL" aria-valuetext="2 horas al día" style="--v:27.3%"><output id="cO" for="cR">2 horas al día</output></div></div>
  <div class="calc-n"><p><strong id="cH">48</strong> horas al mes</p><p id="cD">Son 6 días de trabajo de 8 horas.</p><a class="more" id="cA" data-wa href="${wa(calcMsg(48))}" ${ext}>Ver qué se puede automatizar${ico('i-arrow')}</a></div>
</div></div></section>
<section class="sec paper" id="casos"><div class="wrap">
  <h2>Proyectos que ya entregamos</h2>
  <ul class="shelf" tabindex="0" aria-label="Proyectos entregados">${CASES.map(([id, s, t, , , m, c]) => `<li><a href="/casos#${id}">${vis(m, c)}<span>${s}</span><strong>${t}</strong></a></li>`).join('')}</ul>
  <p class="center">${more('/casos', 'Ver los proyectos')}</p>
</div></section>
${closing(MSG.general, '¿Qué te está quitando tiempo?').replace('Cuéntame qué te quita tiempo.', 'Cuéntame y te digo si se puede automatizar.')}`,
  graph: [{ '@type': 'WebSite', '@id': 'https://www.flowautoma.com/#website', url: 'https://www.flowautoma.com/', name: 'Automa', inLanguage: 'es-CO', publisher: { '@id': 'https://www.flowautoma.com/#organization' } }]
};

const ORG = {
  '@type': ['Organization', 'ProfessionalService'], '@id': 'https://www.flowautoma.com/#organization',
  name: 'Automa', alternateName: ['flowautoma', 'Automa Flow', 'automaflow'], legalName: 'C&L RDM SAS', taxID: '901713525',
  url: 'https://www.flowautoma.com/', logo: 'https://www.flowautoma.com/icon-512.png', description: inicio.desc,
  telephone: PHONE_TXT, email: EMAIL, foundingDate: '2026', areaServed: 'Colombia',
  address: { '@type': 'PostalAddress', addressLocality: 'Bogotá', addressCountry: 'CO' },
  founder: { '@type': 'Person', name: 'Juan Campo', jobTitle: 'Fundador', url: 'https://www.flowautoma.com/nosotros' },
  sameAs: ['https://www.linkedin.com/company/flowautoma/', 'https://www.instagram.com/automaflow.col/']
};

/* ============================ servicios ============================ */
const steps = a => card(a.map(([i, t, s]) => `<p class="k-file">${ico(i)}<span>${t}<small>${s}</small></span></p>`).join(''), 'k-steps');
// id, título, qué es, ejemplos, ilustración, color, mensaje de WhatsApp
const SERVICES = [
  ['asistentes', 'Asistentes de WhatsApp con IA', 'Atienden a tus clientes a cualquier hora, con las reglas de tu negocio.', ['Responden precios, horarios y dudas', 'Toman pedidos y agendan citas', 'Te pasan la conversación si hace falta criterio'],
    card('<p class="msg in">¿Instalan a domicilio?</p><p class="msg out">Sí. ¿En qué barrio estás y qué día te sirve?</p>', 'k-chat') + card(`<p class="k-ok">${ico('i-check')}Visita agendada</p>`, 'k-float'), 'c-green', 'un asistente de WhatsApp con IA'],
  ['procesos', 'Automatización de procesos', 'Lo que hoy haces copiando, revisando y reenviando pasa a hacerse solo.', ['Correos y archivos de Excel que se procesan solos', 'Seguimiento a quien preguntó y no compró', 'Reportes que llegan listos a tu correo'],
    steps([['i-sheet', 'Llega el archivo', 'Por correo'], ['i-sparkles', 'Se revisa y se ordena', 'Con tus reglas'], ['i-check', 'Recibes el reporte', 'Sin tocar nada']]), 'c-sand', 'automatizar un proceso'],
  ['plataformas', 'Plataformas a la medida', 'Una aplicación propia para dejar de depender de archivos sueltos.', ['Clientes, pedidos o inventario en un solo lugar', 'Cada persona ve solo lo que le corresponde', 'Números al día para decidir'],
    card(`<p class="k-t">Procesos de hoy</p>${row('Cotizaciones', '12')}${row('En proceso', '7')}${row('Por entregar', '3')}`), 'c-mint', 'una plataforma a la medida'],
  ['pauta', 'Pauta digital con seguimiento', 'Campañas en Meta y Google, conectadas a un sistema que atiende a quien responde.', ['Creamos y manejamos las campañas', 'Cada interesado queda registrado', 'Sabes a quién atender primero'],
    card(`<p class="k-t">Interesados</p>${row('Llegó por Meta', 'Calificado')}${row('Llegó por Google', 'Calificado')}${row('Llegó por Meta', 'Por revisar')}`), 'c-ink', 'pauta digital con seguimiento']
];
const ADVICE = [
  ['Diagnóstico', 'Si no sabes qué automatizar', 'Revisamos cómo trabajas y te decimos qué vale la pena y qué no.', ['Un mapa de lo que más tiempo te quita', 'Qué hacer primero, con qué herramientas y a qué costo', 'Un documento claro, sin tecnicismos'], 'un diagnóstico de mi negocio', 'Quiero un diagnóstico'],
  ['Acompañamiento con IA', 'Si ya usas IA y quieres aprovecharla mejor', 'Sesiones de trabajo contigo o con tu equipo, sobre tus casos reales.', ['Cómo organizar tu trabajo con IA', 'Qué herramientas te sirven según lo que haces', 'Cómo cuidar la información sensible'], 'acompañamiento para usar mejor la IA', 'Quiero acompañamiento']
];
const ask = t => `Hola Juan, me interesa ${t}.`;
const waMore = (t, label) => `<a class="more" data-wa href="${wa(ask(t))}" ${ext} aria-label="${label}: ${t}">${label}${ico('i-arrow')}</a>`;
const servicios = {
  file: 'servicios.html', path: '/servicios', msg: MSG.servicios,
  title: 'Servicios de automatización con IA y asesoría | Automa',
  desc: 'Asistentes de WhatsApp con IA, automatización de procesos, plataformas a la medida, pauta digital y asesoría en inteligencia artificial para negocios en Colombia.',
  ogTitle: 'Automa — Servicios de automatización con IA y asesoría',
  main: `<section class="head paper glow"><div class="wrap"><h1>Lo construimos por ti o te decimos por dónde empezar</h1><p class="lead">Dos formas de trabajar con Automa, según lo claro que tengas lo que necesitas.</p>
  <nav class="jump" aria-label="Tipos de servicio"><a href="#creacion"><strong>Ya sé qué quiero resolver</strong><span>Creación y automatización</span>${ico('i-arrow')}</a><a href="#asesoria"><strong>No sé por dónde empezar</strong><span>Asesoría y consultoría</span>${ico('i-arrow')}</a></nav></div></section>
<section class="sec white" id="creacion"><div class="wrap"><h2>Creación y automatización</h2><p class="sub">Lo diseñamos, lo construimos y lo dejamos funcionando en tu negocio.</p>
  <div class="serv">${SERVICES.map(([id, t, d, l, m, c, q]) => `<article id="${id}">${vis(m, c)}<div><h3>${t}</h3><p>${d}</p>${list(l)}${waMore(q, 'Preguntar por este servicio')}</div></article>`).join('')}</div>
  <p class="from">Implementación desde $1.200.000 COP. ${more('/precios', 'Ver precios')}</p></div></section>
<section class="sec mint" id="asesoria"><div class="wrap"><h2>Asesoría y consultoría</h2><p class="sub">Para decidir bien antes de invertir. No te compromete a implementar con nosotros.</p>
  <div class="adv">${ADVICE.map(([t, w, d, l, q, b]) => `<article><p class="kind">${w}</p><h3>${t}</h3><p>${d}</p>${list(l)}${waMore(q, b)}</article>`).join('')}</div>
  <p class="center">Se cotiza según el tamaño de tu operación.</p></div></section>
${closing(MSG.servicios, '¿No sabes cuál necesitas?').replace('Cuéntame qué te quita tiempo.', 'Cuéntame qué te quita tiempo y te digo cuál te sirve.').replace('close-sec paper', 'close-sec paper pad')}`,
  graph: [{ '@type': 'OfferCatalog', '@id': 'https://www.flowautoma.com/servicios#catalogo', name: 'Servicios de Automa', itemListElement: [...SERVICES.map(s => [s[1], s[2]]), ...ADVICE.map(a => [a[0], a[2]])].map(([name, description]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name, description, areaServed: 'Colombia', provider: { '@id': 'https://www.flowautoma.com/#organization' } } })) }]
};

const casos = {
  file: 'casos.html', path: '/casos', msg: MSG.casos,
  title: 'Proyectos entregados | Automa',
  desc: 'Un restaurante, dos fondos de inversión y un distribuidor de repuestos diésel. Algunos de los sistemas que hemos entregado.',
  ogTitle: 'Automa — Proyectos entregados',
  main: `${pageHead('Algunos de los proyectos que hemos entregado', 'Los clientes aparecen sin nombre y las imágenes son recreaciones.')}
<section class="cases paper"><div class="wrap">${CASES.map(([id, s, t, b, d, m, c]) => `<article id="${id}">${vis(m, c)}<div><p class="kind">${s}</p><h2>${t}</h2><dl><div><dt>Antes</dt><dd>${b}</dd></div><div><dt>Solución</dt><dd>${d}</dd></div></dl></div></article>`).join('')}</div></section>
${closing(MSG.casos)}`
};

const precios = {
  file: 'precios.html', path: '/precios', msg: MSG.precios,
  title: 'Precios de automatización con IA | Automa',
  desc: 'Implementación desde $1.200.000 COP y mantenimiento desde $400.000 COP al mes, sin permanencia. La asesoría se cotiza según el tamaño de tu operación.',
  ogTitle: 'Automa — Precios de automatización con IA',
  faq: [
    [
        "¿Cuánto tarda tener el sistema funcionando?",
        "Depende del alcance. Un sistema sencillo puede estar listo en pocos días; un asistente de WhatsApp o una plataforma de gestión toma más. En la propuesta queda el plan por etapas y lo que necesitamos de tu parte en cada una."
    ],
    [
        "¿Qué pasa si la inteligencia artificial responde algo mal?",
        "El sistema opera dentro de reglas que definimos contigo. Cuando algo sale de lo previsto, le pasa la conversación a una persona. Antes de entregarlo lo probamos con casos reales de tu negocio, y durante el mantenimiento lo seguimos ajustando."
    ],
    [
        "¿De quién es el sistema?",
        "Si contratas solo la implementación, los desarrollos hechos para tu proyecto pasan a ser tuyos al completar el pago. Si contratas implementación con mantenimiento, recibes una licencia de uso mientras el contrato esté vigente. Todo está detallado en nuestros <a href=\"/terminos\">Términos y Condiciones</a>."
    ],
    [
        "¿Qué pasa con los datos de mis clientes?",
        "Cada cliente opera en un entorno separado y los datos no se mezclan. Actuamos como encargados del tratamiento y seguimos las instrucciones de tu negocio, conforme a la Ley 1581 de 2012. Consulta nuestra <a href=\"/privacidad\">Política de Privacidad</a>."
    ],
    [
        "¿Trabajan con negocios fuera de Bogotá?",
        "Sí. Todo el sistema funciona por WhatsApp y en la nube, así que no necesitamos estar en tu ciudad para construirlo ni para darle soporte. Hoy nuestros proyectos entregados son en Bogotá, y las reuniones y la implementación las hacemos a distancia para cualquier negocio en Colombia."
    ],
    [
        "¿Y si al final no funciona como esperaba?",
        "Ves el sistema funcionando antes del pago final. Si en la entrega no cumple lo que quedó escrito en la propuesta, lo ajustamos hasta que lo cumpla."
    ]
]
};
precios.main = `${pageHead('Sabes cuánto cuesta antes de empezar', 'El valor final depende de tu proceso y de las herramientas que haya que conectar. Queda escrito en la propuesta.')}
<section class="prices paper" id="inversion"><div class="wrap"><div class="plans">
  <article class="p-main"><h2>Implementación</h2><p class="price"><small>desde</small>$1.200.000</p><p>COP, pago único</p>${list(['Análisis, diseño y construcción', 'Pruebas con datos reales de tu negocio', 'Entrega con documentación y capacitación'])}</article>
  <article><h2>Mantenimiento</h2><p class="price"><small>desde</small>$400.000</p><p>COP al mes, sin permanencia</p>${list(['Monitoreo y corrección de fallas', 'Ajustes menores e infraestructura incluida', 'Cancelas con 30 días de aviso'])}</article>
  <article id="asesoria"><h2>Asesoría</h2><p class="price price-t">Se cotiza según tu operación</p><p>Si aún no sabes qué automatizar</p>${list(['Diagnóstico: qué vale la pena automatizar y qué no', 'Acompañamiento, si ya usas IA y quieres aprovecharla mejor', 'Sin compromiso de implementar'])}${more('/servicios#asesoria', 'Ver en qué consiste')}</article>
</div>
<div class="after">${waBtn(MSG.precios, 'Preguntar por mi caso')}<p>La pauta se cotiza aparte y el presupuesto publicitario lo pagas directamente a Meta o Google.</p></div></div></section>
<section class="sec white" id="proceso"><div class="wrap"><h2>Así empieza</h2><ol class="path">${[['Conversamos', 'Nos cuentas qué te consume el día. No tiene costo.'], ['Recibes la propuesta', 'Qué se automatiza, cómo y cuánto cuesta.'], ['Lo ves funcionando', 'Con datos reales, antes del pago final.'], ['Lo entregamos', 'Con capacitación y soporte.']].map(([t, b]) => `<li><h3>${t}</h3><p>${b}</p></li>`).join('')}</ol></div></section>
<section class="sec paper" id="faq"><div class="wrap"><h2>Preguntas frecuentes</h2><div class="faq">${precios.faq.map(([q, a]) => `<details name="faq"><summary><span>${q}</span>${ico('i-plus')}</summary><p>${a}</p></details>`).join('')}</div></div></section>
${closing(MSG.precios, '¿Quieres saber cuánto costaría lo tuyo?')}`;

const nosotros = {
  file: 'nosotros.html', path: '/nosotros', msg: MSG.general,
  title: 'Nosotros: Juan Campo, fundador | Automa',
  desc: 'Ingeniero Industrial de la Javeriana con Máster en Dirección de Marketing y Gestión Comercial de ESIC. Pasó por Omnicom Media Group y Mars Inc. antes de fundar Automa en Bogotá.',
  ogTitle: 'Automa — Quién está detrás',
  main: `<section class="about paper glow" id="perfil"><div class="wrap about-grid">
  <div><h1>Detrás de cada sistema hay una persona</h1>
  <p class="lead">Soy Juan Campo, ingeniero industrial y fundador de Automa.</p>
  <p>Ayudo a negocios en Colombia a quitarse de encima el trabajo repetitivo. Primero entiendo cómo operan; después diseño y construyo el sistema que lo resuelve.</p>
  <p>Antes trabajé en pauta digital y ecommerce. Al volver a Colombia vi a gente muy capaz perdiendo sus mejores horas en tareas que no la necesitaban. Por eso existe Automa.</p>
  <div class="after">${waBtn(MSG.general, 'Escríbeme por WhatsApp', 'btn-l')}${more('https://www.linkedin.com/in/juancampoher/', 'Mi LinkedIn', ' ' + ext)}</div></div>
  <figure><img src="${PHOTO}" alt="Juan Campo, fundador de Automa" width="400" height="500" fetchpriority="high" decoding="async"></figure>
</div></section>
<section class="sec white"><div class="wrap"><h2>De dónde vengo</h2><ul class="cv">${[['Mars Inc.', 'Operaciones de ecommerce en Amazon para mercados europeos.'], ['Omnicom Media Group', 'Pauta digital para Frito Lay, Gatorade y Kaiser Permanente.'], ['ESIC, Barcelona', 'Máster en Dirección de Marketing y Gestión Comercial.'], ['Universidad Javeriana', 'Ingeniería Industrial.']].map(([t, b]) => `<li><strong>${t}</strong><p>${b}</p></li>`).join('')}</ul></div></section>
<section class="sec paper"><div class="wrap"><h2>Lo que junto en Automa</h2><div class="trio">
  <article class="c-sand"><h3>Procesos</h3><p>Entiendo cómo opera tu negocio antes de tocar nada.</p></article>
  <article class="c-mint"><h3>Clientes</h3><p>Hago que lleguen personas con interés real en comprarte.</p></article>
  <article class="c-green"><h3>Automatización</h3><p>Lo que se repite deja de depender de ti.</p></article></div></div></section>
${closing(MSG.general, '¿Hablamos de tu negocio?')}`
};

const notFound = {
  file: '404.html', path: '/404', msg: MSG.general, noindex: true,
  title: 'Página no encontrada | Automa', desc: 'Esta página no existe. Vuelve al inicio de Automa o escríbenos por WhatsApp.', ogTitle: 'Automa — Página no encontrada',
  main: `<section class="head paper glow"><div class="wrap"><h1>Esta página no existe</h1><p class="lead">Es posible que el enlace haya cambiado.</p>${more('/', 'Volver al inicio')}</div></section>`
};

module.exports = { PAGES: [inicio, servicios, casos, precios, nosotros, notFound], ORG, MSG, EMAIL, PIXEL_ID, header, footer, tail, faqLd };
