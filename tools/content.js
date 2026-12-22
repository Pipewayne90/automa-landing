// Textos y estructura del sitio (v6). Una sola fuente de verdad para contacto, mensajes, casos y precios.
const EMAIL = 'flowautomainfo@gmail.com';
const PHONE = '573178878200', PHONE_TXT = '+57 317 887 8200';
// Píxel de Meta. Vacío = no se carga nada y no hay aviso de cookies.
// Con un ID, el sitio muestra el aviso y solo carga el píxel si la persona acepta.
const PIXEL_ID = '';
const PHOTO = '/foto-juan-v1.jpg';

const MSG = {
  general: 'Hola Juan, vi la página de Automa y quiero automatizar un proceso de mi negocio.',
  asesoria: 'Hola Juan, quiero información sobre la asesoría de Automa.',
  soluciones: 'Hola Juan, vi las soluciones de Automa y quiero automatizar un proceso de mi negocio.',
  casos: 'Hola Juan, vi los casos de Automa y quiero algo así para mi negocio.',
  precios: 'Hola Juan, quiero saber cuánto costaría automatizar un proceso de mi negocio.',
  diagnostico: 'Hola Juan, quiero un diagnóstico para mi negocio.',
  acompanamiento: 'Hola Juan, quiero información sobre el acompañamiento con IA.'
};
const ext = 'target="_blank" rel="noopener noreferrer"';
const wa = m => `https://wa.me/${PHONE}?text=${encodeURIComponent(m)}`;
const ico = id => `<svg class="ico" aria-hidden="true" focusable="false"><use href="#${id}"/></svg>`;
const waBtn = (m, label, cls = '', attrs = '') => `<a class="btn ${cls}" data-wa href="${wa(m)}" ${ext}${attrs}>${ico('i-wa')}<span>${label}</span></a>`;
const more = (href, t) => `<a class="more" href="${href}">${t}${ico('i-arrow')}</a>`;
const list = a => `<ul class="ticks">${a.map(t => `<li>${ico('i-check')}<span>${t}</span></li>`).join('')}</ul>`;

/* ============================ piezas compartidas ============================ */
const NAV = [['/soluciones', 'Soluciones'], ['/casos', 'Casos'], ['/asesoria', 'Asesoría'], ['/precios', 'Precios'], ['/nosotros', 'Nosotros']];
const navLinks = active => NAV.map(([h, t]) => `<a href="${h}"${h === active ? ' aria-current="page"' : ''}>${t}</a>`).join('');

const header = (active, msg) => `  <a class="skip" href="#main">Saltar al contenido</a>
<header class="top" id="top-bar">
  <nav class="wrap" aria-label="Navegación principal">
    <a class="logo" href="/" aria-label="Automa, inicio"><svg viewBox="0 0 168.57 37.44" width="122" height="27" aria-hidden="true" focusable="false"><use href="#logo-automa-pequeno"/></svg></a>
    <div class="links">${navLinks(active)}</div>
    ${waBtn(msg, 'Escríbenos', 'btn-s')}
    <button class="burger" id="burger" type="button" aria-label="Abrir menú" aria-expanded="false" aria-controls="menu"><i></i><i></i></button>
  </nav>
  <div class="menu" id="menu" hidden>${navLinks(active)}</div>
</header>
`;

const footer = msg => `<footer class="foot">
  <div class="wrap foot-grid">
    <div><svg viewBox="0 0 169.23 37.44" width="136" height="30" role="img" aria-label="Automa"><use href="#logo-automa"/></svg>
      <p>Automatización con inteligencia artificial para negocios reales. Bogotá, Colombia.</p></div>
    <nav aria-label="Navegación del pie de página"><a href="/">Inicio</a>${navLinks('')}<a href="/precios#faq">Preguntas frecuentes</a></nav>
    <div class="foot-contact"><a data-wa href="${wa(msg)}" ${ext} aria-label="Escríbenos por WhatsApp al ${PHONE_TXT}">${PHONE_TXT}</a><a href="mailto:${EMAIL}">${EMAIL}</a>
      <a href="https://www.instagram.com/automaflow.col/" ${ext}>Instagram</a><a href="https://www.linkedin.com/company/flowautoma/" ${ext}>LinkedIn de Automa</a><a href="https://www.linkedin.com/in/juancampoher/" ${ext}>LinkedIn de Juan Campo</a></div>
  </div>
  <div class="wrap foot-legal"><p>© 2026 Automa — C&amp;L RDM SAS · NIT 901713525</p><p><a href="/privacidad">Política de Privacidad</a><a href="/terminos">Términos y Condiciones</a></p></div>
</footer>
`;
const tail = msg => `<div class="bar" id="bar" role="region" aria-label="Contacto rápido">${waBtn(msg, 'Escríbenos por WhatsApp')}</div>
`;

/* Cierre de todas las páginas: la frase arma el mensaje de WhatsApp. */
const BIZ = ['un consultorio', 'un restaurante', 'un concesionario', 'una inmobiliaria', 'una distribuidora', 'una tienda en línea', 'un fondo de inversión', 'un negocio'];
const TASK = ['responder siempre lo mismo', 'confirmar citas a mano', 'tomar pedidos uno por uno', 'perseguir clientes', 'pasar datos a Excel', 'armar reportes a mano', 'hacer tareas repetitivas'];
const opts = a => a.map(t => `<option>${t}</option>`).join('');
const contact = `<section class="contact" id="contacto">
  <div class="wrap">
    <h2 class="contact-h">Cuéntale a Juan qué te quita tiempo.</h2>
    <p class="say">Hola Juan, tengo <span class="pick"><label class="vh" for="biz">Tu negocio</label><select id="biz">${opts(BIZ)}</select></span> y quiero dejar&nbsp;de <span class="pick"><label class="vh" for="task">La tarea</label><select id="task">${opts(TASK)}</select></span></p>
    <div class="contact-row">
      <a class="btn btn-l" id="sayBtn" data-wa href="${wa(`Hola Juan, tengo ${BIZ[0]} y quiero dejar de ${TASK[0]}.`)}" ${ext}>${ico('i-wa')}<span>Enviar por WhatsApp</span></a>
      <div class="who"><img src="/avatar-juan-v1-224.jpg" alt="" width="56" height="56" loading="lazy" decoding="async"><p>Te responde Juan, el fundador.<br><span>La primera conversación no tiene costo.</span></p></div>
    </div>
  </div>
</section>`;

const pageHead = (h1, lead, extra = '') => `<section class="head"><div class="wrap"><h1>${h1}</h1><div class="head-side"><p class="lead">${lead}</p>${extra}</div></div></section>`;
const steps = a => `<ol class="steps" style="--n:${a.length}" data-in>${a.map(([t, b], i) => `<li style="--i:${i}"><h3>${t}</h3><p>${b}</p></li>`).join('')}</ol>`;
const faqBlock = (title, qa) => `<section class="sec faq" id="faq"><div class="wrap split"><h2>${title}</h2><div>${qa.map(([q, a], i) => `<details name="faq"${i ? '' : ' open'}><summary><span>${q}</span>${ico('i-plus')}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
const faqLd = (url, qa) => ({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '').replace(/&nbsp;/g, ' ') } })) });

/* ============================ ilustraciones ============================ */
const sk = w => `<i class="sk" style="width:${w}%"></i>`;
const row = (a, b, ok = 1) => `<div class="mk-row"><span>${a}</span><b class="${ok ? 'ok' : 'wait'}">${b}</b></div>`;
const mkList = (title, rows) => `<div class="mk" aria-hidden="true"><p class="mk-t">${title}</p>${rows.map(r => row(...r)).join('')}</div>`;
const mkChat = (name, msgs) => `<div class="mk mk-chat" aria-hidden="true"><p class="mk-t">${name}</p>${msgs.map(([w, t]) => `<p class="msg ${w}">${t}</p>`).join('')}</div>`;
const CHAT_REST = [['in', 'Buenas, quiero 2 bandejas paisas a domicilio'], ['out', 'Claro. Son $56.000 más $5.000 de domicilio: $61.000 en total. ¿A la dirección de siempre?'], ['in', 'Sí, la misma. Ya te mando el comprobante'], ['out', 'Pago verificado. Tu pedido ya está en cocina.']];
const mkFund = `<div class="mk" aria-hidden="true"><p class="mk-t">Fondo inmobiliario</p><div class="mk-stats"><p>Capital${sk(80)}</p><p>Propiedades${sk(55)}</p><p>Socios<strong>5</strong></p></div><div class="bars">${[52, 60, 57, 71, 78, 92].map((h, i) => `<i style="height:${h}%;--i:${i}"></i>`).join('')}</div>${row('Operación registrada', 'Al día')}${row('Reporte para socios', 'Generado')}</div>`;
const mkTwo = `<div class="mk mk-two" aria-hidden="true">${['Subfondo A', 'Subfondo B'].map((n, k) => `<div><p class="mk-t">${ico('i-lock')}${n}</p>${[64, 48, 72, 56].map((w, i) => `<p class="mk-line">${sk(k ? 120 - w : w)}</p>`).join('')}</div>`).join('')}</div>`;
const mkMail = `<div class="mk" aria-hidden="true"><p class="mk-file">${ico('i-sheet')}<span>importaciones.xlsx<small>Recibido por correo</small></span></p><div class="mk-table"><b>Referencia</b><b>Marca</b><b>Cantidad</b>${[70, 50, 40, 58, 64, 30, 76, 44, 52, 62, 58, 36].map(sk).join('')}</div>${row('Análisis', 'Enviado')}</div>`;
const fig = (m, cls = '') => `<figure class="fig ${cls}" data-in>${m}<figcaption>Recreación ilustrativa</figcaption></figure>`;

/* ============================ casos ============================ */
const CASES = {
  case1: { sector: 'Restaurante', title: 'Pedidos por WhatsApp que se atienden solos', before: 'Cada pedido por WhatsApp lo tomaba una persona, uno por uno.', does: 'Toma el pedido, calcula el total, verifica el pago y manda la comanda a cocina.', made: 'WhatsApp Business, Claude, n8n y Supabase', mock: mkChat('Restaurante', CHAT_REST) },
  case2: { sector: 'Fondo de inversión inmobiliario', title: 'La posición de cada socio, al día y en un solo lugar', before: 'La información del fondo vivía en archivos de Excel que se desactualizaban.', does: 'Les muestra a los cinco socios su posición al día, en una sola plataforma.', made: 'React, Supabase y Claude', mock: mkFund },
  case3: { sector: 'Fondo de inversión', title: 'Nueve socios, cada fondo con sus datos aparte', before: 'Necesitaban una plataforma con los datos de su fondo totalmente aparte.', does: 'Reúne a nueve socios en un sistema que mantiene cada fondo separado.', made: 'React y Supabase, con importación desde Excel', mock: mkTwo },
  case4: { sector: 'Distribuidor de repuestos diésel', title: 'Análisis de importaciones que llega solo por correo', before: 'Revisar cada archivo y sacar las columnas necesarias se hacía a mano.', does: 'Recibe el archivo por correo y devuelve el análisis listo para trabajar.', made: 'n8n, Claude, correo y Excel', mock: mkMail }
};
const ORDER = ['case2', 'case4', 'case1', 'case3'];

/* ============================ inicio ============================ */
// Demostración: cliente → sistema → dueño. Lo usan el HTML (primer caso) y assets/site.js (los demás).
const DEMO = [
  { tab: 'Consultorio', biz: 0, task: 1, chat: ['Hola, ¿tienen cita para esta semana?', 'Hola. Tengo jueves 10:00 a. m. o viernes 3:30 p. m. ¿Cuál te sirve?', 'El jueves', 'Listo, quedaste para el jueves a las 10:00 a. m. El miércoles te escribo para confirmar.'], sys: ['Revisa la agenda', 'Aparta la hora', 'Programa el recordatorio'], you: ['Cita nueva el jueves', '10:00 a. m., paciente nuevo', 'Ver agenda'] },
  { tab: 'Concesionario', biz: 2, task: 3, chat: ['Buenas, ¿todavía tienen la moto del anuncio?', 'Sí, está disponible. ¿La buscas de contado o financiada?', 'Financiada', 'Perfecto. Un asesor te llama hoy para revisar las opciones de crédito.'], sys: ['Registra al interesado', 'Anota que busca crédito', 'Avisa al asesor de turno'], you: ['Interesado listo para llamar', 'Busca financiación, vio el anuncio', 'Asignar asesor'] },
  { tab: 'Inmobiliaria', biz: 3, task: 0, chat: ['Busco apartamento en arriendo, dos habitaciones', 'Claro. ¿En qué zona y con qué presupuesto mensual?', 'Cedritos, hasta 2.500.000', 'Hay tres que cumplen. Te los envío y agendamos la visita del que te guste.'], sys: ['Guarda lo que busca', 'Filtra los inmuebles', 'Propone la visita'], you: ['Tres inmuebles enviados', 'Cedritos, dos habitaciones', 'Ver cliente'] },
  { tab: 'Restaurante', biz: 1, task: 2, chat: ['Quiero 2 bandejas paisas a domicilio', 'Son $61.000 con el domicilio. ¿A la dirección de siempre?', 'Sí. Ya te mando el comprobante', 'Pago verificado. Tu pedido ya está en cocina.'], sys: ['Calcula el total', 'Verifica el pago', 'Envía la comanda'], you: ['Pedido pagado', '2 bandejas paisas, $61.000', 'Ver pedido'] },
  { tab: 'Distribuidora', biz: 4, task: 4, chat: ['Necesito 20 filtros, la referencia de siempre', 'Es la de tu último pedido y hay 34 disponibles. ¿Te cotizo?', 'Sí, por favor', 'La cotización va para tu correo. Al aprobarla, el pedido pasa a bodega.'], sys: ['Busca el último pedido', 'Revisa el inventario', 'Prepara la cotización'], you: ['Cotización por aprobar', '20 filtros, cliente frecuente', 'Aprobar'] }
];
const d0 = DEMO[0];
const demo = `<div class="demo" id="demo">
  <div class="demo-top"><p id="demoL">Míralo en un negocio como el tuyo</p><div class="tabs" role="group" aria-labelledby="demoL">${DEMO.map((d, i) => `<button type="button" aria-pressed="${!i}">${d.tab}</button>`).join('')}</div></div>
  <div class="demo-body">
    <div class="col on"><h2>Tu cliente escribe</h2><div class="d-chat">${d0.chat.map((t, i) => `<p class="msg ${i % 2 ? 'out' : 'in'} on">${t}</p>`).join('')}</div></div>
    <div class="col on"><h2>El sistema resuelve</h2><ol class="d-sys">${d0.sys.map(t => `<li class="on">${ico('i-check')}<span>${t}</span></li>`).join('')}</ol></div>
    <div class="col on"><h2>Tú decides</h2><div class="d-you on"><strong>${d0.you[0]}</strong><span>${d0.you[1]}</span><em>${d0.you[2]}</em></div></div>
  </div>
  <div class="demo-foot"><span>Ejemplo ilustrativo</span><button type="button" id="demoBtn" hidden>Repetir</button></div>
  <script type="application/json" id="demoData">${JSON.stringify(DEMO)}</script>
</div>`;

const CALC = [['Responder las mismas preguntas', 45], ['Confirmar citas o pedidos', 30], ['Hacer seguimiento a clientes', 30], ['Pasar datos y armar reportes', 40]];
const calc = `<section class="sec calc" id="problema"><div class="wrap calc-grid">
  <div><h2>¿Cuánto tiempo se te va en lo repetitivo?</h2><p class="lead">Mueve los controles según tu día.</p>
    <div class="sliders">${CALC.map(([t, v], i) => `<div class="sl"><label for="c${i}">${t}</label><output for="c${i}" id="co${i}">${v} min al día</output><input type="range" id="c${i}" min="0" max="120" step="5" value="${v}" style="--v:${v / 1.2}%"></div>`).join('')}</div></div>
  <div class="total"><p class="total-n"><span id="cH">58</span> horas al mes</p><p id="cD">Son unos 7 días de trabajo completos.</p>
    <div class="cal" id="cal" aria-hidden="true">${Array.from({ length: 24 }, (_, i) => `<i${i < 7 ? ' class="on"' : ''}></i>`).join('')}</div>
    <a class="btn btn-w" id="calcBtn" data-wa href="${wa('Hola Juan, hice la cuenta en la página: se me van unas 58 horas al mes en tareas repetitivas. Quiero ver qué se puede automatizar.')}" ${ext}>${ico('i-wa')}<span>Recuperar ese tiempo</span></a>
    <p class="fine">Con 24 días de trabajo al mes, de 8 horas. Es el tiempo que gastas hoy, no una promesa de ahorro.</p></div>
</div></section>`;

const WAYS = [
  ['/asesoria#diagnostico', 'Diagnóstico', 'Si no sabes por dónde empezar. Revisamos tu operación y te decimos qué vale la pena automatizar.'],
  ['/soluciones', 'Implementación', 'Si ya sabes qué necesitas. Lo construimos, lo probamos con tus datos y te lo entregamos funcionando.'],
  ['/asesoria#acompanamiento', 'Acompañamiento con IA', 'Si ya usas inteligencia artificial. Te ayudamos a sacarle más provecho en tu negocio.']
];
const DAY = [[480, 'Envía el resumen de la mañana'], [620, 'Agenda una cita para el jueves'], [795, 'Recuerda un pago pendiente'], [1000, 'Retoma a quien no contestó'], [1080, 'Cierras y te vas a descansar', 1], [1225, 'Responde a un cliente nuevo'], [1390, 'Aparta una cita para mañana']];
const hm = m => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')}`;
const day = `<section class="day night" id="dia"><div class="day-pin"><div class="wrap day-grid">
  <div><h2>Tú cierras a&nbsp;las&nbsp;6. El sistema sigue atendiendo.</h2><p class="clock" aria-hidden="true"><span id="clock">11:10</span><small id="ampm">p. m.</small></p></div>
  <ol>${DAY.map(([m, t, y]) => `<li class="on${y ? ' me' : ''}" data-m="${m}"><time>${hm(m)} ${m < 720 ? 'a. m.' : 'p. m.'}</time><span>${t}</span></li>`).join('')}</ol>
</div></div></section>`;

const inicio = {
  file: 'index.html', path: '/', msg: MSG.general,
  title: 'Automa | Automatización con IA para negocios en Colombia',
  desc: 'Te ayudamos a decidir qué automatizar y construimos sistemas con inteligencia artificial que atienden clientes, toman pedidos y arman reportes.',
  ogTitle: 'Automa — Automatización con IA para negocios',
  preHead: `  <script>(function(){var m={'#servicios':'/soluciones','#confianza':'/soluciones#confianza','#inversion':'/precios','#nosotros':'/nosotros','#proceso':'/soluciones#proceso','#faq':'/precios#faq'};function go(){var t=m[location.hash];if(t)location.replace(t);}go();addEventListener('hashchange',go);})();</script>\n`,
  main: `<section class="hero" id="top"><div class="wrap">
  <div class="hero-top"><h1><span>La IA hace lo repetitivo.</span> <span>Tú sigues al mando.</span></h1>
    <div class="hero-side"><p class="lead">Construimos sistemas que atienden clientes, toman pedidos y arman reportes por ti. Tú pones las reglas.</p>${waBtn(MSG.general, 'Escríbenos por WhatsApp', 'btn-l', ' data-bar')}</div></div>
  ${demo}
</div></section>
${calc}
<section class="sec" id="casos"><div class="wrap">
  <div class="sec-head"><h2>Proyectos que ya entregamos.</h2>${more('/casos', 'Ver todos los proyectos')}</div>
  <div class="cards">${['case2', 'case4'].map(k => { const c = CASES[k]; return `<a class="card" href="/casos#${k}">${fig(c.mock)}<div><p class="sector">${c.sector}</p><h3>${c.title}</h3><p>${c.does}</p></div></a>`; }).join('')}</div>
</div></section>
<section class="sec ways-sec" id="caminos"><div class="wrap split"><h2>Tú eliges por dónde empezar.</h2>
  <div class="ways">${WAYS.map(([h, t, b]) => `<a href="${h}"><h3>${t}</h3><p>${b}</p>${ico('i-arrow')}</a>`).join('')}</div></div></section>
${day}
${contact}`,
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

/* ============================ soluciones ============================ */
const STAGES = [
  ['Te encuentra', 'Tu anuncio aparece en Meta o Google frente a quien puede comprarte. Cuando alguien muestra interés, el sistema lo registra y te dice a quién atender primero.', 'Campañas y automatización', mkList('Interesados de la campaña', [['Llegó por Meta', 'Calificado'], ['Llegó por Google', 'Calificado'], ['Llegó por Meta', 'Por revisar', 0], ['Llegó por Google', 'Calificado']])],
  ['Te escribe', 'Pregunta por precios, horarios o disponibilidad y le responden enseguida, también de noche o en fin de semana. Si la conversación necesita criterio, pasa a ti o a tu equipo.', 'Atención y ventas por WhatsApp', mkChat('Tu negocio', [['in', '¿Hasta qué hora atienden hoy?'], ['out', 'Hasta las 6:00 p. m. ¿Quieres que te aparte un espacio?'], ['in', 'Sí, a las 4'], ['out', 'Listo, te esperamos a las 4:00 p. m.']])],
  ['Agenda o compra', 'La cita queda en tu agenda o el pedido llega a tu equipo. Antes de la fecha, el cliente recibe la confirmación y un recordatorio, sin que nadie tenga que llamar.', 'Agendamiento y recordatorios', mkList('Agenda de mañana', [['9:00 a. m.', 'Confirmada'], ['10:30 a. m.', 'Confirmada'], ['2:00 p. m.', 'Recordatorio enviado', 0], ['4:00 p. m.', 'Confirmada']])],
  ['Vuelve', 'Si alguien preguntó y no compró, o hace tiempo no vuelve, el sistema le escribe en el momento indicado. Cada conversación queda registrada.', 'Seguimiento automático de clientes', mkList('Seguimiento', [['Preguntó y no compró', 'Respondió'], ['Hace tiempo no vuelve', 'Mensaje enviado', 0], ['Pidió cotización', 'Respondió'], ['Canceló su cita', 'Mensaje enviado', 0]])],
  ['Y tú lo ves todo', 'Pedidos, clientes y números quedan en una plataforma hecha a tu medida. Cada mañana te llega un resumen con lo que importa para decidir.', 'Plataformas a la medida y reportes', mkFund]
];
const soluciones = {
  file: 'soluciones.html', path: '/soluciones', msg: MSG.soluciones,
  title: 'Soluciones de automatización con IA | Automa',
  desc: 'Atención y ventas por WhatsApp, plataformas de gestión, seguimiento de clientes, agendamiento, reportes y campañas. Así trabajamos, en cuatro pasos.',
  ogTitle: 'Automa — Soluciones de automatización con IA',
  main: `${pageHead('Sistemas que acompañan a tu cliente de principio a fin.', 'Cada negocio pierde tiempo en un lugar distinto. Este es el recorrido de tu cliente cuando el sistema hace la parte repetitiva.', more('/asesoria#diagnostico', 'Empieza por el diagnóstico'))}
<section class="stack" id="recorrido"><div class="wrap">${STAGES.map(([t, b, s, m], i) => `<article class="stage" id="etapa-${i + 1}" style="--i:${i}"><div><h2>${t}</h2><p>${b}</p><p class="svc">${s}</p></div>${fig(m)}</article>`).join('')}</div></section>
<section class="sec" id="proceso"><div class="wrap"><h2>Cuatro pasos y ninguna sorpresa.</h2>${steps([
    ['Conversación', 'Nos cuentas qué te consume el día. Sin formularios largos ni propuestas antes de entender el problema.'],
    ['Propuesta clara', 'Qué vamos a automatizar, cómo funciona, cuánto cuesta y cómo se divide por etapas.'],
    ['Construcción', 'Lo probamos con datos reales de tu negocio. Lo ves funcionando antes del pago final.'],
    ['Entrega y soporte', 'Queda entregado, funcionando y monitoreado. Si tu negocio cambia, lo ajustamos.']])}</div></section>
<section class="sec rules" id="confianza"><div class="wrap split"><h2>Reglas que no negociamos.</h2><dl>
  <div><dt>Hace solo lo que acordamos</dt><dd>Trabaja dentro de las reglas de tu negocio: precios, horarios, tono y límites.</dd></div>
  <div><dt>Te pasa la conversación</dt><dd>Si una pregunta sale de lo previsto o necesita criterio, la atiende una persona de tu equipo.</dd></div>
  <div><dt>Tus datos no se mezclan</dt><dd>Cada cliente opera en un entorno separado, conforme a la Ley 1581 de 2012.</dd></div></dl></div></section>
${contact}`
};

/* ============================ casos ============================ */
const casos = {
  file: 'casos.html', path: '/casos', msg: MSG.casos,
  title: 'Casos: proyectos entregados | Automa',
  desc: 'Un restaurante, dos fondos de inversión y un distribuidor de repuestos diésel. Algunos de los sistemas con inteligencia artificial que hemos entregado.',
  ogTitle: 'Automa — Proyectos entregados',
  main: `${pageHead('Algunos de los proyectos que hemos entregado.', 'Cada uno resuelve un problema puntual de una operación real. Los clientes aparecen sin nombre.', waBtn(MSG.casos, 'Quiero algo así', '', ' data-bar'))}
<section class="cases"><div class="wrap">${ORDER.map(k => { const c = CASES[k]; return `<article class="case" id="${k}">${fig(c.mock)}<div><p class="sector">${c.sector}</p><h2>${c.title}</h2><dl><div><dt>Antes</dt><dd>${c.before}</dd></div><div><dt>Qué hace el sistema</dt><dd>${c.does}</dd></div><div><dt>Hecho con</dt><dd>${c.made}.</dd></div></dl></div></article>`; }).join('')}</div></section>
${contact}`
};

/* ============================ asesoría ============================ */
const DOC = [['Confirmación de citas', 'Automatizar primero', 'a', 30, 88], ['Respuestas frecuentes', 'Automatizar primero', 'a', 40, 76], ['Seguimiento a clientes', 'Automatizar después', 'b', 68, 60], ['Negociar con proveedores', 'No vale la pena', 'c', 56, 22]];
const doc = `<div class="mk mk-doc" aria-hidden="true"><p class="mk-t">Diagnóstico de procesos</p>${DOC.map(([p, t, c, e, im]) => `<div class="doc-r"><span>${p}</span><b class="${c}">${t}</b><p>Esfuerzo<i style="--w:${e}%"></i></p><p>Impacto<i class="g" style="--w:${im}%"></i></p></div>`).join('')}</div>`;
const FORMATS = [
  ['diagnostico', 'Diagnóstico', 'Si no sabes qué automatizar.', 'Dueños de negocio que sienten que pierden tiempo, pero no saben por dónde empezar o les preocupa cambiar su forma de trabajar.', 'Qué recibes', ['Una conversación para entender tu operación', 'Un mapa de los procesos que más tiempo consumen', 'Qué automatizar primero y qué no vale la pena', 'Opciones con distintas herramientas y niveles de inversión', 'Un documento claro, sin tecnicismos'], 'Quiero un diagnóstico', MSG.diagnostico],
  ['acompanamiento', 'Acompañamiento con IA', 'Si ya usas IA y quieres ir más lejos.', 'Personas y equipos que ya usan herramientas de inteligencia artificial y quieren sacarles más provecho en su negocio.', 'Qué incluye', ['Sesiones de trabajo sobre tus casos reales', 'Cómo organizar tus flujos de trabajo con IA', 'Buenas prácticas para manejar información sensible', 'Recomendaciones de herramientas según lo que haces'], 'Quiero acompañamiento', MSG.acompanamiento]
];
const asesoria = {
  file: 'asesoria.html', path: '/asesoria', msg: MSG.asesoria,
  title: 'Asesoría en automatización e IA | Automa',
  desc: 'Diagnóstico de tu operación y acompañamiento para usar mejor la inteligencia artificial en tu negocio. Te decimos qué automatizar, cómo y con qué herramientas.',
  ogTitle: 'Automa — Asesoría en automatización e IA',
  faq: [
    ['¿Tengo que tener algo construido?', 'No. La asesoría empieza desde cero, con tu operación tal como está hoy.'],
    ['¿Después tengo que implementar con ustedes?', 'No. Te damos las opciones, incluidas las que puedes hacer por tu cuenta. Si quieres que lo construyamos nosotros, lo cotizamos aparte.'],
    ['¿Esto sirve si ya uso ChatGPT o Claude?', 'Sí. Para eso está el acompañamiento: usar mejor lo que ya tienes, con tus casos reales.']]
};
asesoria.main = `${pageHead('Antes de invertir, sabes qué vale la pena.', 'Revisamos tu operación y te decimos qué automatizar, cómo y con qué herramientas, incluso lo que puedes hacer por tu cuenta.', waBtn(MSG.asesoria, 'Escríbenos por WhatsApp', '', ' data-bar'))}
<section class="doc-sec"><div class="wrap">${fig(doc, 'fig-wide')}</div></section>
<section class="sec" id="formatos"><div class="wrap"><h2>Dos formas de empezar.</h2><div class="formats">${FORMATS.map(([id, n, q, who, l, it, cta, m]) => `<article id="${id}"><h3>${n}</h3><p class="lead">${q}</p><p>${who}</p><h4>${l}</h4>${list(it)}<p class="cost">Se cotiza según el tamaño de tu operación.</p>${waBtn(m, cta, 'btn-o')}</article>`).join('')}</div></div></section>
<section class="sec tint" id="proceso"><div class="wrap"><h2>Tres pasos, sin compromiso de implementar.</h2>${steps([
  ['Conversación inicial sin costo', 'Nos cuentas cómo opera tu negocio y dónde se te va el tiempo.'],
  ['Propuesta de alcance', 'Te decimos qué incluye, cuántas sesiones toma y cuánto cuesta antes de empezar.'],
  ['Sesiones y entrega', 'Trabajamos sobre tu operación real. Al final sabes qué hacer, cómo y con qué.']])}</div></section>
${faqBlock('Lo que suelen preguntarnos.', asesoria.faq)}
${contact}`;

/* ============================ precios ============================ */
const precios = {
  file: 'precios.html', path: '/precios', msg: MSG.precios,
  title: 'Precios de automatización con IA | Automa',
  desc: 'Implementación desde $1.200.000 COP y mantenimiento desde $400.000 COP al mes, sin permanencia. La asesoría se cotiza según el tamaño de tu operación.',
  ogTitle: 'Automa — Precios de automatización con IA',
  faq: [
    ['¿Esto sirve para un negocio pequeño como el mío?', 'Sí. Los proyectos que hemos entregado son de negocios pequeños y medianos, como un restaurante, dos fondos de inversión y un distribuidor de repuestos. Cuanto más manual sea tu operación, más sentido tiene.'],
    ['¿Cuánto tarda tener el sistema funcionando?', 'Depende del alcance. Un sistema sencillo puede estar listo en pocos días; un asistente de WhatsApp o una plataforma de gestión toma más. En la propuesta queda el plan por etapas y lo que necesitamos de tu parte en cada una.'],
    ['¿Necesito saber de tecnología para usarlo?', 'No. El sistema se entrega funcionando y con capacitación. Lo que necesitas cambiar seguido, como precios, horarios o mensajes, queda en herramientas que ya conoces.'],
    ['¿Qué pasa si la inteligencia artificial responde algo mal?', 'El sistema opera dentro de reglas que definimos contigo. Cuando algo sale de lo previsto, le pasa la conversación a una persona. Antes de entregarlo lo probamos con casos reales de tu negocio, y durante el mantenimiento lo seguimos ajustando.'],
    ['¿De quién es el sistema?', 'Si contratas solo la implementación, los desarrollos hechos para tu proyecto pasan a ser tuyos al completar el pago. Si contratas implementación con mantenimiento, recibes una licencia de uso mientras el contrato esté vigente. Todo está detallado en nuestros <a href="/terminos">Términos y Condiciones</a>.'],
    ['¿Qué pasa con los datos de mis clientes?', 'Cada cliente opera en un entorno separado y los datos no se mezclan. Actuamos como encargados del tratamiento y seguimos las instrucciones de tu negocio, conforme a la Ley 1581 de 2012. Consulta nuestra <a href="/privacidad">Política de Privacidad</a>.'],
    ['¿Trabajan con negocios fuera de Bogotá?', 'Sí. Todo el sistema funciona por WhatsApp y en la nube, así que no necesitamos estar en tu ciudad para construirlo ni para darle soporte. Hoy nuestros proyectos entregados son en Bogotá, y las reuniones y la implementación las hacemos a distancia para cualquier negocio en Colombia.'],
    ['¿Y si al final no funciona como esperaba?', 'Ves el sistema funcionando antes del pago final. Si en la entrega no cumple lo que quedó escrito en la propuesta, lo ajustamos hasta que lo cumpla.']]
};
precios.main = `${pageHead('Sabes cuánto cuesta antes de empezar.', 'La implementación y el mantenimiento tienen un precio de partida. El valor final depende de tu proceso y queda escrito en la propuesta.')}
<section class="prices" id="inversion"><div class="wrap"><div class="price-grid">
  <article class="p-main"><h2>Implementación</h2><p class="price"><small>desde</small> $1.200.000</p><p>COP, pago único</p>${list(['Análisis del proceso a automatizar', 'Diseño y construcción del sistema', 'Pruebas con datos reales de tu negocio', 'Entrega, documentación y capacitación', 'Plan por etapas, definido en la propuesta'])}</article>
  <article><h2>Mantenimiento <span class="pill">Recomendado</span></h2><p class="price"><small>desde</small> $400.000</p><p>COP al mes, sin permanencia</p>${list(['Monitoreo del sistema en producción', 'Corrección de fallas del sistema', 'Ajustes menores cuando cambie tu operación', 'Infraestructura incluida', 'Cancelas con 30 días de aviso'])}</article>
  <article class="p-row" id="plan-asesoria"><h2>Asesoría</h2><p>Diagnóstico o acompañamiento con IA. Se cotiza según el tamaño de tu operación.</p>${more('/asesoria', 'Conoce la asesoría')}</article>
</div>
<div class="price-foot"><p>El valor final depende de la complejidad del proceso, del uso de inteligencia artificial y de cuántas herramientas hay que conectar. La pauta se cotiza aparte; el presupuesto publicitario lo pagas directamente a Meta o Google.</p>${waBtn(MSG.precios, 'Preguntar por mi caso')}</div></div></section>
${faqBlock('Lo que siempre nos preguntan.', precios.faq)}
${contact}`;

/* ============================ nosotros ============================ */
const nosotros = {
  file: 'nosotros.html', path: '/nosotros', msg: MSG.general,
  title: 'Nosotros: Juan Campo, fundador | Automa',
  desc: 'Ingeniero Industrial de la Javeriana con Máster en Dirección de Marketing y Gestión Comercial de ESIC. Pasó por Omnicom Media Group y Mars Inc. antes de fundar Automa en Bogotá.',
  ogTitle: 'Automa — Quién está detrás',
  main: `<section class="about" id="perfil"><div class="wrap about-grid"><div><h1>Detrás de cada sistema hay una persona.</h1>
  <div class="bio"><p class="lead">Soy Juan Campo, fundador de Automa.</p>
  <p>Soy Ingeniero Industrial de la Javeriana, con un Máster en Dirección de Marketing y Gestión Comercial de ESIC Business School, en Barcelona.</p>
  <p>Gestioné pauta digital para Frito Lay, Gatorade y Kaiser Permanente en Omnicom Media Group. Después lideré las operaciones de ecommerce en Amazon para mercados europeos en Mars Inc.</p>
  <p>Al volver a Colombia vi el mismo patrón en todos lados: gente muy capaz perdiendo sus mejores horas en tareas que no la necesitaban. Automa nació ahí.</p>
  ${more('https://www.linkedin.com/in/juancampoher/" target="_blank" rel="noopener noreferrer', 'Mi perfil en LinkedIn')}</div></div>
  <figure class="photo"><img src="${PHOTO}" alt="Juan Campo, fundador de Automa" width="400" height="500" fetchpriority="high" decoding="async"></figure></div></section>
<section class="sec tint"><div class="wrap"><h2>Tres oficios en una sola persona.</h2><div class="three">
  <div><h3>Ingeniería de procesos</h3><p>Para entender cómo opera tu negocio antes de tocar nada.</p></div>
  <div><h3>Atracción de clientes</h3><p>Para que lleguen más personas con interés real en comprarte.</p></div>
  <div><h3>Automatización con IA</h3><p>Para que la operación no dependa de hacerlo todo a mano.</p></div></div></div></section>
<section class="sec quote"><div class="wrap"><blockquote>No construimos tecnología por construirla. Construimos sistemas que liberan tiempo real para personas reales.</blockquote></div></section>
${contact}`
};

const notFound = {
  file: '404.html', path: '/404', msg: MSG.general, noindex: true,
  title: 'Página no encontrada | Automa', desc: 'Esta página no existe. Vuelve al inicio de Automa o escríbenos por WhatsApp.', ogTitle: 'Automa — Página no encontrada',
  main: `${pageHead('Esta página no existe.', 'Es posible que el enlace haya cambiado o que la dirección tenga un error.', more('/', 'Volver al inicio'))}\n${contact}`
};

module.exports = { PAGES: [inicio, asesoria, soluciones, casos, precios, nosotros, notFound], ORG, MSG, EMAIL, PIXEL_ID, header, footer, tail, faqLd };
