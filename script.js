const systemData = {
  stratovarius: {
    code: 'SA-01', name: 'STRATO<br>VARIUS', plainName: 'STRATOVARIUS', type: 'ARCHIVO CENTRAL', color: 'blue',
    summary: 'Origen del recorrido. Un archivo para investigar la historia, las formaciones, los discos y el material documentado de la banda.',
    destinations: [
      ['historia', 'HISTORIA', 'ORIGEN Y CRONOLOGÍA', 'Una cronología documentada de la banda: etapas, cambios, hitos y contexto. Cada dato histórico deberá poder rastrearse hasta una fuente.'],
      ['integrantes', 'INTEGRANTES', 'FORMACIONES Y MÚSICOS', 'Un registro de integrantes, colaboraciones y distintas formaciones. Los períodos y créditos se distinguirán con precisión.'],
      ['discografia', 'DISCOGRAFÍA', 'ÁLBUMES Y LANZAMIENTOS', 'Álbumes de estudio, directos, EP y otros lanzamientos. Un archivo para recorrer la discografía sin convertir opiniones en datos.'],
      ['multimedia', 'MEDIA', 'VIDEOS Y REGISTROS', 'Videoclips, actuaciones y material audiovisual, priorizando enlaces a las publicaciones oficiales.']
    ]
  },
  tempus: {
    code: 'SA-02', name: 'TEMPUS', plainName: 'TEMPUS', type: 'TIEMPO / MEMORIA', color: 'gold',
    summary: 'Un sistema temático para explorar canciones y lecturas relacionadas con el tiempo, la memoria, el destino y las decisiones.',
    destinations: [
      ['tiempo', 'EL TIEMPO', 'CAMBIO Y TRANSITORIEDAD', 'Canciones y reflexiones sobre el paso del tiempo, los ciclos, lo irreversible y la conciencia de que la vida transcurre.'],
      ['memoria', 'MEMORIA', 'RECUERDO Y AUSENCIA', 'Un archivo de obras y testimonios donde la memoria, la pérdida y lo que permanece ocupan un lugar central.'],
      ['destino', 'DESTINO', 'DECISIONES Y CONSECUENCIAS', 'Lecturas sobre elección, azar, responsabilidad y los caminos que se abren o se cierran.'],
      ['instante', 'EL INSTANTE', 'VIDA Y PRESENTE', 'Momentos decisivos, cambios de perspectiva y experiencias que alteran la forma de mirar una vida.']
    ]
  },
  identidad: {
    code: 'SA-03', name: 'IDENTIDAD', plainName: 'IDENTIDAD', type: 'BÚSQUEDA / LIBERTAD', color: 'violet',
    summary: 'Un territorio de exploración sobre quiénes somos, qué esperamos de nosotros y cómo construimos un camino propio.',
    destinations: [
      ['busqueda', 'BÚSQUEDA', 'CONOCERSE A UNO MISMO', 'Canciones e interpretaciones vinculadas con el autoconocimiento, las contradicciones personales y la transformación.'],
      ['libertad', 'LIBERTAD', 'ELEGIR EL PROPIO CAMINO', 'Lecturas sobre autonomía, límites, expectativas ajenas y decisiones que definen una identidad.'],
      ['suenos', 'SUEÑOS', 'ASPIRACIONES Y FUTURO', 'Un espacio para explorar la tensión entre lo que imaginamos, lo que deseamos y lo que hacemos para alcanzarlo.'],
      ['resistencia', 'RESISTENCIA', 'SEGUIR ADELANTE', 'Experiencias de perseverancia, reconstrucción y resistencia personal compartidas por los oyentes.']
    ]
  },
  gaia: {
    code: 'SA-04', name: 'GAIA', plainName: 'GAIA', type: 'PLANETA / SUPERVIVENCIA', color: 'green',
    summary: 'Un sistema dedicado a la relación entre humanidad y planeta: naturaleza, crisis ambiental, responsabilidad y supervivencia.',
    destinations: [
      ['tierra', 'TIERRA', 'EL PLANETA QUE HABITAMOS', 'Canciones, letras y documentos relacionados con la Tierra, sus ecosistemas y el lugar de la humanidad en ellos.'],
      ['humanidad', 'HUMANIDAD', 'RESPONSABILIDAD COLECTIVA', 'Lecturas sobre nuestras acciones, sus consecuencias y la responsabilidad que compartimos.'],
      ['supervivencia', 'SUPERVIVENCIA', 'CRISIS Y RESILIENCIA', 'Material sobre amenazas, adaptación, capacidad de respuesta y futuros posibles.'],
      ['futuro', 'FUTURO', 'QUÉ MUNDO DEJAMOS', 'Preguntas sobre el porvenir, la tecnología, el ambiente y las decisiones que condicionan a las próximas generaciones.']
    ]
  },
  argentina: {
    code: 'SA-05', name: 'ARGENTINA', plainName: 'ARGENTINA', type: 'RECITALES / COMUNIDAD', color: 'cyan',
    summary: 'El punto de encuentro local: visitas de la banda, recitales, recuerdos, información útil y actividad de fans en todo el país.',
    destinations: [
      ['visitas', 'VISITAS', 'STRATOVARIUS EN ARGENTINA', 'Registro de visitas y presentaciones en el país, con fechas y datos contrastados.'],
      ['recitales', 'RECITALES', 'AGENDA Y CRÓNICAS', 'Próximos conciertos, reseñas de asistentes y memoria de shows anteriores. Las fechas futuras se publicarán solo cuando estén confirmadas.'],
      ['provincias', 'PROVINCIAS', 'FANS EN TODO EL PAÍS', 'Un mapa de la comunidad por provincias y ciudades, construido con participación voluntaria de los fans.'],
      ['encuentros', 'ENCUENTROS', 'JUNTADAS Y VIAJES', 'Encuentros autogestionados, viajes a recitales e iniciativas propuestas por la comunidad.']
    ]
  },
  radar: {
    code: 'SA-06', name: 'RADAR', plainName: 'RADAR', type: 'SEÑALES / ACTUALIDAD', color: 'red',
    summary: 'Un centro de señales entrantes para novedades, anuncios, lanzamientos y noticias de interés para la comunidad.',
    destinations: [
      ['noticias', 'NOTICIAS', 'NOVEDADES VERIFICADAS', 'Anuncios y noticias de la banda o de su entorno, acompañados por enlaces a las fuentes originales.'],
      ['lanzamientos', 'LANZAMIENTOS', 'MÚSICA NUEVA Y EDICIONES', 'Nuevos temas, álbumes, reediciones y publicaciones oficiales.'],
      ['giras', 'GIRAS', 'FECHAS Y ANUNCIOS', 'Fechas de giras y presentaciones. Los rumores se identificarán como rumores y no como confirmaciones.'],
      ['comunidad', 'COMUNIDAD', 'ACTIVIDAD DEL CLUB', 'Convocatorias, aportes, debates y proyectos impulsados por fans argentinos.']
    ]
  }
};

const systemEntries = [...document.querySelectorAll('[data-system]')];
const detailPanel = document.querySelector('#detail-panel');
const destinationList = document.querySelector('#destination-list');
const toast = document.querySelector('#toast');
let currentSystem = 'stratovarius';
let toastTimer;

const colorClass = {
  blue: 'signal-blue', gold: 'signal-gold', violet: 'signal-violet',
  green: 'signal-green', cyan: 'signal-cyan', red: 'signal-red'
};

function triggerTravel(id) {
  const frame = document.querySelector('#map-frame');
  const activeNode = document.querySelector(`.system-node[data-system="${id}"]`);
  frame.classList.remove('is-traveling');
  document.querySelectorAll('.system-node.is-traveling').forEach(node => node.classList.remove('is-traveling'));
  void frame.offsetWidth;
  frame.classList.add('is-traveling');
  if (activeNode) activeNode.classList.add('is-traveling');
  window.setTimeout(() => {
    frame.classList.remove('is-traveling');
    if (activeNode) activeNode.classList.remove('is-traveling');
  }, 1050);
}

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 1900);
}

function updateMapLabels(system) {
  document.querySelector('#map-mode').textContent = `SISTEMA EN FOCO / ${system.code}`;
  document.querySelector('#selection-status').textContent = `DESTINO ACTUAL: ${system.plainName}`;
}

function selectSystem(id, options = {}) {
  const system = systemData[id];
  if (!system) return;
  currentSystem = id;
  if (options.animate !== false) triggerTravel(id);
  detailPanel.classList.remove('is-in-destination');
  document.querySelector('#detail-kicker').textContent = 'SISTEMA EN FOCO';
  document.querySelector('#detail-index').textContent = system.code;
  const signal = document.querySelector('#detail-signal');
  signal.className = `detail-signal ${colorClass[system.color]}`;
  document.querySelector('#detail-type').textContent = system.type;
  document.querySelector('#detail-title').innerHTML = system.name;
  document.querySelector('#detail-summary').textContent = system.summary;
  document.querySelector('#destination-count').textContent = String(system.destinations.length).padStart(2, '0');
  document.querySelector('#archive-count').textContent = `00 / ${String(system.destinations.length).padStart(2, '0')}`;
  destinationList.innerHTML = system.destinations.map(([id, title, subtitle]) => `
    <button class="destination" type="button" data-destination="${id}">
      <span class="destination-orbit"><i></i></span>
      <span><strong>${title}</strong><small>${subtitle}</small></span>
      <b class="destination-state">ABRIR</b>
    </button>`).join('');
  destinationList.querySelectorAll('[data-destination]').forEach(button => {
    button.addEventListener('click', () => selectDestination(button.dataset.destination));
  });
  document.querySelectorAll('.system-node').forEach(node => {
    const active = node.dataset.system === id;
    node.classList.toggle('is-active', active);
    node.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.system-entry, .mobile-system').forEach(button => {
    const active = button.dataset.system === id;
    button.classList.toggle('is-active', active);
    if (button.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', String(active));
  });
  updateMapLabels(system);
  if (options.announce !== false) showToast(`SISTEMA EN FOCO: ${system.plainName}`);
  if (options.closeRail) closeRail();
}

function selectDestination(destinationId) {
  const system = systemData[currentSystem];
  const destination = system.destinations.find(item => item[0] === destinationId);
  if (!destination) return;
  const [, title, subtitle, description] = destination;
  detailPanel.classList.add('is-in-destination');
  document.querySelector('#detail-kicker').textContent = 'DESTINO SELECCIONADO';
  document.querySelector('#detail-type').textContent = subtitle;
  document.querySelector('#detail-title').textContent = title;
  document.querySelector('#detail-summary').textContent = description;
  document.querySelector('#destination-count').textContent = '01';
  document.querySelector('#archive-count').textContent = 'ARCHIVO / PENDIENTE';
  destinationList.innerHTML = `
    <p class="destination-copy">Este destino forma parte del sistema <strong>${system.plainName}</strong>. El contenido se incorporará con fuentes, referencias y aportes identificados según su naturaleza.</p>
    <div class="destination-note"><strong>CRITERIO DE ARCHIVO</strong><br>Los datos documentados, la descripción de la obra y las interpretaciones de los oyentes se mostrarán por separado.</div>
    <button class="return-button" id="return-to-system" type="button">VOLVER A ${system.plainName}</button>`;
  document.querySelector('#return-to-system').addEventListener('click', () => selectSystem(currentSystem, { announce: false }));
  document.querySelector('#map-mode').textContent = `ARCHIVO / ${system.code}`;
  showToast(`DESTINO ABIERTO: ${title}`);
}

function closeRail() {
  const rail = document.querySelector('#system-rail');
  const toggle = document.querySelector('#system-toggle');
  rail.classList.remove('is-open');
  toggle.setAttribute('aria-expanded', 'false');
}

systemEntries.forEach(element => {
  if (element.classList.contains('system-node')) {
    element.addEventListener('click', () => selectSystem(element.dataset.system));
    element.addEventListener('keydown', event => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectSystem(element.dataset.system);
      }
    });
  } else {
    element.addEventListener('click', () => selectSystem(element.dataset.system, { closeRail: true }));
  }
});

document.querySelector('#system-toggle').addEventListener('click', event => {
  const rail = document.querySelector('#system-rail');
  const isOpen = rail.classList.toggle('is-open');
  event.currentTarget.setAttribute('aria-expanded', String(isOpen));
});

document.querySelector('#recenter-map').addEventListener('click', () => {
  document.querySelector('#map-frame').classList.remove('is-recentered');
  void document.querySelector('#map-frame').offsetWidth;
  document.querySelector('#map-frame').classList.add('is-recentered');
  selectSystem(currentSystem, { announce: false, animate: false });
  showToast('MAPA RECALIBRADO');
});

document.querySelector('#scan-map').addEventListener('click', () => {
  const frame = document.querySelector('#map-frame');
  frame.classList.remove('is-scanning');
  void frame.offsetWidth;
  frame.classList.add('is-scanning');
  showToast('ESCANEO DEL SECTOR COMPLETADO');
});

selectSystem('stratovarius', { announce: false, animate: false });

document.querySelector('#ship-clock').textContent = new Intl.DateTimeFormat('es-AR', {
  timeZone: 'America/Argentina/Buenos_Aires', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
}).format(new Date());
setInterval(() => {
  selectSystem('stratovarius', { announce: false, animate: false });

document.querySelector('#ship-clock').textContent = new Intl.DateTimeFormat('es-AR', {
    timeZone: 'America/Argentina/Buenos_Aires', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false
  }).format(new Date());
}, 1000);

// Procedural starfield: no image asset required. Motion is subtle and reacts to pointer position.
const canvas = document.querySelector('#starfield');
const context = canvas.getContext('2d', { alpha: true });
const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let stars = [];
let pointer = { x: 0, y: 0 };
let frameId;
let lastFrame = 0;

function resizeStarfield() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  context.setTransform(ratio, 0, 0, ratio, 0, 0);
  const count = Math.min(240, Math.max(90, Math.floor((window.innerWidth * window.innerHeight) / 6500)));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    radius: Math.random() * 1.25 + .2,
    alpha: Math.random() * .55 + .18,
    phase: Math.random() * Math.PI * 2,
    speed: Math.random() * .0007 + .00015,
    depth: Math.random() * .8 + .2
  }));
  drawStarfield(0);
}

function drawStarfield(time) {
  context.clearRect(0, 0, window.innerWidth, window.innerHeight);
  for (const star of stars) {
    const shimmer = motionReduced ? 0 : Math.sin(time * star.speed + star.phase) * .18;
    const offsetX = motionReduced ? 0 : pointer.x * star.depth * 8;
    const offsetY = motionReduced ? 0 : pointer.y * star.depth * 5;
    context.beginPath();
    context.fillStyle = `rgba(190, 220, 240, ${Math.max(.08, Math.min(.9, star.alpha + shimmer))})`;
    context.arc(star.x + offsetX, star.y + offsetY, star.radius, 0, Math.PI * 2);
    context.fill();
  }
}

function animateStarfield(time) {
  if (time - lastFrame > 32) {
    drawStarfield(time);
    lastFrame = time;
  }
  frameId = requestAnimationFrame(animateStarfield);
}

window.addEventListener('resize', resizeStarfield, { passive: true });
window.addEventListener('pointermove', event => {
  pointer.x = (event.clientX / window.innerWidth - .5) * -1;
  pointer.y = (event.clientY / window.innerHeight - .5) * -1;
}, { passive: true });
resizeStarfield();
if (!motionReduced) frameId = requestAnimationFrame(animateStarfield);

// Keep navigation state and keyboard focus predictable on small screens.
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeRail();
});
