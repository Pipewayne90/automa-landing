// Textos y estructura del sitio (v7). Una sola fuente de verdad para contacto, mensajes, proyectos y precios.
// Regla de la v7: si un dueño de negocio no lo necesita para decidir si escribe, no va.
const EMAIL = 'flowautomainfo@gmail.com';
const PHONE = '573178878200', PHONE_TXT = '+57 317 887 8200';
// Píxel de Meta. Vacío = no se carga nada y no hay aviso de cookies.
// Con un ID, el sitio muestra el aviso y solo carga el píxel si la persona acepta.
const PIXEL_ID = '';
const PHOTO = '/foto-juan-v1.jpg';

const MSG = {
  general: 'Hola Juan, vi la página de Automa y quiero automatizar un proceso de mi negocio.',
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
const NAV = [['/casos', 'Proyectos'], ['/precios', 'Precios'], ['/nosotros', 'Nosotros']];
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
  <div class="wrap foot-legal"><p>© 2026 Automa, Bogotá. C&amp;L RDM SAS · NIT 901713525</p><p><a href="/privacidad">Política de Privacidad</a><a href="/terminos">Términos y Condiciones</a></p></div>
</footer>
`;
const tail = () => '';

const pageHead = (h1, lead) => `<section class="head"><div class="wrap"><h1>${h1}</h1><p class="lead">${lead}</p></div></section>`;
const closing = (msg, h2, text) => `<section class="sec" id="contacto"><div class="wrap"><div class="close">
  <img src="/avatar-juan-v1-336.jpg" alt="Juan Campo, fundador de Automa" width="336" height="336" loading="lazy" decoding="async">
  <div><h2>${h2}</h2><p class="lead">${text}</p>${waBtn(msg, 'Escríbele a Juan')}</div>
</div></div></section>`;
const JUAN = 'Soy Juan Campo, ingeniero industrial y fundador de Automa. Cuéntame qué te quita tiempo y te digo si se puede automatizar, cómo y cuánto costaría.';
const faqLd = (url, qa) => ({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: qa.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a.replace(/<[^>]+>/g, '') } })) });

/* ============================ ilustraciones ============================ */
const sk = w => `<i class="sk" style="width:${w}%"></i>`;
const row = (a, b) => `<p class="v-row"><span>${a}</span><b>${b}</b></p>`;
const v = inner => `<div class="v" aria-hidden="true"><div class="v-card">${inner}</div></div>`;
const V = {
  chat: v('<p class="msg in">¿Todavía hay domicilios?</p><p class="msg out">Sí, hasta las 10:00 p. m. ¿Qué te enviamos?</p>'),
  agenda: v(row('9:00 a. m.', 'Confirmada') + row('10:30 a. m.', 'Confirmada') + row('2:00 p. m.', 'Recordatorio')),
  panel: v(`<div class="bars">${[46, 58, 52, 70, 78, 92].map(h => `<i style="height:${h}%"></i>`).join('')}</div>${row('Reporte del día', 'Enviado')}`),
  fondo: v(`<div class="bars">${[52, 60, 57, 71, 78, 92].map(h => `<i style="height:${h}%"></i>`).join('')}</div>${row('Socios', '5')}`),
  dos: v(`<div class="v-two">${['Subfondo A', 'Subfondo B'].map((n, k) => `<div><b>${n}</b>${[78, 56, 84].map(w => sk(k ? 130 - w : w)).join('')}</div>`).join('')}</div>`),
  excel: v(`<p class="v-file">${ico('i-sheet')}importaciones.xlsx</p>${row('Análisis', 'Enviado')}`),
  pedido: v('<p class="msg in">Ya te mandé el comprobante</p><p class="msg out">Pago verificado. Tu pedido ya está en cocina.</p>')
};

/* ============================ proyectos ============================ */
const CASES = [
  ['case2', 'Fondo de inversión inmobiliario', 'Cada socio ve su posición al día', 'La información vivía en archivos de Excel que se desactualizaban. Hicimos una plataforma donde los cinco socios consultan lo mismo.', V.fondo],
  ['case4', 'Distribuidor de repuestos diésel', 'El análisis de importaciones llega por correo', 'Revisar cada archivo y sacar las columnas necesarias se hacía a mano. Ahora se envía el archivo y vuelve el análisis listo.', V.excel],
  ['case1', 'Restaurante', 'Pedidos por WhatsApp, de principio a fin', 'Una persona tomaba cada pedido, uno por uno. Construimos un asistente que lo toma, calcula el total, verifica el pago y envía la comanda.', V.pedido],
  ['case3', 'Fondo de inversión', 'Nueve socios y cada fondo por separado', 'Necesitaban su propia plataforma con los datos totalmente aparte. Importa desde Excel y mantiene cada fondo aislado.', V.dos]
];

/* ============================ inicio ============================ */
// Un día en un consultorio: cuatro momentos, dos mensajes cada uno. 'in' = cliente, 'out' = sistema, 'me' = el dueño.
const DAY = [
  ['8:00 a. m.', 'Te manda el resumen del día', [['out', 'Buenos días. Hoy tienes 8 citas confirmadas y 1 por confirmar.'], ['me', 'Gracias. Avísame si esa confirma.']]],
  ['11:20 a. m.', 'Agenda una cita', [['in', 'Hola, ¿tienen cita para el jueves?'], ['out', 'Sí, a las 10:00 a. m. ¿Te la aparto?']]],
  ['4:00 p. m.', 'Confirma las citas de mañana', [['out', 'Hola, ¿confirmas tu cita de mañana a las 9:00 a. m.?'], ['in', 'Sí, allá estaré.']]],
  ['8:25 p. m.', 'Responde cuando ya cerraste', [['in', 'Buenas noches, ¿atienden los sábados?'], ['out', 'Sí, de 8:00 a. m. a 1:00 p. m. ¿Quieres una cita?']]]
];
const scene = `<div class="scene" id="scene" data-i="0">
  <div class="scene-top"><p class="scene-t">${DAY[0][0]}</p><p class="scene-l">${DAY[0][1]}</p></div>
  <div class="scene-chat">${DAY[0][2].map(([w, t]) => `<p class="msg ${w}">${t}</p>`).join('')}</div>
  <div class="line" role="group" aria-label="Momentos del día"><i aria-hidden="true"></i>${DAY.map(([t], i) => `<button type="button" aria-pressed="${!i}"><span>${t}</span></button>`).join('')}</div>
  <div class="scene-foot"><span>Ejemplo de un día en un consultorio</span><button type="button" id="sceneBtn" hidden>Pausar</button></div>
  <script type="application/json" id="sceneData">${JSON.stringify(DAY)}</script>
</div>`;

const DO = [
  ['Responder por WhatsApp', 'Contesta precios, horarios y pedidos a cualquier hora. Si algo necesita tu criterio, te pasa la conversación.', V.chat],
  ['Agendar y hacer seguimiento', 'Aparta citas, envía recordatorios y le escribe a quien preguntó y no volvió.', V.agenda],
  ['Ordenar tu operación', 'Pedidos, clientes y números en una plataforma hecha a tu medida, con reportes automáticos.', V.panel]
];

const inicio = {
  file: 'index.html', path: '/', msg: MSG.general,
  title: 'Automa | Automatización con IA para negocios en Colombia',
  desc: 'Asistentes de WhatsApp, agendas y plataformas a la medida para negocios en Colombia. La inteligencia artificial hace lo repetitivo y tú sigues al mando.',
  ogTitle: 'Automa — Automatización con IA para negocios',
  // Anclas de versiones anteriores que ya se compartieron.
  preHead: `  <script>(function(){var m={'#servicios':'/#que-hacemos','#confianza':'/precios#faq','#inversion':'/precios','#nosotros':'/nosotros','#proceso':'/precios','#faq':'/precios#faq'};function go(){var t=m[location.hash];if(t)location.replace(t);}go();addEventListener('hashchange',go);})();</script>\n`,
  main: `<section class="hero" id="top"><div class="wrap hero-grid">
  <div><h1><span>La IA hace lo repetitivo.</span> <span>Tú sigues al mando.</span></h1>
    <p class="lead">Creamos asistentes de WhatsApp, agendas y plataformas a la medida para negocios en Colombia.</p>
    ${waBtn(MSG.general, 'Escríbenos por WhatsApp')}
    <p class="note">Te responde Juan, el fundador. La primera conversación no tiene costo.</p></div>
  ${scene}
</div></section>
<section class="sec" id="que-hacemos"><div class="wrap">
  <h2>Lo que dejas de hacer a mano</h2>
  <div class="three">${DO.map(([t, b, m]) => `<article>${m}<h3>${t}</h3><p>${b}</p></article>`).join('')}</div>
  <p class="from">Implementación desde $1.200.000 COP. ${more('/precios', 'Ver precios')}</p>
</div></section>
<section class="sec tint" id="casos"><div class="wrap split">
  <div><h2>Proyectos que ya entregamos</h2>${more('/casos', 'Ver los proyectos')}</div>
  <ul class="rows">${CASES.map(([id, s, t]) => `<li><a href="/casos#${id}"><span>${s}</span><strong>${t}</strong>${ico('i-arrow')}</a></li>`).join('')}</ul>
</div></section>
${closing(MSG.general, 'Hablas con quien lo construye', JUAN)}`,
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

const casos = {
  file: 'casos.html', path: '/casos', msg: MSG.casos,
  title: 'Proyectos entregados | Automa',
  desc: 'Un restaurante, dos fondos de inversión y un distribuidor de repuestos diésel. Algunos de los sistemas que hemos entregado.',
  ogTitle: 'Automa — Proyectos entregados',
  main: `${pageHead('Algunos de los proyectos que hemos entregado', 'Los clientes aparecen sin nombre y las imágenes son recreaciones.')}
<section class="cases"><div class="wrap">${CASES.map(([id, s, t, b, m]) => `<article id="${id}">${m}<div><p class="kind">${s}</p><h2>${t}</h2><p>${b}</p></div></article>`).join('')}</div></section>
${closing(MSG.casos, '¿Quieres algo así para tu negocio?', JUAN)}`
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
<section class="prices" id="inversion"><div class="wrap"><div class="plans">
  <article><h2>Implementación</h2><p class="price"><small>desde</small>$1.200.000</p><p>COP, pago único</p>${list(['Análisis, diseño y construcción', 'Pruebas con datos reales de tu negocio', 'Entrega con documentación y capacitación'])}</article>
  <article><h2>Mantenimiento</h2><p class="price"><small>desde</small>$400.000</p><p>COP al mes, sin permanencia</p>${list(['Monitoreo y corrección de fallas', 'Ajustes menores e infraestructura incluida', 'Cancelas con 30 días de aviso'])}</article>
  <article id="asesoria"><h2>Asesoría</h2><p class="price price-t">Se cotiza según tu operación</p><p>Si aún no sabes qué automatizar</p>${list(['Diagnóstico: qué vale la pena automatizar y qué no', 'Acompañamiento, si ya usas IA y quieres aprovecharla mejor', 'Sin compromiso de implementar'])}</article>
</div>
<div class="after">${waBtn(MSG.precios, 'Preguntar por mi caso')}<p>La pauta se cotiza aparte y el presupuesto publicitario lo pagas directamente a Meta o Google.</p></div></div></section>
<section class="sec tint" id="faq"><div class="wrap split"><h2>Preguntas frecuentes</h2><div class="faq">${precios.faq.map(([q, a]) => `<details name="faq"><summary><span>${q}</span>${ico('i-plus')}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;

const nosotros = {
  file: 'nosotros.html', path: '/nosotros', msg: MSG.general,
  title: 'Nosotros: Juan Campo, fundador | Automa',
  desc: 'Ingeniero Industrial de la Javeriana con Máster en Dirección de Marketing y Gestión Comercial de ESIC. Pasó por Omnicom Media Group y Mars Inc. antes de fundar Automa en Bogotá.',
  ogTitle: 'Automa — Quién está detrás',
  main: `<section class="about" id="perfil"><div class="wrap about-grid">
  <figure><img src="${PHOTO}" alt="Juan Campo, fundador de Automa" width="400" height="500" fetchpriority="high" decoding="async"></figure>
  <div><h1>Detrás de cada sistema hay una persona</h1>
  <p class="lead">Soy Juan Campo, fundador de Automa.</p>
  <p>Soy Ingeniero Industrial de la Javeriana, con un Máster en Dirección de Marketing y Gestión Comercial de ESIC, en Barcelona. Trabajé en pauta digital en Omnicom Media Group y lideré operaciones de ecommerce en Amazon para mercados europeos en Mars Inc.</p>
  <p>Al volver a Colombia vi el mismo patrón en todos lados: gente muy capaz perdiendo sus mejores horas en tareas que no la necesitaban. Automa nació ahí.</p>
  <p>Por eso junto tres cosas: entender cómo opera tu negocio, traerte clientes y automatizar lo que se repite.</p>
  <div class="after">${waBtn(MSG.general, 'Escríbeme por WhatsApp')}${more('https://www.linkedin.com/in/juancampoher/', 'Mi LinkedIn', ' ' + ext)}</div></div>
</div></section>`
};

const notFound = {
  file: '404.html', path: '/404', msg: MSG.general, noindex: true,
  title: 'Página no encontrada | Automa', desc: 'Esta página no existe. Vuelve al inicio de Automa o escríbenos por WhatsApp.', ogTitle: 'Automa — Página no encontrada',
  main: `<section class="head"><div class="wrap"><h1>Esta página no existe</h1><p class="lead">Es posible que el enlace haya cambiado.</p>${more('/', 'Volver al inicio')}</div></section>`
};

module.exports = { PAGES: [inicio, casos, precios, nosotros, notFound], ORG, MSG, EMAIL, PIXEL_ID, header, footer, tail, faqLd };
