const systemData = {
  stratovarius: {
    code: 'SA-01', name: 'STRATO<br>VARIUS', detailName: { es: 'STRATO<br>VARIUS', fi: 'STRATO<br>VARIUS' }, displayName: { es: 'STRATOVARIUS', fi: 'STRATOVARIUS' },
    type: { es: 'ARCHIVO CENTRAL', fi: 'KESKUSARKISTO' }, color: 'blue',
    summary: {
      es: 'Origen del recorrido. Un archivo para investigar la historia, las formaciones, los discos y el material documentado de la banda.',
      fi: 'Matkan lähtöpiste. Arkisto yhtyeen historiaan, kokoonpanoihin, albumeihin ja dokumentoituun aineistoon.'
    },
    meta: { es: 'ORIGEN / ARCHIVO CENTRAL', fi: 'JUURET / KESKUSARKISTO' },
    destinations: [
      { id: 'historia', title: { es: 'HISTORIA', fi: 'HISTORIA' }, subtitle: { es: 'ORIGEN Y CRONOLOGÍA', fi: 'ALKUVAIHEET JA AIKAJANA' }, description: { es: 'Una cronología documentada de la banda: etapas, cambios, hitos y contexto. Cada dato histórico deberá poder rastrearse hasta una fuente.', fi: 'Dokumentoitu aikajana yhtyeen vaiheista, muutoksista ja merkkipaaluista. Historiallisille tiedoille merkitään lähteet.' } },
      { id: 'integrantes', title: { es: 'INTEGRANTES', fi: 'JÄSENET' }, subtitle: { es: 'FORMACIONES Y MÚSICOS', fi: 'KOKOONPANOT JA MUUSIKOT' }, description: { es: 'Un registro de integrantes, colaboraciones y distintas formaciones. Los períodos y créditos se distinguirán con precisión.', fi: 'Tietoja yhtyeen jäsenistä, yhteistyökumppaneista ja eri kokoonpanoista. Ajanjaksot ja tekijätiedot erotellaan täsmällisesti.' } },
      { id: 'discografia', title: { es: 'DISCOGRAFÍA', fi: 'DISKOGRAFIA' }, subtitle: { es: 'ÁLBUMES Y LANZAMIENTOS', fi: 'ALBUMIT JA JULKAISUT' }, description: { es: 'Álbumes de estudio, directos, EP y otros lanzamientos. Un archivo para recorrer la discografía sin convertir opiniones en datos.', fi: 'Studioalbumit, livejulkaisut, EP:t ja muut julkaisut. Diskografia-arkisto, jossa mielipiteet erotetaan faktatiedoista.' } },
      { id: 'multimedia', title: { es: 'MEDIA', fi: 'MEDIA' }, subtitle: { es: 'VIDEOS Y REGISTROS', fi: 'VIDEOT JA TALLENTEET' }, description: { es: 'Videoclips, actuaciones y material audiovisual, priorizando enlaces a las publicaciones oficiales.', fi: 'Musiikkivideot, esiintymiset ja audiovisuaalinen aineisto. Etusijalla ovat linkit yhtyeen virallisiin julkaisuihin.' } }
    ]
  },
  tempus: {
    code: 'SA-02', name: 'TEMPUS', detailName: { es: 'TEMPUS', fi: 'TEMPUS' }, displayName: { es: 'TEMPUS', fi: 'TEMPUS' },
    type: { es: 'TIEMPO / MEMORIA', fi: 'AIKA / MUISTI' }, color: 'gold',
    summary: {
      es: 'Un sistema temático para explorar canciones y lecturas relacionadas con el tiempo, la memoria, el destino y las decisiones.',
      fi: 'Teemallinen järjestelmä kappaleille ja tulkinnoille, jotka liittyvät aikaan, muistiin, kohtaloon ja valintoihin.'
    },
    meta: { es: 'TIEMPO / MEMORIA', fi: 'AIKA / MUISTI' },
    destinations: [
      { id: 'tiempo', title: { es: 'EL TIEMPO', fi: 'AIKA' }, subtitle: { es: 'CAMBIO Y TRANSITORIEDAD', fi: 'MUUTOS JA KATOAVAISUUS' }, description: { es: 'Canciones y reflexiones sobre el paso del tiempo, los ciclos, lo irreversible y la conciencia de que la vida transcurre.', fi: 'Kappaleita ja pohdintoja ajan kulumisesta, elämän kiertokuluista, peruuttamattomuudesta ja elämän rajallisuudesta.' } },
      { id: 'memoria', title: { es: 'MEMORIA', fi: 'MUISTI' }, subtitle: { es: 'RECUERDO Y AUSENCIA', fi: 'MUISTOT JA POISSAOLO' }, description: { es: 'Un archivo de obras y testimonios donde la memoria, la pérdida y lo que permanece ocupan un lugar central.', fi: 'Kappaleita ja kuulijoiden kertomuksia, joissa muistot, menetys ja jäljelle jäävä ovat keskeisiä aiheita.' } },
      { id: 'destino', title: { es: 'DESTINO', fi: 'KOHTALO' }, subtitle: { es: 'DECISIONES Y CONSECUENCIAS', fi: 'VALINNAT JA SEURAUKSET' }, description: { es: 'Lecturas sobre elección, azar, responsabilidad y los caminos que se abren o se cierran.', fi: 'Tulkintoja valinnoista, sattumasta, vastuusta ja poluista, jotka avautuvat tai sulkeutuvat.' } },
      { id: 'instante', title: { es: 'EL INSTANTE', fi: 'HETKI' }, subtitle: { es: 'VIDA Y PRESENTE', fi: 'ELÄMÄ JA NYKYHETKI' }, description: { es: 'Momentos decisivos, cambios de perspectiva y experiencias que alteran la forma de mirar una vida.', fi: 'Ratkaisevia hetkiä, näkökulman muutoksia ja kokemuksia, jotka muuttavat tapaa nähdä oma elämä.' } }
    ]
  },
  identidad: {
    code: 'SA-03', name: 'IDENTIDAD', detailName: { es: 'IDENTIDAD', fi: 'IDENTITEETTI' }, displayName: { es: 'IDENTIDAD', fi: 'IDENTITEETTI' },
    type: { es: 'BÚSQUEDA / LIBERTAD', fi: 'ETSINTÄ / VAPAUS' }, color: 'violet',
    summary: {
      es: 'Un territorio de exploración sobre quiénes somos, qué esperamos de nosotros y cómo construimos un camino propio.',
      fi: 'Tutkimusmatka siihen, keitä olemme, mitä odotamme itseltämme ja miten rakennamme oman polkumme.'
    },
    meta: { es: 'BÚSQUEDA / LIBERTAD', fi: 'ETSINTÄ / VAPAUS' },
    destinations: [
      { id: 'busqueda', title: { es: 'BÚSQUEDA', fi: 'ETSINTÄ' }, subtitle: { es: 'CONOCERSE A UNO MISMO', fi: 'ITSETUNTEMUS' }, description: { es: 'Canciones e interpretaciones vinculadas con el autoconocimiento, las contradicciones personales y la transformación.', fi: 'Kappaleita ja tulkintoja itsetuntemuksesta, henkilökohtaisista ristiriidoista ja muutoksesta.' } },
      { id: 'libertad', title: { es: 'LIBERTAD', fi: 'VAPAUS' }, subtitle: { es: 'ELEGIR EL PROPIO CAMINO', fi: 'OMAN POLUN VALITSEMINEN' }, description: { es: 'Lecturas sobre autonomía, límites, expectativas ajenas y decisiones que definen una identidad.', fi: 'Tulkintoja itsenäisyydestä, rajoista, muiden odotuksista ja identiteettiä muovaavista valinnoista.' } },
      { id: 'suenos', title: { es: 'SUEÑOS', fi: 'UNELMAT' }, subtitle: { es: 'ASPIRACIONES Y FUTURO', fi: 'TAVOITTEET JA TULEVAISUUS' }, description: { es: 'Un espacio para explorar la tensión entre lo que imaginamos, lo que deseamos y lo que hacemos para alcanzarlo.', fi: 'Tilaa tutkia sitä, mitä kuvittelemme ja tavoittelemme sekä mitä teemme saavuttaaksemme sen.' } },
      { id: 'resistencia', title: { es: 'RESISTENCIA', fi: 'SISUKKUUS' }, subtitle: { es: 'SEGUIR ADELANTE', fi: 'ETEENPÄIN JATKAMINEN' }, description: { es: 'Experiencias de perseverancia, reconstrucción y resistencia personal compartidas por los oyentes.', fi: 'Kuulijoiden kokemuksia sinnikkyydestä, uudelleen rakentamisesta ja henkilökohtaisesta selviytymisestä.' } }
    ]
  },
  gaia: {
    code: 'SA-04', name: 'GAIA', detailName: { es: 'GAIA', fi: 'GAIA' }, displayName: { es: 'GAIA', fi: 'GAIA' },
    type: { es: 'PLANETA / SUPERVIVENCIA', fi: 'PLANEETTA / SELVIYTYMINEN' }, color: 'green',
    summary: {
      es: 'Un sistema dedicado a la relación entre humanidad y planeta: naturaleza, crisis ambiental, responsabilidad y supervivencia.',
      fi: 'Järjestelmä ihmiskunnan ja planeetan suhteelle: luonto, ympäristökriisi, vastuu ja selviytyminen.'
    },
    meta: { es: 'PLANETA / SUPERVIVENCIA', fi: 'PLANEETTA / SELVIYTYMINEN' },
    destinations: [
      { id: 'tierra', title: { es: 'TIERRA', fi: 'MAA' }, subtitle: { es: 'EL PLANETA QUE HABITAMOS', fi: 'PLANEETTA, JOLLA ELÄMME' }, description: { es: 'Canciones, letras y documentos relacionados con la Tierra, sus ecosistemas y el lugar de la humanidad en ellos.', fi: 'Kappaleita, sanoituksia ja dokumentteja Maasta, sen ekosysteemeistä ja ihmiskunnan asemasta niissä.' } },
      { id: 'humanidad', title: { es: 'HUMANIDAD', fi: 'IHMISKUNTA' }, subtitle: { es: 'RESPONSABILIDAD COLECTIVA', fi: 'YHTEINEN VASTUU' }, description: { es: 'Lecturas sobre nuestras acciones, sus consecuencias y la responsabilidad que compartimos.', fi: 'Tulkintoja teoistamme, niiden seurauksista ja yhteisestä vastuustamme.' } },
      { id: 'supervivencia', title: { es: 'SUPERVIVENCIA', fi: 'SELVIYTYMINEN' }, subtitle: { es: 'CRISIS Y RESILIENCIA', fi: 'KRIISIT JA SOPEUTUMINEN' }, description: { es: 'Material sobre amenazas, adaptación, capacidad de respuesta y futuros posibles.', fi: 'Aineistoa uhkista, sopeutumisesta, toimintakyvystä ja mahdollisista tulevaisuuksista.' } },
      { id: 'futuro', title: { es: 'FUTURO', fi: 'TULEVAISUUS' }, subtitle: { es: 'QUÉ MUNDO DEJAMOS', fi: 'MILLAISEN MAAILMAN JÄTÄMME' }, description: { es: 'Preguntas sobre el porvenir, la tecnología, el ambiente y las decisiones que condicionan a las próximas generaciones.', fi: 'Kysymyksiä tulevaisuudesta, teknologiasta, ympäristöstä ja päätöksistä, jotka vaikuttavat tuleviin sukupolviin.' } }
    ]
  },
  argentina: {
    code: 'SA-05', name: 'ARGENTINA', detailName: { es: 'ARGENTINA', fi: 'ARGENTINA' }, displayName: { es: 'ARGENTINA', fi: 'ARGENTINA' },
    type: { es: 'RECITALES / COMUNIDAD', fi: 'KONSERTIT / YHTEISÖ' }, color: 'cyan',
    summary: {
      es: 'El punto de encuentro local: visitas de la banda, recitales, recuerdos, información útil y actividad de fans en todo el país.',
      fi: 'Argentiinalaisten fanien kohtaamispaikka: yhtyeen vierailut, konsertit, muistot, käytännön tiedot ja yhteisön toiminta eri puolilla maata.'
    },
    meta: { es: 'RECITALES / COMUNIDAD', fi: 'KONSERTIT / YHTEISÖ' },
    destinations: [
      { id: 'visitas', title: { es: 'VISITAS', fi: 'VIERAILUT' }, subtitle: { es: 'STRATOVARIUS EN ARGENTINA', fi: 'STRATOVARIUS ARGENTIINASSA' }, description: { es: 'Registro de visitas y presentaciones en el país, con fechas y datos contrastados.', fi: 'Luettelo yhtyeen vierailuista ja esiintymisistä Argentiinassa. Päivämäärät ja tiedot tarkistetaan lähteistä.' } },
      { id: 'recitales', title: { es: 'RECITALES', fi: 'KONSERTIT' }, subtitle: { es: 'AGENDA Y CRÓNICAS', fi: 'KONSERTTIKALENTERI JA ARVIOT' }, description: { es: 'Próximos conciertos, reseñas de asistentes y memoria de shows anteriores. Las fechas futuras se publicarán solo cuando estén confirmadas.', fi: 'Tulevat konsertit, kävijöiden arviot ja muistot aiemmista keikoista. Tulevat päivämäärät julkaistaan vasta vahvistuksen jälkeen.' } },
      { id: 'provincias', title: { es: 'PROVINCIAS', fi: 'MAAKUNNAT' }, subtitle: { es: 'FANS EN TODO EL PAÍS', fi: 'FANEJA KOKO MAASSA' }, description: { es: 'Un mapa de la comunidad por provincias y ciudades, construido con participación voluntaria de los fans.', fi: 'Yhteisön kartta maakunnittain ja kaupungeittain. Tiedot perustuvat fanien vapaaehtoiseen osallistumiseen.' } },
      { id: 'encuentros', title: { es: 'ENCUENTROS', fi: 'TAPAAMISET' }, subtitle: { es: 'JUNTADAS Y VIAJES', fi: 'KOKOONTUMISET JA MATKAT' }, description: { es: 'Encuentros autogestionados, viajes a recitales e iniciativas propuestas por la comunidad.', fi: 'Fanien järjestämät tapaamiset, konserttimatkat ja yhteisön ehdottamat hankkeet.' } }
    ]
  },
  radar: {
    code: 'SA-06', name: 'RADAR', detailName: { es: 'RADAR', fi: 'TUTKA' }, displayName: { es: 'RADAR', fi: 'TUTKA' },
    type: { es: 'SEÑALES / ACTUALIDAD', fi: 'SIGNAALIT / AJANKOHTAISTA' }, color: 'red',
    summary: {
      es: 'Un centro de señales entrantes para novedades, anuncios, lanzamientos y noticias de interés para la comunidad.',
      fi: 'Saapuvien signaalien keskus: uutiset, ilmoitukset, julkaisut ja yhteisölle tärkeät ajankohtaiset asiat.'
    },
    meta: { es: 'SEÑALES / ACTUALIDAD', fi: 'SIGNAALIT / AJANKOHTAISTA' },
    destinations: [
      { id: 'noticias', title: { es: 'NOTICIAS', fi: 'UUTISET' }, subtitle: { es: 'NOVEDADES VERIFICADAS', fi: 'TARKISTETUT UUTISET' }, description: { es: 'Anuncios y noticias de la banda o de su entorno, acompañados por enlaces a las fuentes originales.', fi: 'Yhtyeen tai sen lähipiirin ilmoitukset ja uutiset sekä linkit alkuperäisiin lähteisiin.' } },
      { id: 'lanzamientos', title: { es: 'LANZAMIENTOS', fi: 'JULKAISUT' }, subtitle: { es: 'MÚSICA NUEVA Y EDICIONES', fi: 'UUSI MUSIIKKI JA PAINOKSET' }, description: { es: 'Nuevos temas, álbumes, reediciones y publicaciones oficiales.', fi: 'Uudet kappaleet, albumit, uudelleenjulkaisut ja viralliset julkaisut.' } },
      { id: 'giras', title: { es: 'GIRAS', fi: 'KIERTUEET' }, subtitle: { es: 'FECHAS Y ANUNCIOS', fi: 'PÄIVÄMÄÄRÄT JA ILMOITUKSET' }, description: { es: 'Fechas de giras y presentaciones. Los rumores se identificarán como rumores y no como confirmaciones.', fi: 'Kiertueiden ja esiintymisten päivämäärät. Huhut merkitään huhuiksi, ei vahvistetuiksi tiedoiksi.' } },
      { id: 'comunidad', title: { es: 'COMUNIDAD', fi: 'YHTEISÖ' }, subtitle: { es: 'ACTIVIDAD DEL CLUB', fi: 'FANIEN TOIMINTA' }, description: { es: 'Convocatorias, aportes, debates y proyectos impulsados por fans argentinos.', fi: 'Argentiinalaisten fanien tapahtumat, aineistot, keskustelut ja aloitteet.' } }
    ]
  }
};

const ui = {
  es: {
    skip: 'Saltar al puente de mando', link: 'ENLACE', stable: 'ESTABLE', sector: 'SECTOR', clockAr: 'ARGENTINA', clockFi: 'FINLANDIA',
    language: 'Seleccionar idioma', systems: 'SISTEMAS', nav: 'NAVEGACIÓN', catalog: 'CATÁLOGO',
    railTitle: 'SISTEMAS<br><em>DETECTADOS</em>', railDescription: 'Seleccioná una señal para establecer el destino de exploración.',
    chart: 'CARTA ESTELAR', bridge: 'PUENTE DE MANDO', mapConsole: 'Mapa estelar interactivo',
    overview: 'VISTA GENERAL', recenter: 'RECALIBRAR', scan: 'ESCANEAR', mobileSystems: 'Seleccionar sistema',
    mapActive: 'MAPA ACTIVO', depth: 'PROFUNDIDAD', signalOrigin: 'ORIGEN DE SEÑAL', signalNetwork: 'RED DE FANS / ARG',
    mapScale: 'ESCALA DE MAPA', noRealScale: 'NO REPRESENTA DISTANCIAS REALES',
    navigationActive: 'SISTEMA DE NAVEGACIÓN ACTIVO', interaction: 'INTERACCIÓN: MOUSE / TÁCTIL / TECLADO',
    systemFocus: 'SISTEMA EN FOCO', destinationSelected: 'DESTINO SELECCIONADO', destinations: 'DESTINOS DEL SISTEMA',
    open: 'ABRIR', archive: 'ARCHIVO', indexed: 'ARCHIVOS INDEXADOS', pending: 'ARCHIVO / PENDIENTE',
    destinationText: 'Este destino forma parte del sistema', archiveCriteria: 'CRITERIO DE ARCHIVO',
    archiveRule: 'Los datos documentados, la descripción de la obra y las interpretaciones de los oyentes se mostrarán por separado.',
    back: 'VOLVER A', mapModeFocus: 'SISTEMA EN FOCO', mapModeArchive: 'ARCHIVO',
    currentDestination: 'DESTINO ACTUAL', toastSystem: 'SISTEMA EN FOCO', toastDestination: 'DESTINO ABIERTO',
    recentered: 'MAPA RECALIBRADO', scanned: 'ESCANEO DEL SECTOR COMPLETADO',
    footerProject: 'STRATOVARIUS ARGENTINA // PROYECTO INDEPENDIENTE DE FANS',
    footerEditorial: 'LA INTERPRETACIÓN ES LIBRE. EL CONTEXTO SE DOCUMENTA.', footerRepo: 'REGISTRO DEL PROYECTO',
    exploreSystem: 'Explorar sistema',
    systemMeta: {
      stratovarius: 'ORIGEN / ARCHIVO CENTRAL', tempus: 'TIEMPO / MEMORIA', identidad: 'BÚSQUEDA / LIBERTAD',
      gaia: 'PLANETA / SUPERVIVENCIA', argentina: 'RECITALES / COMUNIDAD', radar: 'SEÑALES / ACTUALIDAD'
    }
  },
  fi: {
    skip: 'Siirry komentosillalle', link: 'YHTEYS', stable: 'VAKAA', sector: 'SEKTORI', clockAr: 'ARGENTIINA', clockFi: 'SUOMI',
    language: 'Valitse kieli', systems: 'JÄRJESTELMÄT', nav: 'NAVIGOINTI', catalog: 'LUETTELO',
    railTitle: 'HAVAITUT<br><em>JÄRJESTELMÄT</em>', railDescription: 'Valitse signaali ja aseta tutkimuskohde.',
    chart: 'TÄHTIKARTTA', bridge: 'KOMENTOSILTA', mapConsole: 'Interaktiivinen tähtikartta',
    overview: 'YLEISNÄKYMÄ', recenter: 'KESKITÄ', scan: 'SKANNAA', mobileSystems: 'Valitse järjestelmä',
    mapActive: 'AKTIIVINEN KARTTA', depth: 'SYVYYS', signalOrigin: 'SIGNAALIN LÄHDE', signalNetwork: 'FANIYHTEISÖ / ARG',
    mapScale: 'KARTAN MITTAKAAVA', noRealScale: 'EI ESITÄ TODellisia ETÄISYYKSIÄ'.toUpperCase(),
    navigationActive: 'NAVIGOINTIJÄRJESTELMÄ AKTIIVINEN', interaction: 'OHJAUS: HIIRI / KOSKETUS / NÄPPÄIMISTÖ',
    systemFocus: 'VALITTU JÄRJESTELMÄ', destinationSelected: 'VALITTU KOHDE', destinations: 'JÄRJESTELMÄN KOHTEET',
    open: 'AVAA', archive: 'ARKISTO', indexed: 'INDEKSOIDUT ARKISTOT', pending: 'ARKISTO / ODOTTAA',
    destinationText: 'Tämä kohde kuuluu järjestelmään', archiveCriteria: 'ARKISTON PERIAATE',
    archiveRule: 'Dokumentoidut tiedot, teoksen kuvaus ja kuulijoiden tulkinnat esitetään erillään.',
    back: 'TAKAISIN JÄRJESTELMÄÄN', mapModeFocus: 'VALITTU JÄRJESTELMÄ', mapModeArchive: 'ARKISTO',
    currentDestination: 'NYKYINEN KOHDE', toastSystem: 'VALITTU JÄRJESTELMÄ', toastDestination: 'KOHDE AVATTU',
    recentered: 'KARTTA KESKITETTY', scanned: 'SEKTORIN SKANNAUS VALMIS',
    footerProject: 'STRATOVARIUS ARGENTINA // RIIPPUMATON FANIPROJEKTI',
    footerEditorial: 'TULKINTA ON VAPAA. TAUSTAT DOKUMENTOIDAAN.', footerRepo: 'PROJEKTIN REPOSITORIO',
    exploreSystem: 'Tutki järjestelmää',
    systemMeta: {
      stratovarius: 'JUURET / KESKUSARKISTO', tempus: 'AIKA / MUISTI', identidad: 'ETSINTÄ / VAPAUS',
      gaia: 'PLANEETTA / SELVIYTYMINEN', argentina: 'KONSERTIT / YHTEISÖ', radar: 'SIGNAALIT / AJANKOHTAISTA'
    }
  }
};

const colorClass = {
  blue: 'signal-blue', gold: 'signal-gold', violet: 'signal-violet',
  green: 'signal-green', cyan: 'signal-cyan', red: 'signal-red'
};
const systemEntries = [...document.querySelectorAll('[data-system]')];
const detailPanel = document.querySelector('#detail-panel');
const destinationList = document.querySelector('#destination-list');
const toast = document.querySelector('#toast');
let currentLanguage = 'es';
try { currentLanguage = localStorage.getItem('stratovarius-language') === 'fi' ? 'fi' : 'es'; } catch { /* Use Spanish when storage is unavailable. */ }
let currentSystem = 'stratovarius';
let currentDestination = null;
let toastTimer;

const t = key => ui[currentLanguage][key];
const localized = value => typeof value === 'string' ? value : value[currentLanguage];

function applyLanguage() {
  const lang = ui[currentLanguage];
  document.documentElement.lang = currentLanguage === 'fi' ? 'fi' : 'es-AR';
  document.title = currentLanguage === 'fi'
    ? 'Stratovarius Argentina | Komentosilta'
    : 'Stratovarius Argentina | Puente de mando';

  const staticText = {
    '#skip-link': lang.skip,
    '#label-link': lang.link,
    '#link-state': lang.stable,
    '#label-sector': lang.sector,
    '#clock-ar-label': lang.clockAr,
    '#clock-fi-label': lang.clockFi,
    '#language-switch': null,
    '#system-toggle': lang.systems,
    '#rail-nav-label': lang.nav,
    '#catalog-label': lang.catalog,
    '#rail-title': lang.railTitle,
    '#rail-description': lang.railDescription,
    '#rail-chart-label': lang.chart,
    '#bridge-label': lang.bridge,
    '#chart-label': lang.chart,
    '#map-mode': lang.overview,
    '#recenter-map': lang.recenter,
    '#scan-map': lang.scan,
    '#map-active-label': lang.mapActive,
    '#map-depth-label': lang.depth,
    '#signal-origin-label': lang.signalOrigin,
    '#map-scale-label': lang.mapScale,
    '#nav-active-label': lang.navigationActive,
    '#interaction-label': lang.interaction,
    '#destinations-label': lang.destinations,
    '#indexed-label': lang.indexed,
    '#footer-project': lang.footerProject,
    '#footer-editorial': lang.footerEditorial,
    '#footer-repo-label': lang.footerRepo
  };
  for (const [selector, value] of Object.entries(staticText)) {
    if (value === null) continue;
    const element = document.querySelector(selector);
    if (!element) continue;
    if (selector === '#rail-title') element.innerHTML = value;
    else element.textContent = value;
  }

  document.querySelector('#system-rail').setAttribute('aria-label', currentLanguage === 'fi' ? 'Tähtijärjestelmien luettelo' : 'Catálogo de sistemas estelares');
  document.querySelector('#map-console').setAttribute('aria-label', lang.mapConsole);
  document.querySelector('#mobile-system-strip').setAttribute('aria-label', lang.mobileSystems);
  document.querySelector('#star-map').setAttribute('aria-label', currentLanguage === 'fi' ? 'Valittavissa oleva kuuden tähtijärjestelmän kartta' : 'Mapa con seis sistemas estelares seleccionables');
  document.querySelector('#ship-readouts').setAttribute('aria-label', currentLanguage === 'fi' ? 'Aluksen tila ja paikalliset kellonajat' : 'Estado de la nave y horas locales');
  document.querySelector('#language-switch').setAttribute('aria-label', lang.language);
  document.querySelector('.map-footer-left b').textContent = lang.signalNetwork;
  document.querySelector('.map-footer-right b').textContent = lang.noRealScale;
  document.querySelector('.clock-pair').setAttribute('aria-label', currentLanguage === 'fi' ? 'Paikallinen aika Argentiinassa ja Suomessa' : 'Hora local en Argentina y Finlandia');

  document.querySelectorAll('[data-system-meta]').forEach(element => {
    element.textContent = lang.systemMeta[element.dataset.systemMeta];
  });
  document.querySelectorAll('[data-system-name]').forEach(element => {
    const system = systemData[element.dataset.systemName];
    if (system) element.textContent = system.displayName[currentLanguage];
  });
  document.querySelectorAll('.system-node').forEach(node => {
    const system = systemData[node.dataset.system];
    if (system) node.setAttribute('aria-label', `${lang.exploreSystem} ${system.displayName[currentLanguage]}`);
  });
  document.querySelector('#language-es').setAttribute('aria-pressed', String(currentLanguage === 'es'));
  document.querySelector('#language-fi').setAttribute('aria-pressed', String(currentLanguage === 'fi'));
  document.querySelector('#language-es').classList.toggle('is-active', currentLanguage === 'es');
  document.querySelector('#language-fi').classList.toggle('is-active', currentLanguage === 'fi');

  renderCurrentSelection();
}

function updateClocks() {
  const now = new Date();
  const format = (timeZone, locale) => new Intl.DateTimeFormat(locale, {
    timeZone, hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23'
  }).format(now);
  document.querySelector('#clock-ar').textContent = format('America/Argentina/Buenos_Aires', 'es-AR');
  document.querySelector('#clock-fi').textContent = format('Europe/Helsinki', 'fi-FI');
}

function setLanguage(language) {
  if (!['es', 'fi'].includes(language) || language === currentLanguage) return;
  currentLanguage = language;
  try { localStorage.setItem('stratovarius-language', language); } catch { /* Language still changes for this visit. */ }
  applyLanguage();
  showToast(language === 'fi' ? 'KIELI: SUOMI' : 'IDIOMA: ESPAÑOL');
}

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
  const lang = ui[currentLanguage];
  document.querySelector('#map-mode').textContent = `${lang.mapModeFocus} / ${system.code}`;
  document.querySelector('#selection-status').textContent = `${lang.currentDestination}: ${system.displayName[currentLanguage]}`;
}

function renderCurrentSelection() {
  const system = systemData[currentSystem];
  if (!system) return;
  renderSystemPanel(system);
  if (currentDestination) renderDestinationPanel(currentDestination);
  else updateMapLabels(system);
}

function renderSystemPanel(system) {
  const lang = ui[currentLanguage];
  detailPanel.classList.remove('is-in-destination');
  document.querySelector('#detail-kicker').textContent = lang.systemFocus;
  document.querySelector('#detail-index').textContent = system.code;
  const signal = document.querySelector('#detail-signal');
  signal.className = `detail-signal ${colorClass[system.color]}`;
  document.querySelector('#detail-type').textContent = localized(system.type);
  document.querySelector('#detail-title').innerHTML = system.detailName[currentLanguage];
  document.querySelector('#detail-summary').textContent = localized(system.summary);
  document.querySelector('#destination-count').textContent = String(system.destinations.length).padStart(2, '0');
  document.querySelector('#archive-count').textContent = `00 / ${String(system.destinations.length).padStart(2, '0')}`;
  destinationList.innerHTML = system.destinations.map(destination => `
    <button class="destination" type="button" data-destination="${destination.id}">
      <span class="destination-orbit"><i></i></span>
      <span><strong>${localized(destination.title)}</strong><small>${localized(destination.subtitle)}</small></span>
      <b class="destination-state">${lang.open}</b>
    </button>`).join('');
  destinationList.querySelectorAll('[data-destination]').forEach(button => {
    button.addEventListener('click', () => selectDestination(button.dataset.destination));
  });
  document.querySelectorAll('.system-node').forEach(node => {
    const active = node.dataset.system === currentSystem;
    node.classList.toggle('is-active', active);
    node.setAttribute('aria-pressed', String(active));
  });
  document.querySelectorAll('.system-entry, .mobile-system').forEach(button => {
    const active = button.dataset.system === currentSystem;
    button.classList.toggle('is-active', active);
    if (button.hasAttribute('aria-pressed')) button.setAttribute('aria-pressed', String(active));
  });
  updateMapLabels(system);
}

function selectSystem(id, options = {}) {
  const system = systemData[id];
  if (!system) return;
  currentSystem = id;
  currentDestination = null;
  if (options.animate !== false) triggerTravel(id);
  renderSystemPanel(system);
  if (options.announce !== false) showToast(`${ui[currentLanguage].systemFocus}: ${system.displayName[currentLanguage]}`);
  if (options.closeRail) closeRail();
}

function renderDestinationPanel(destinationId) {
  const system = systemData[currentSystem];
  const destination = system.destinations.find(item => item.id === destinationId);
  if (!destination) return;
  const lang = ui[currentLanguage];
  detailPanel.classList.add('is-in-destination');
  document.querySelector('#detail-kicker').textContent = lang.destinationSelected;
  document.querySelector('#detail-type').textContent = localized(destination.subtitle);
  document.querySelector('#detail-title').textContent = localized(destination.title);
  document.querySelector('#detail-summary').textContent = localized(destination.description);
  document.querySelector('#destination-count').textContent = '01';
  document.querySelector('#archive-count').textContent = lang.pending;
  destinationList.innerHTML = `
    <p class="destination-copy">${lang.destinationText} <strong>${system.displayName[currentLanguage]}</strong>. ${currentLanguage === 'es' ? 'El contenido se incorporará con fuentes, referencias y aportes identificados según su naturaleza.' : 'Sisältöä lisätään lähteineen, viitteineen ja selkeästi luokiteltuine osallistujien kirjoituksineen.'}</p>
    <div class="destination-note"><strong>${lang.archiveCriteria}</strong><br>${lang.archiveRule}</div>
    <button class="return-button" id="return-to-system" type="button">${lang.back} ${system.displayName[currentLanguage]}</button>`;
  document.querySelector('#return-to-system').addEventListener('click', () => {
    currentDestination = null;
    renderSystemPanel(system);
  });
  document.querySelector('#map-mode').textContent = `${lang.mapModeArchive} / ${system.code}`;
  document.querySelector('#selection-status').textContent = `${localized(destination.title)} / ${system.displayName[currentLanguage]}`;
}

function selectDestination(destinationId) {
  const system = systemData[currentSystem];
  if (!system.destinations.some(item => item.id === destinationId)) return;
  currentDestination = destinationId;
  renderDestinationPanel(destinationId);
  const destination = system.destinations.find(item => item.id === destinationId);
  showToast(`${ui[currentLanguage].toastDestination}: ${localized(destination.title)}`);
}

function closeRail() {
  const rail = document.querySelector('#system-rail');
  const toggle = document.querySelector('#system-toggle');
  if (!rail || !toggle) return;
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
  const frame = document.querySelector('#map-frame');
  frame.classList.remove('is-recentered');
  void frame.offsetWidth;
  frame.classList.add('is-recentered');
  showToast(ui[currentLanguage].recentered);
});

document.querySelector('#scan-map').addEventListener('click', () => {
  const frame = document.querySelector('#map-frame');
  frame.classList.remove('is-scanning');
  void frame.offsetWidth;
  frame.classList.add('is-scanning');
  showToast(ui[currentLanguage].scanned);
});

document.querySelector('#language-es').addEventListener('click', () => setLanguage('es'));
document.querySelector('#language-fi').addEventListener('click', () => setLanguage('fi'));

// Clock updates are isolated from navigation state. Helsinki's DST changes are handled by IANA time zones.
function tickClocks() { updateClocks(); }
updateClocks();
window.setInterval(tickClocks, 1000);

selectSystem('stratovarius', { announce: false, animate: false });
applyLanguage();

// Procedural starfield: no image asset required. Motion is subtle and reacts to pointer position.
const canvas = document.querySelector('#starfield');
const context = canvas.getContext('2d', { alpha: true });
const motionReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let stars = [];
let pointer = { x: 0, y: 0 };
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
  window.requestAnimationFrame(animateStarfield);
}

window.addEventListener('resize', resizeStarfield, { passive: true });
window.addEventListener('pointermove', event => {
  pointer.x = (event.clientX / window.innerWidth - .5) * -1;
  pointer.y = (event.clientY / window.innerHeight - .5) * -1;
}, { passive: true });
resizeStarfield();
if (!motionReduced) window.requestAnimationFrame(animateStarfield);

document.addEventListener('keydown', event => {
  if (event.key === 'Escape') closeRail();
});
