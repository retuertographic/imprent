/**
 * Páginas de zona (/zonas/ y /zonas/<slug>/): SEO local sin «doorway pages».
 *
 * Política (ver docs/research/seritene/README.md): pocas zonas y cada una con texto propio. No se añade una
 * zona copiando otra y cambiando el nombre; una zona nueva necesita perfiles, servicios y respuestas
 * distintos (al menos un 60 % de texto diferente). Nada de clientes concretos, cifras, plazos ni años: solo
 * los datos reales del sitio (taller de La Orotava, envío de la web, cómo mandar el logo).
 */
import { contact, type WorkCategory } from "../content";

/** «Calle Lordelos, 20, n.º 9, 38315 La Orotava» (dirección del taller, de content.ts). */
const workshop = `${contact.address.street}, ${contact.address.postalCode} ${contact.address.locality}`;
const email = contact.email;

export type ZoneLink = { label: string; href: string };

export type ZonePageData = {
  slug: string;
  /** Nombre corto (miga de pan, tarjetas del hub). */
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** Lema con el aspecto del antiguo H1. */
  slogan: [string, string];
  intro: string;
  /** Municipios para `areaServed` del JSON-LD (siempre con su nombre oficial). */
  areaServed: { type: "City" | "AdministrativeArea"; name: string }[];
  /** Resumen de la tarjeta del hub. */
  card: string;
  /** «Cómo te atendemos desde La Orotava». */
  serve: { title: string; paragraphs: string[] };
  /** «Servicios habituales para…» */
  profilesTitle: string;
  profiles: { title: string; text: string; links: ZoneLink[] }[];
  /** Consejo práctico para ese tipo de encargo. */
  tip: { title: string; text: string };
  works: WorkCategory;
  worksTitle: string;
  faqs: { q: string; a: string }[];
};

export const ZONES_PATH = "/zonas/";
export const zonePath = (zone: Pick<ZonePageData, "slug">) => `${ZONES_PATH}${zone.slug}/`;

export const laLaguna: ZonePageData = {
  slug: "la-laguna",
  name: "La Laguna",
  metaTitle: "Textil y merchandising en La Laguna",
  metaDescription:
    "Camisetas para asociaciones, equipaciones de club y merchandising para jornadas en San Cristóbal de La Laguna. Taller en La Orotava, recogida o envío.",
  h1: "Personalización textil y merchandising en San Cristóbal de La Laguna",
  slogan: ["Camisetas de grupo,", "jornadas y clubes."],
  intro:
    "Ciudad universitaria, con mucha vida asociativa y deportiva. Si preparas las camisetas de una promoción, la equipación de un club o el material de unas jornadas en La Laguna, lo producimos en nuestro taller de La Orotava y lo coordinamos contigo por WhatsApp o correo.",
  areaServed: [{ type: "City", name: "San Cristóbal de La Laguna" }],
  card: "Asociaciones de estudiantes, clubes deportivos y jornadas: camisetas de grupo, equipaciones y material para eventos.",
  serve: {
    title: "De La Orotava a La Laguna, sin que tengas que desplazarte.",
    paragraphs: [
      "La mayoría de encargos de grupo empiezan con una lista de tallas que cambia varias veces. Por eso no necesitas venir al taller para empezar: nos mandas el diseño y una primera estimación de unidades, te preparamos una prueba y ajustamos tallas y cantidades antes de producir.",
      "Cuando el pedido está listo, eliges: lo recoges en La Orotava o lo enviamos a la dirección que nos indiques en La Laguna, ya sea un local, una facultad o un domicilio.",
    ],
  },
  profilesTitle: "Servicios habituales para colectivos y clubes de La Laguna",
  profiles: [
    {
      title: "Promociones, asociaciones y colectivos",
      text: "Camisetas y sudaderas con el nombre del grupo, viajes de fin de curso o actos de graduación. El fullprint permite diseños a todo color sin límite de tintas.",
      links: [
        { label: "Camisetas", href: "/ropa/camisetas/" },
        { label: "Sudaderas", href: "/ropa/sudaderas/" },
        { label: "Fullprint", href: "/fullprint/" },
      ],
    },
    {
      title: "Clubes y escuelas deportivas",
      text: "Equipaciones con dorsal y patrocinadores, ropa de entrenamiento y medallas o trofeos para el final de temporada.",
      links: [
        { label: "Ropa deportiva", href: "/ropa/deporte/" },
        { label: "Medallas personalizadas", href: "/merchandising/medallas-personalizadas/" },
        { label: "Equipaciones deportivas", href: "/equipaciones-deportivas/" },
      ],
    },
    {
      title: "Jornadas, congresos y actos",
      text: "Acreditaciones con lanyard, bolsas y libretas para los asistentes y un roll-up para la mesa de registro.",
      links: [
        { label: "Lanyards", href: "/fullprint/lanyards/" },
        { label: "Libretas", href: "/merchandising/libretas/" },
        { label: "Roll-ups", href: "/soportes-publicitarios/coleccion/rollups/" },
      ],
    },
  ],
  tip: {
    title: "Antes de pedir para un grupo",
    text: "Nombra a una persona que reúna las tallas y los nombres de todo el grupo en una sola lista. Así revisamos el pedido de una vez y evitamos rehacer prendas por cambios de última hora.",
  },
  works: "eventos",
  worksTitle: "Trofeos, pulseras y recuerdos de nuestro taller.",
  faqs: [
    {
      q: "¿Hacéis envío a La Laguna?",
      a: "Sí. El envío a domicilio de la web cuesta 6 € por pedido y es gratuito a partir de 199 € (importes sin IGIC). Indícanos la dirección exacta en La Laguna al hacer el pedido.",
    },
    {
      q: "¿Puedo recoger el pedido en el taller?",
      a: `Claro. Nuestro taller está en ${workshop}. Te avisamos cuando esté listo y acordamos contigo la recogida.`,
    },
    {
      q: "¿Cómo os envío el logo o el diseño del grupo?",
      a: `Por WhatsApp o por email a ${email}, en PNG, PDF, AI o SVG. Si solo tienes una idea o un boceto, cuéntanosla y te decimos qué hace falta.`,
    },
  ],
};

export const santaCruz: ZonePageData = {
  slug: "santa-cruz-de-tenerife",
  name: "Santa Cruz de Tenerife",
  metaTitle: "Textil y merchandising en Santa Cruz de Tenerife",
  metaDescription:
    "Uniformes, rotulación de comercios, soportes para ferias y regalos de empresa en Santa Cruz de Tenerife. Taller propio en La Orotava, recogida o envío.",
  h1: "Personalización textil y merchandising en Santa Cruz de Tenerife",
  slogan: ["Tu empresa, tu comercio,", "tu evento."],
  intro:
    "En la capital conviven oficinas, comercios de calle y una agenda de ferias y eventos casi continua. Preparamos la imagen de tu equipo, de tu escaparate o de tu stand en nuestro taller de La Orotava, con asesoramiento antes de producir.",
  areaServed: [{ type: "City", name: "Santa Cruz de Tenerife" }],
  card: "Empresas, comercios y eventos de la capital: uniformes, rotulación, soportes para ferias y regalos corporativos.",
  serve: {
    title: "Pensado para quien no tiene tiempo de ir y venir.",
    paragraphs: [
      "Si diriges un negocio en Santa Cruz, lo práctico es resolverlo todo a distancia: nos escribes, te enviamos el presupuesto y una prueba del marcaje, y solo producimos cuando das el visto bueno.",
      "La entrega puede ser en tu oficina o tu tienda con el envío a domicilio de la web. Si prefieres verlo en persona antes de llevártelo, también puedes pasar a recogerlo por el taller.",
    ],
  },
  profilesTitle: "Servicios habituales para empresas y comercios de Santa Cruz",
  profiles: [
    {
      title: "Oficinas y equipos de empresa",
      text: "Polos y camisetas con el logo bordado o impreso, tarjetas de visita y detalles para clientes o para el equipo.",
      links: [
        { label: "Polos", href: "/ropa/polos/" },
        { label: "Tarjetas de visita", href: "/imprenta/tarjetas-de-visita/" },
        { label: "Bordado de logo", href: "/bordado/" },
      ],
    },
    {
      title: "Comercios y locales a pie de calle",
      text: "Lonas para la fachada, vinilos y cartelería que mantengan la misma imagen que el resto de tu marca.",
      links: [
        { label: "Rotulación y cartelería", href: "/rotulacion/" },
        { label: "Lona impresa", href: "/soportes-publicitarios/lona-impresa/" },
        { label: "Vinilo para escaparates", href: "/vinilo-escaparates/" },
      ],
    },
    {
      title: "Ferias, presentaciones y fiestas",
      text: "Carpas, photocalls y banderas para un stand, y camisetas a todo color para grupos y comparsas en temporada de fiestas.",
      links: [
        { label: "Carpas", href: "/soportes-publicitarios/coleccion/carpas/" },
        { label: "Photocalls", href: "/soportes-publicitarios/coleccion/photocalls/" },
        { label: "Soportes publicitarios", href: "/soportes-publicitarios/" },
      ],
    },
  ],
  tip: {
    title: "Para un stand o un escaparate",
    text: "Mide el espacio antes de pedir presupuesto y mándanos una foto del lugar. Con las medidas reales te recomendamos el tamaño del soporte y evitamos que la pieza quede corta o tape algo importante.",
  },
  works: "soportes",
  worksTitle: "Lonas, roll-ups y banderines que ya hemos producido.",
  faqs: [
    {
      q: "¿Enviáis pedidos a Santa Cruz de Tenerife?",
      a: "Sí, a oficinas, tiendas o domicilios. El envío de la web son 6 € y no se cobra en pedidos desde 199 € (sin IGIC). Dinos el horario en que hay alguien para recibirlo.",
    },
    {
      q: "¿Puedo pasar a recoger mi encargo?",
      a: `Sí, en nuestro taller de ${workshop}. Cuando esté terminado te escribimos para concretar el momento.`,
    },
    {
      q: "¿Qué formato necesitáis para el logo de mi empresa?",
      a: `El de mayor calidad que tengas, mejor vectorial: PDF, AI o SVG; también PNG. Mándalo por WhatsApp o a ${email} y revisamos si sirve para la técnica elegida.`,
    },
  ],
};

export const adeje: ZonePageData = {
  slug: "adeje",
  name: "Adeje y el sur",
  metaTitle: "Textil y merchandising en Adeje y el sur",
  metaDescription:
    "Uniformes y delantales para hostelería, ropa para actividades turísticas y banderas de playa en Adeje, Costa Adeje, Arona y Los Cristianos. Envío o recogida.",
  h1: "Personalización textil y merchandising en Adeje y el sur de Tenerife",
  slogan: ["Uniformes que aguantan", "la temporada."],
  intro:
    "En Adeje, Costa Adeje, Arona y Los Cristianos buena parte de la actividad gira en torno al turismo: restaurantes, hoteles, beach clubs y empresas de excursiones o deportes náuticos. Para esos negocios preparamos uniformes, delantales y material visible desde nuestro taller de La Orotava.",
  areaServed: [
    { type: "City", name: "Adeje" },
    { type: "City", name: "Arona" },
  ],
  card: "Hostelería y turismo de Adeje, Costa Adeje, Arona y Los Cristianos: uniformes, delantales y material para actividades.",
  serve: {
    title: "Del norte al sur, con el envío resuelto.",
    paragraphs: [
      "El taller está en el norte de la isla, así que para la mayoría de negocios del sur lo cómodo es el envío a domicilio: lo recibes en el restaurante, el hotel o el punto de salida de tus excursiones.",
      "Si en algún momento subes al norte, puedes recogerlo en La Orotava. En cualquier caso, la prueba del diseño la revisas desde el móvil antes de que empecemos a producir.",
    ],
  },
  profilesTitle: "Servicios habituales para hostelería y turismo del sur",
  profiles: [
    {
      title: "Restaurantes, bares y beach clubs",
      text: "Delantales, mandiles y polos para sala y cocina, con un marcaje que soporte lavados frecuentes.",
      links: [
        { label: "Delantales fullprint", href: "/fullprint/coleccion/delantales/" },
        { label: "Ropa laboral", href: "/ropa/laboral/" },
        { label: "Polos", href: "/ropa/polos/" },
      ],
    },
    {
      title: "Hoteles, apartamentos y animación",
      text: "Camisetas para el equipo de animación, gorras para el exterior y toallas de microfibra con tu marca.",
      links: [
        { label: "Camisetas", href: "/ropa/camisetas/" },
        { label: "Gorras", href: "/merchandising/gorras/" },
        { label: "Toallas fullprint", href: "/fullprint/coleccion/toallas/" },
      ],
    },
    {
      title: "Excursiones, escuelas náuticas y pruebas deportivas",
      text: "Ropa técnica para monitores y banderas vela o gota que se vean desde lejos en el punto de encuentro o en la meta.",
      links: [
        { label: "Ropa fullprint", href: "/fullprint/coleccion/ropa/" },
        { label: "Banderas", href: "/soportes-publicitarios/coleccion/banderas/" },
        { label: "Equipaciones deportivas", href: "/equipaciones-deportivas/" },
      ],
    },
  ],
  tip: {
    title: "Si tu clientela habla varios idiomas",
    text: "En prendas y banderas, cuanto menos texto, mejor: un logo claro y una palabra que se entienda en cualquier idioma funcionan mejor que una frase larga. Te ayudamos a simplificar el diseño si hace falta.",
  },
  works: "textil",
  worksTitle: "Delantales, sudaderas y camisetas hechas en el taller.",
  faqs: [
    {
      q: "¿Llegáis con envío a Adeje, Arona o Los Cristianos?",
      a: "Sí, a todo el sur. El envío a domicilio de la web tiene un coste de 6 € por pedido y pasa a ser gratis desde 199 € (sin IGIC). Indícanos municipio y dirección de entrega.",
    },
    {
      q: "¿Se puede recoger el pedido en persona?",
      a: `Sí, siempre en nuestro taller: ${workshop}. Te confirmamos por WhatsApp cuándo puedes pasar.`,
    },
    {
      q: "¿Cómo os hago llegar el logo del restaurante o del hotel?",
      a: `Envíanoslo por WhatsApp o al correo ${email}. Sirven PNG, PDF, AI o SVG; si es una foto de la carta o del rótulo, dinos y vemos si se puede aprovechar o hay que redibujarlo.`,
    },
  ],
};

export const puertoDeLaCruz: ZonePageData = {
  slug: "puerto-de-la-cruz",
  name: "Puerto de la Cruz y el norte",
  metaTitle: "Textil y merchandising en Puerto de la Cruz",
  metaDescription:
    "Merchandising para comercios, ropa de trabajo y camisetas para fiestas en Puerto de la Cruz, Los Realejos y La Orotava. Recogida en nuestro taller o envío.",
  h1: "Personalización textil y merchandising en Puerto de la Cruz y el norte de Tenerife",
  slogan: ["El taller,", "en tu mismo valle."],
  intro:
    "Si tu negocio o tu colectivo está en Puerto de la Cruz, Los Realejos o en la propia La Orotava, tienes el taller al lado. Es la zona donde más fácil resulta acercarse a comentar el diseño o recoger el pedido.",
  areaServed: [
    { type: "City", name: "Puerto de la Cruz" },
    { type: "City", name: "Los Realejos" },
    { type: "City", name: "La Orotava" },
  ],
  card: "Comercios, hostelería y fiestas de Puerto de la Cruz, Los Realejos y La Orotava, con el taller a mano para recoger.",
  serve: {
    title: "Cerca del taller: recogida fácil, o envío si lo prefieres.",
    paragraphs: [
      `Estamos en ${workshop}. Para la gente del valle, lo habitual es recoger aquí el encargo; antes te escribimos para quedar.`,
      "Si no puedes acercarte, el envío a domicilio funciona igual que en el resto de la isla. Y si tienes dudas sobre un tejido o un acabado, cuéntanoslo antes de pedir y lo vemos contigo.",
    ],
  },
  profilesTitle: "Servicios habituales para negocios y colectivos del norte",
  profiles: [
    {
      title: "Tiendas y comercios con visitantes",
      text: "Llaveros, bolsas de tela y tazas con tu marca o con un diseño propio para vender o regalar.",
      links: [
        { label: "Llaveros", href: "/merchandising/llaveros/" },
        { label: "Bolsas textiles", href: "/merchandising/bolsas/" },
        { label: "Tazas", href: "/merchandising/tazas/" },
      ],
    },
    {
      title: "Cafeterías, guachinches y negocios de barrio",
      text: "Mandiles y ropa de trabajo con el logo, más flyers para dar a conocer una apertura o una oferta.",
      links: [
        { label: "Mandil corto fullprint", href: "/fullprint/mandil-corto/" },
        { label: "Ropa laboral", href: "/ropa/laboral/" },
        { label: "Flyers", href: "/imprenta/flyers/" },
      ],
    },
    {
      title: "Fiestas, romerías, peñas y clubes",
      text: "Camisetas para el grupo, pulseras textiles, vasos reutilizables y trofeos para concursos y torneos.",
      links: [
        { label: "Textil personalizado", href: "/textil-personalizado/" },
        { label: "Pulseras fullprint", href: "/fullprint/pulseras/" },
        { label: "Vasos", href: "/eventos/vasos/" },
      ],
    },
  ],
  tip: {
    title: "Ventaja de estar cerca",
    text: "Si dudas entre dos prendas o dos acabados, pregúntanos si podemos enseñarte una muestra cuando pases por el taller. Tocar un tejido o comparar dos técnicas en mano suele aclarar más que cualquier foto.",
  },
  works: "merchandising",
  worksTitle: "Llaveros, lanyards y detalles salidos del taller.",
  faqs: [
    {
      q: "¿También hacéis envío a Puerto de la Cruz o Los Realejos?",
      a: "Sí. Aunque estamos muy cerca, puedes pedirlo con envío a domicilio: 6 € por pedido, gratis desde 199 € (importes sin IGIC).",
    },
    {
      q: "¿Dónde recojo el pedido?",
      a: `En el taller de Seritene, ${workshop}. Escríbenos antes por WhatsApp y te decimos cuándo pasar.`,
    },
    {
      q: "¿Puedo llevaros el logo en persona?",
      a: `Mejor en archivo: mándalo por WhatsApp o a ${email} en PNG, PDF, AI o SVG. Si lo tienes solo impreso en papel o en un rótulo, tráenoslo o envíanos una foto y vemos cómo recuperarlo.`,
    },
  ],
};

/** Orden del hub y del mapa web. */
export const zonePages: ZonePageData[] = [santaCruz, laLaguna, puertoDeLaCruz, adeje];

export const findZone = (slug: string) => zonePages.find((zone) => zone.slug === slug);

/** Hub /zonas/ */
export const zonesHub = {
  metaTitle: "Zonas de servicio en Tenerife y Canarias",
  metaDescription:
    "Desde nuestro taller de La Orotava personalizamos textil, merchandising y soportes para toda Tenerife y enviamos al resto de Canarias. Recogida o envío.",
  h1: "Personalización textil y publicidad en toda Tenerife y Canarias",
  slogan: ["Un taller en La Orotava.", "Pedidos en todas las islas."],
  intro:
    "Producimos en nuestro taller de La Orotava y atendemos a empresas, clubes, asociaciones y particulares de toda Tenerife. Al resto de Canarias llegamos con envío. Estas son las zonas de la isla donde más se nota la diferencia entre unos encargos y otros.",
  steps: [
    { title: "Nos cuentas tu idea", text: "Por WhatsApp, correo o el formulario de contacto, con tu logo si ya lo tienes." },
    { title: "Revisas una prueba", text: "Te enviamos el presupuesto y una prueba del diseño antes de producir." },
    { title: "Recoges o te lo enviamos", text: "Recogida en La Orotava o envío a domicilio: 6 €, gratis desde 199 € (sin IGIC)." },
  ],
  restOfTenerife:
    "¿Tu municipio no tiene página propia? Icod de los Vinos, Güímar, Granadilla, Candelaria o cualquier otro: trabajamos igual con toda la isla, con recogida en el taller o envío a domicilio.",
  islands: {
    title: "Pedidos desde otras islas",
    text: "Si estás en Gran Canaria, Lanzarote, Fuerteventura, La Palma, La Gomera, El Hierro o La Graciosa, todo el proceso se hace a distancia: nos mandas el logo, revisas la prueba y recibes el pedido en casa o en tu negocio. El envío a domicilio de la web cuesta 6 € y es gratis desde 199 € (importes sin IGIC). Indícanos isla, municipio y fecha en el primer mensaje para confirmar la entrega.",
    islands: ["Gran Canaria", "Lanzarote", "Fuerteventura", "La Palma", "La Gomera", "El Hierro", "La Graciosa"],
  },
};
