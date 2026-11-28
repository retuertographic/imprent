/** Contenidos de las páginas de servicio (/textil-personalizado/, /rotulacion/, …). */
import { whatsappLinks, type WorkCategory } from "../content";

export type ServiceLink = { label: string; href: string };

/** Bloque de contenido visible (qué es, cuándo elegirla, cómo pedir…). */
export type ServiceSection = {
  eyebrow?: string;
  title: string;
  paragraphs?: string[];
  list?: string[];
  /** La lista es una secuencia de pasos (se pinta numerada). */
  ordered?: boolean;
  links?: ServiceLink[];
};

/** Comparativa breve con otras técnicas u opciones (tabla de tres columnas). */
export type ServiceComparison = {
  eyebrow?: string;
  title: string;
  intro?: string;
  headers: [string, string, string];
  rows: [string, string, string][];
  /** Fila de la opción de la página (se destaca). */
  highlight?: number;
  links?: ServiceLink[];
};

/** Llamada final con el mensaje de WhatsApp prellenado de la página y el correo. */
export type ServiceCta = { title: string; text: string; whatsapp: string; mailSubject: string; mailBody: string };

export type ServicePageData = {
  path: string;
  crumb: string;
  /** Miga intermedia (p. ej. Rotulación › Rotulación de vehículos). */
  parent?: ServiceLink;
  metaTitle: string;
  metaDescription: string;
  /** H1 descriptivo con la palabra clave (se muestra con el aspecto del antetítulo). */
  h1: string;
  /** Lema: se muestra con el aspecto del antiguo H1, como párrafo. */
  title: [string, string];
  intro: string;
  dark?: boolean;
  image: { src: string; alt: string; productMockup?: boolean; width?: number; height?: number };
  tags: string[];
  storyEyebrow?: string;
  storyCta?: ServiceLink;
  story?: { title: string; text: string }[];
  /** Bloques de contenido visibles, tras las etiquetas. */
  sections?: ServiceSection[];
  comparison?: ServiceComparison;
  techniques?: boolean;
  faqs: { q: string; a: string }[];
  related: ServiceLink[];
  /** Categoría del bloque «Trabajos reales» (solo si hay fotos reales de esa categoría). */
  works?: WorkCategory;
  worksTitle?: string;
  /** Con CTA: el botón de la cabecera abre WhatsApp y se añade un bloque final de contacto. */
  cta?: ServiceCta;
  /** Añade el JSON-LD propio de la página (BreadcrumbList y FAQPage con las preguntas visibles). */
  schema?: boolean;
  /** Buscador: nombre del acceso directo (por defecto, el H1) y palabras clave extra. */
  searchName?: string;
  searchKeywords?: string;
};

const related = {
  textil: { label: "Textil personalizado", href: "/textil-personalizado/" },
  fullprint: { label: "Camisetas fullprint y sublimación", href: "/fullprint/" },
  merch: { label: "Merchandising y regalos personalizados", href: "/merchandising/" },
  rotulacion: { label: "Rotulación, lonas y cartelería", href: "/rotulacion/" },
  serigrafia: { label: "Serigrafía textil", href: "/serigrafia/" },
  bordado: { label: "Bordado personalizado", href: "/bordado/" },
  dtf: { label: "Impresión DTF en prendas", href: "/dtf/" },
  vehiculos: { label: "Rotulación de vehículos y furgonetas", href: "/rotulacion-vehiculos/" },
  escaparates: { label: "Vinilo para escaparates", href: "/vinilo-escaparates/" },
  equipaciones: { label: "Equipaciones deportivas personalizadas", href: "/equipaciones-deportivas/" },
};

const contactCta = { label: "Cuéntanos tu idea", href: "/contacto/" };
const mockupAlt = "Mockups ilustrativos de prendas personalizadas";

export const textilPage: ServicePageData = {
  path: "/textil-personalizado/",
  works: "textil",
  crumb: "Textil personalizado",
  metaTitle: "Textil personalizado en Tenerife",
  metaDescription:
    "Camisetas, polos, sudaderas y ropa de trabajo con la personalidad de tu empresa, equipo o evento. En Seritene te acompañamos desde la elección de la prenda hasta el acabado.",
  h1: "Textil personalizado en Tenerife",
  title: ["No es solo ropa.", "Es tu identidad."],
  intro:
    "Camisetas, polos, sudaderas y ropa de trabajo con la personalidad de tu empresa, equipo o evento. En Seritene te acompañamos desde la elección de la prenda hasta el acabado.",
  image: { src: "/seritene-hero-textile.webp", alt: mockupAlt },
  tags: ["Camisetas", "Polos", "Sudaderas", "Ropa laboral", "Gorras", "Bolsas textiles"],
  storyEyebrow: "TEXTIL PERSONALIZADO EN TENERIFE",
  storyCta: { label: "Ver ropa personalizada", href: "/ropa/" },
  story: [
    {
      title: "Una prenda para cada propósito.",
      text: "Un uniforme que se usa todos los días no necesita lo mismo que una camiseta para un evento. Te ayudamos a elegir el tejido, el corte y el gramaje teniendo en cuenta el uso, el presupuesto y el diseño.",
    },
    {
      title: "El acabado también habla de ti.",
      text: "Trabajamos con serigrafía, DTF, bordado, vinilo textil y sublimación. Revisamos la composición y la zona de personalización para recomendar una técnica adecuada a cada prenda.",
    },
    {
      title: "De Tenerife a tu equipo.",
      text: "Trabajamos con empresas, clubes, asociaciones y particulares de Tenerife y Canarias. Reúne cantidades, tallas y colores y cuéntanos dónde y cuándo necesitas el pedido para valorar su producción y entrega.",
    },
  ],
  techniques: true,
  faqs: [
    {
      q: "¿Qué necesito para pedir presupuesto?",
      a: "El tipo de prenda, las unidades, los colores y tallas, tu diseño y las zonas de marcaje. Si aún no lo tienes claro, cuéntanos el uso que le vas a dar y te asesoramos.",
    },
    {
      q: "¿Puedo personalizar pecho, espalda y mangas?",
      a: "Sí. Cada zona se valora por separado según el tamaño y la técnica. Confirmamos antes la superficie disponible en la prenda elegida.",
    },
    {
      q: "¿Hay una cantidad mínima?",
      a: "Depende de la prenda y de la técnica. Cuéntanos cuántas unidades necesitas y valoramos la opción. El configurador de ejemplo permite probar de 1 a 1.000 unidades.",
    },
  ],
  related: [related.serigrafia, related.bordado, related.dtf, related.fullprint, related.merch, related.rotulacion],
};

export const rotulacionPage: ServicePageData = {
  path: "/rotulacion/",
  works: "soportes",
  crumb: "Rotulación, lonas y cartelería",
  metaTitle: "Rotulación, lonas y cartelería en Tenerife",
  metaDescription:
    "Rotulación de vehículos, vinilos para escaparates, lonas, banderas y cartelería en Tenerife para que tu negocio o evento gane presencia con una imagen coherente.",
  h1: "Rotulación de vehículos, escaparates y lonas en Tenerife",
  title: ["Que te vean.", "Que te recuerden."],
  intro:
    "Soportes para que tu negocio o evento gane presencia: rotulación de vehículos, vinilos para escaparates, lonas, banderas y cartelería con una imagen coherente.",
  dark: true,
  image: { src: "/seritene-hero-dark.webp", alt: mockupAlt },
  tags: ["Vehículos", "Escaparates", "Lonas", "Banderas", "Vinilos", "Cartelería", "Expositores"],
  storyEyebrow: "ROTULACIÓN, LONAS Y CARTELERÍA EN TENERIFE",
  storyCta: contactCta,
  story: [
    {
      title: "Rotulación de vehículos.",
      text: "Tu furgoneta o tu coche de empresa también es publicidad: se mueve contigo y lo ven cada día. Cuéntanos el modelo, las zonas que quieres rotular y si ya tienes el diseño. Revisamos la superficie y preparamos una propuesta que respete las formas del vehículo y se lea en movimiento.",
    },
    {
      title: "Escaparates y vinilo.",
      text: "El escaparate es lo primero que ve quien pasa por delante. Con vinilo puedes mostrar tu logo, el horario, una promoción o una decoración de temporada. Indícanos las medidas del cristal y qué quieres comunicar, y valoramos el vinilo y la colocación más adecuados.",
    },
    {
      title: "Lonas para fachadas, vallas y eventos.",
      text: "Una lona impresa funciona en fachadas, vallas, ferias y eventos al aire libre. Puedes calcular el precio de una lona con ollados a tu medida en la sección de soportes publicitarios o pedirnos ayuda para elegir el formato.",
    },
    {
      title: "Rótulos y cartelería para tu negocio.",
      text: "Rótulos para el local, carteles y señalética interior. Antes de producir revisamos la medida, la distancia de lectura y el lugar de colocación para que el mensaje se entienda.",
    },
    {
      title: "La medida empieza por el lugar.",
      text: "Cuéntanos dónde se colocará la pieza, las dimensiones disponibles y si estará en interior o exterior. Con esos datos valoramos material, formato y acabado.",
    },
    {
      title: "Legible a la distancia correcta.",
      text: "Adaptamos la composición al soporte: un cartel visto de cerca y una lona no se diseñan igual. Jerarquía, contraste y tamaño de letra ayudan a que el mensaje se entienda.",
    },
    {
      title: "Parte de una identidad completa.",
      text: "La señalética, el textil del equipo y el material promocional pueden compartir una misma línea visual. Así tu marca se reconoce en distintos soportes.",
    },
  ],
  faqs: [
    {
      q: "¿Qué medidas tengo que enviar?",
      a: "Ancho y alto de la superficie y, si puedes, una foto del lugar. Indica también si necesitas orientación sobre colocación.",
    },
    {
      q: "¿Qué necesitáis para rotular un vehículo?",
      a: "El modelo del vehículo, las zonas que quieres rotular (laterales, trasera, capó…) y fotos de cada lado. Si ya tienes logo o diseño, envíalo también y lo adaptamos a las formas del vehículo.",
    },
    {
      q: "¿Puedo encargar solo el diseño o la impresión?",
      a: "Cuéntanos qué parte tienes resuelta y qué necesitas. Revisaremos los archivos antes de valorar el trabajo.",
    },
  ],
  related: [related.vehiculos, related.escaparates, related.textil, related.fullprint, related.merch],
};

export const disenoPage: ServicePageData = {
  path: "/diseno-grafico/",
  crumb: "Diseño gráfico e identidad visual",
  metaTitle: "Diseño gráfico e identidad visual en Tenerife",
  metaDescription:
    "Damos forma a la identidad visual de tu proyecto y la adaptamos para que funcione sobre prendas, productos y soportes publicitarios.",
  h1: "Diseño gráfico e identidad visual en Tenerife",
  title: ["Una idea clara.", "Una marca propia."],
  intro:
    "Damos forma a la identidad visual de tu proyecto y la adaptamos para que funcione sobre prendas, productos y soportes publicitarios.",
  image: { src: "/seritene-hero-textile.webp", alt: mockupAlt },
  tags: ["Identidad visual", "Adaptación de logotipos", "Diseño textil", "Artes para impresión"],
  storyEyebrow: "DISEÑO GRÁFICO E IDENTIDAD VISUAL EN TENERIFE",
  storyCta: contactCta,
  story: [
    {
      title: "Del concepto al soporte.",
      text: "El punto de partida es entender qué representa tu marca y dónde se verá. Diseñamos teniendo en cuenta la aplicación final, no solo la pantalla.",
    },
    {
      title: "Archivos preparados para producir.",
      text: "Revisamos resolución, proporciones y colores. Si dispones de tu logo en formato vectorial, envíalo para conservar la mejor definición posible.",
    },
    {
      title: "Revisar antes de imprimir.",
      text: "Concretamos la propuesta, las ubicaciones y los tamaños antes de pasar a producción. El diseño gráfico se valora según el alcance del trabajo.",
    },
  ],
  faqs: [
    {
      q: "¿En qué formato envío mi logo?",
      a: "Preferimos PDF vectorial, SVG, AI o EPS. Si solo tienes una imagen, envíanos la de mayor resolución para revisarla.",
    },
    {
      q: "¿El diseño está incluido en el marcaje?",
      a: "No debe darse por incluido. Su coste depende de si el archivo está listo para imprimir o requiere creación y adaptación.",
    },
  ],
  related: [related.textil, related.fullprint, related.merch],
};

export const banderasPage: ServicePageData = {
  path: "/banderas-rollups/",
  works: "soportes",
  crumb: "Soportes publicitarios personalizados",
  metaTitle: "Soportes publicitarios personalizados en Tenerife",
  metaDescription:
    "Banderas y roll-ups personalizados para tu negocio, feria o evento en Tenerife y Canarias. Tu diseño, en un soporte que se hace notar.",
  h1: "Banderas y roll-ups personalizados en Tenerife",
  title: ["Que te vean.", "Desde lejos."],
  intro:
    "Banderas y roll-ups personalizados para tu negocio, feria o evento en Tenerife y Canarias. Tu diseño, en un soporte que se hace notar.",
  image: { src: "/mockup-banderas.webp", alt: "Bandera publicitaria personalizada de Seritene", productMockup: true },
  tags: ["Banderas publicitarias", "Roll-ups", "Ferias y eventos", "Diseño personalizado"],
  storyEyebrow: "SOPORTES PUBLICITARIOS PERSONALIZADOS EN TENERIFE",
  storyCta: contactCta,
  story: [
    {
      title: "Un formato para cada espacio.",
      text: "Cuéntanos dónde lo vas a colocar, si será en interior o exterior y qué espacio tienes. Te orientamos sobre el formato, las medidas y la base adecuados para tu proyecto.",
    },
    {
      title: "Tu mensaje, a lo grande.",
      text: "Adaptamos el logo y el diseño al soporte para que se lean con claridad. Envíanos las unidades y la fecha del evento para preparar una propuesta.",
    },
  ],
  faqs: [
    {
      q: "¿Puedo enviar mi propio diseño?",
      a: "Sí. Envíanos tu archivo y revisamos proporciones y resolución según las medidas del soporte.",
    },
    {
      q: "¿Qué datos necesitáis para presupuestar?",
      a: "El tipo de soporte, las unidades, las medidas aproximadas, el lugar de uso y la fecha. Confirmamos las opciones y los plazos en la propuesta.",
    },
  ],
  related: [related.textil, related.fullprint, related.merch],
};

/* ------------------------------------------------------------------------------------------------
 * Páginas de técnicas y servicios que no existen en seritene.com (ver docs/research/seritene/README.md).
 * Contenido sacado del propio sitio: guías del blog, páginas de servicio, FAQ, fichas (marcaje DTF,
 * tejidos fullprint, imantados) y trabajos reales. Sin precios, plazos ni mínimos que el sitio no diga.
 * ---------------------------------------------------------------------------------------------- */

const textilParent: ServiceLink = { label: "Textil personalizado", href: "/textil-personalizado/" };
const rotulacionParent: ServiceLink = { label: "Rotulación, lonas y cartelería", href: "/rotulacion/" };
const vectorFormats = "PDF vectorial, SVG, AI o EPS";
const techniquesGuide: ServiceLink = { label: "Guía: qué técnica elegir", href: "/blog/dtf-serigrafia-bordado/" };

export const serigrafiaPage: ServicePageData = {
  path: "/serigrafia/",
  crumb: "Serigrafía textil",
  parent: textilParent,
  metaTitle: "Serigrafía textil en Tenerife: camisetas y bolsas",
  metaDescription:
    "Serigrafía textil en Tenerife para series de camisetas, sudaderas y bolsas con el mismo diseño. Te asesoramos en prenda, colores y archivo. Pide presupuesto.",
  h1: "Serigrafía textil en Tenerife",
  title: ["La fuerza de la tinta.", "Prenda a prenda."],
  intro:
    "La serigrafía aplica tinta sobre el tejido mediante pantallas preparadas para tu diseño. Es una técnica pensada para series: camisetas, sudaderas o bolsas que repiten el mismo marcaje. En nuestro taller de La Orotava revisamos contigo la prenda, los colores y la cantidad para saber si es la opción que más te conviene.",
  image: { src: "/seritene-hero-textile.webp", alt: "Mockup ilustrativo de camiseta, sudadera y bolsa personalizadas" },
  tags: ["Camisetas", "Sudaderas", "Bolsas textiles", "Textil promocional", "Eventos", "Equipos"],
  sections: [
    {
      eyebrow: "QUÉ ES",
      title: "Cómo funciona la serigrafía",
      paragraphs: [
        "Antes de imprimir, el diseño se adapta al tamaño y a la zona de marcaje. Se prepara una pantalla por cada color o separación y se comprueba el registro, es decir, que las distintas partes del dibujo encajen entre sí. Después se aplica la tinta, que, igual que su fijación, debe ser compatible con la composición de la prenda.",
        "Esa preparación se hace una vez por diseño y se reparte entre todas las unidades. Por eso la cantidad y el número de colores influyen tanto en el coste por pieza.",
      ],
    },
    {
      eyebrow: "CUÁNDO ELEGIRLA",
      title: "Cuándo conviene la serigrafía",
      list: [
        "Series que repiten el mismo diseño: camisetas de un evento, prendas de un equipo o bolsas de una campaña.",
        "Diseños con colores definidos, como logotipos y textos.",
        "Prendas y bolsas cuyo tejido admita la tinta y su fijación: lo revisamos en cada referencia.",
      ],
      paragraphs: [
        "Si necesitas pocas unidades, un diseño a todo color o versiones distintas dentro del mismo pedido, puede encajar mejor la impresión DTF.",
      ],
      links: [{ label: "Impresión DTF", href: "/dtf/" }],
    },
    {
      eyebrow: "PARA QUÉ PRODUCTOS",
      title: "Qué puedes serigrafiar",
      paragraphs: [
        "Lo más habitual son camisetas, sudaderas y bolsas textiles. En el catálogo puedes comparar modelos, tallas y colores antes de pedir presupuesto. Si dudas entre dos referencias, cuéntanos el uso que les vas a dar y te orientamos sobre el tejido.",
      ],
      links: [
        { label: "Camisetas", href: "/ropa/camisetas/" },
        { label: "Sudaderas", href: "/ropa/sudaderas/" },
        { label: "Bolsas", href: "/merchandising/bolsas/" },
      ],
    },
    {
      eyebrow: "TU ARCHIVO",
      title: "Cómo preparar el archivo",
      list: [
        `Envía el logo o el diseño en vectorial (${vectorFormats}). Si solo tienes una imagen, mándanos la de mayor resolución.`,
        "Indica los colores de referencia y cuántas tintas tiene el diseño.",
        "Señala la ubicación y la medida aproximada de cada marcaje: pecho, espalda, manga…",
        "Si hay varias versiones del diseño o varios marcajes, inclúyelos desde el principio: todos cuentan en la preparación.",
      ],
    },
    {
      eyebrow: "CÓMO PEDIR",
      title: "Del mensaje a la prenda",
      ordered: true,
      list: [
        "Escríbenos con la prenda, las unidades, el reparto de tallas y colores y la fecha en la que lo necesitas.",
        "Revisamos el diseño y la prenda y te enviamos una prueba con el presupuesto.",
        "Cuando das el visto bueno, preparamos las pantallas y producimos en el taller.",
        "Te lo enviamos o pasas a recogerlo. Indícanos tu municipio o isla para concretar la entrega.",
      ],
    },
  ],
  comparison: {
    eyebrow: "COMPARATIVA",
    title: "Serigrafía, DTF, bordado o sublimación",
    intro: "No hay una técnica mejor para todo: se elige cruzando diseño, tejido, uso y cantidad.",
    headers: ["Técnica", "Encaja con", "Ten en cuenta"],
    rows: [
      ["Serigrafía", "Series con el mismo diseño y colores definidos", "La preparación de las pantallas se reparte entre las unidades"],
      ["DTF", "Diseños a todo color, pocas unidades o versiones distintas", "Rentable desde 1 unidad; revisamos tejido y superficie útil"],
      ["Bordado", "Logos con relieve en polos, sudaderas y gorras", "El detalle y el tamaño se adaptan al hilo"],
      ["Sublimación", "Diseño integral fullprint en tejidos de poliéster", "Necesita tejidos compatibles"],
    ],
    highlight: 0,
    links: [techniquesGuide, { label: "Guía: serigrafía paso a paso", href: "/blog/serigrafia-tenerife/" }],
  },
  faqs: [
    {
      q: "¿Cuántas unidades necesito para hacer serigrafía?",
      a: "Depende de la prenda, del diseño y del número de colores, así que te lo confirmamos en el presupuesto. Como la preparación se reparte entre todas las piezas, la serigrafía tiene más sentido en series; para una o pocas unidades puede encajar mejor el DTF, rentable desde 1 unidad.",
    },
    {
      q: "¿Por qué influye el número de colores en el precio?",
      a: "Porque cada color o separación necesita su propia pantalla y su ajuste de registro. Un diseño a una tinta requiere menos preparación que uno a cuatro.",
    },
    {
      q: "¿Puedo serigrafiar el pecho y la espalda?",
      a: "Sí. Cada zona se valora por separado según su tamaño y sus colores. Indícanos la ubicación y la medida aproximada de cada marcaje.",
    },
    {
      q: "¿Cómo lavo una prenda serigrafiada?",
      a: "Sigue la etiqueta de la prenda y las indicaciones del pedido. Lávala del revés, no apliques lejía ni disolventes sobre el diseño y consulta antes de exponerla a calor intenso.",
    },
  ],
  cta: {
    title: "¿Serigrafiamos tu próxima serie?",
    text: "Cuéntanos la prenda, las unidades, las tallas y los colores del diseño. Te enviamos una prueba y el presupuesto antes de producir.",
    whatsapp: whatsappLinks.serigrafia,
    mailSubject: "Presupuesto de serigrafía textil",
    mailBody: "Hola Seritene,\n\nquiero presupuesto de serigrafía textil.\nPrenda:\nUnidades y tallas:\nColores del diseño:\nZona del marcaje:\n\nAdjunto mi diseño.",
  },
  schema: true,
  searchKeywords: "serigrafia serigrafiado serigrafiar pantalla tinta tintas camisetas sudaderas bolsas series",
  related: [related.textil, related.bordado, related.dtf, related.fullprint],
};

export const bordadoPage: ServicePageData = {
  path: "/bordado/",
  crumb: "Bordado personalizado",
  parent: textilParent,
  metaTitle: "Bordado personalizado en Tenerife: polos y gorras",
  metaDescription:
    "Bordado de logos en polos, sudaderas, gorras y ropa de trabajo en Tenerife. Adaptamos tu diseño al hilo y a la prenda. Escríbenos y te preparamos presupuesto.",
  h1: "Bordado personalizado en Tenerife",
  title: ["Identidad", "que se siente."],
  intro:
    "El bordado reproduce tu logo con hilo y le da relieve y textura. Es un acabado propio de polos de atención al público, sudaderas, gorras y ropa de trabajo. Adaptamos el dibujo y el tamaño a cada prenda para que el resultado se lea bien.",
  dark: true,
  image: { src: "/seritene-hero-dark.webp", alt: "Mockup ilustrativo de camiseta, bolsa y artículos con un logotipo" },
  tags: ["Polos", "Sudaderas", "Gorras", "Ropa laboral", "Hostelería", "Uniformes"],
  sections: [
    {
      eyebrow: "QUÉ ES",
      title: "Qué aporta el bordado",
      paragraphs: [
        "En lugar de tinta, el diseño se forma con puntadas de hilo sobre el tejido. El resultado tiene volumen y una textura que se nota al tacto, por eso encaja tan bien en uniformes y prendas de imagen corporativa.",
        "Ese mismo relieve marca sus límites: el detalle mínimo y el tamaño del logo deben adaptarse al hilo, y no todo dibujo se reproduce igual que en impresión.",
      ],
    },
    {
      eyebrow: "CUÁNDO ELEGIRLO",
      title: "Cuándo conviene bordar",
      list: [
        "Logotipos sencillos que van en zonas pequeñas, como el pecho o el frontal de una gorra.",
        "Prendas de uso diario para tu equipo: atención al público, hostelería o ropa laboral.",
        "Cuando buscas un acabado con textura en lugar de un estampado plano.",
      ],
      paragraphs: ["Para gráficos grandes, ilustraciones a todo color o degradados, suele funcionar mejor una técnica de impresión."],
      links: [
        { label: "Impresión DTF", href: "/dtf/" },
        { label: "Serigrafía", href: "/serigrafia/" },
      ],
    },
    {
      eyebrow: "PARA QUÉ PRODUCTOS",
      title: "Polos, sudaderas, gorras y prendas de trabajo",
      paragraphs: [
        "Bordamos prendas adecuadas por tejido. La composición y las capas de cada referencia condicionan el resultado, así que la revisamos antes de confirmar. En gorras, la ubicación habitual es el frontal.",
      ],
      links: [
        { label: "Polos", href: "/ropa/polos/" },
        { label: "Sudaderas", href: "/ropa/sudaderas/" },
        { label: "Gorras", href: "/merchandising/gorras/" },
        { label: "Ropa laboral", href: "/ropa/laboral/" },
      ],
    },
    {
      eyebrow: "TU ARCHIVO",
      title: "Cómo preparar tu logo para bordar",
      list: [
        `Envíanos el logo en vectorial (${vectorFormats}) o, si no lo tienes, la imagen de mayor calidad disponible.`,
        "Indica la prenda, el color del tejido y la zona: pecho, manga, espalda o frontal de la gorra.",
        "Dinos el tamaño aproximado que imaginas: te avisamos si los textos y detalles pequeños no se van a leer en hilo.",
        "Señala los colores de referencia del logo.",
      ],
      paragraphs: ["Si hay que adaptar el diseño al bordado, lo valoramos en el presupuesto antes de producir."],
    },
    {
      eyebrow: "CÓMO PEDIR",
      title: "Del logo a la prenda bordada",
      ordered: true,
      list: [
        "Cuéntanos qué prendas quieres, cuántas unidades y el reparto de tallas y colores.",
        "Revisamos el logo y la ubicación y te enviamos una prueba con el presupuesto.",
        "Con tu visto bueno, lo bordamos en el taller.",
        "Te lo enviamos o pasas a recogerlo.",
      ],
    },
  ],
  comparison: {
    eyebrow: "COMPARATIVA",
    title: "Bordado frente a otras técnicas",
    headers: ["Acabado", "Encaja con", "Ten en cuenta"],
    rows: [
      ["Bordado", "Logos en polos, sudaderas, gorras y uniformes", "Relieve y textura; el detalle mínimo depende del hilo"],
      ["DTF", "Diseños a todo color en distintas zonas y tamaños", "Acabado impreso, sin relieve; rentable desde 1 unidad"],
      ["Serigrafía", "Series con el mismo diseño y colores definidos", "La preparación se reparte entre las unidades"],
      ["Vinilo de corte", "Textos, números y formas sencillas", "Los detalles muy pequeños requieren otra técnica"],
    ],
    highlight: 0,
    links: [techniquesGuide],
  },
  faqs: [
    {
      q: "¿Se puede bordar cualquier logo?",
      a: "Depende del diseño. Los textos muy pequeños, las líneas finas y los degradados pierden detalle en hilo. Revisamos tu archivo y te proponemos el tamaño o los ajustes necesarios antes de producir.",
    },
    {
      q: "¿Hay un mínimo de unidades para bordar?",
      a: "Depende de la prenda y del diseño, así que te lo confirmamos en el presupuesto. Cuéntanos cuántas unidades necesitas y valoramos la opción.",
    },
    {
      q: "¿Qué prendas se pueden bordar?",
      a: "Polos, sudaderas, gorras y prendas de trabajo adecuadas por tejido. La composición y las capas de la prenda condicionan el resultado, así que revisamos cada referencia antes de confirmar.",
    },
    {
      q: "¿Cómo se cuida una prenda bordada?",
      a: "Sigue la etiqueta y las indicaciones del pedido: una prenda bordada puede necesitar cuidados distintos a una impresa. Lávala del revés, evita el roce con cremalleras abiertas y no apliques lejía ni disolventes sobre el bordado.",
    },
  ],
  cta: {
    title: "¿Bordamos el logo de tu equipo?",
    text: "Envíanos tu logo y dinos en qué prendas y en qué zona lo quieres. Te enviamos una prueba y el presupuesto antes de producir.",
    whatsapp: whatsappLinks.bordado,
    mailSubject: "Presupuesto de bordado",
    mailBody: "Hola Seritene,\n\nquiero bordar mi logo.\nPrenda:\nUnidades y tallas:\nZona del bordado:\n\nAdjunto el logo.",
  },
  schema: true,
  searchKeywords: "bordado bordados bordar bordada hilo relieve polos gorras uniformes",
  related: [related.textil, { label: "Ropa laboral personalizada", href: "/ropa/laboral/" }, related.serigrafia, related.dtf],
};

export const dtfPage: ServicePageData = {
  path: "/dtf/",
  crumb: "Impresión DTF",
  parent: textilParent,
  metaTitle: "Impresión DTF en Tenerife para tus prendas",
  metaDescription:
    "Personaliza camisetas, sudaderas y bolsas con impresión DTF a todo color en Tenerife, rentable desde 1 unidad. Elige zona y tamaño y pide tu presupuesto.",
  h1: "Impresión DTF en Tenerife",
  title: ["Todo el color", "de tu idea."],
  intro:
    "El DTF transfiere tu diseño a todo color sobre la prenda. Es la técnica de las fichas de ropa con marcaje de nuestra web: eliges la zona y el tamaño y, si la combinación se puede calcular, ves el precio en la ficha. Como es rentable desde 1 unidad, sirve tanto para una camiseta como para todo un equipo.",
  image: { src: "/seritene-hero-textile.webp", alt: "Mockup ilustrativo de camiseta, sudadera y bolsa personalizadas" },
  tags: ["Camisetas", "Sudaderas", "Polos", "Bolsas textiles", "A todo color", "Desde 1 unidad"],
  sections: [
    {
      eyebrow: "QUÉ ES",
      title: "Qué es la impresión DTF",
      paragraphs: [
        "DTF son las siglas de direct to film: el diseño se imprime sobre una película y después se transfiere a la prenda. Permite reproducir gráficos con muchos colores sin preparar una pantalla por color, como ocurre en la serigrafía, así que no hace falta una tirada larga para que salga a cuenta.",
      ],
    },
    {
      eyebrow: "CUÁNDO ELEGIRLO",
      title: "Cuándo conviene el DTF",
      list: [
        "Pocas unidades, o pedidos que empiezan por una sola prenda.",
        "Diseños a todo color: ilustraciones o logos con muchos tonos.",
        "Distintas zonas y tamaños en la misma prenda: pecho, espalda y mangas.",
        "Diseños diferentes dentro de un mismo pedido.",
      ],
      paragraphs: ["Si vas a repetir el mismo diseño de pocos colores en una serie larga, compáralo con la serigrafía."],
      links: [{ label: "Serigrafía textil", href: "/serigrafia/" }],
    },
    {
      eyebrow: "PRENDAS Y TAMAÑOS",
      title: "Elige la zona y el tamaño en la ficha",
      paragraphs: [
        "En las fichas de ropa con marcaje abre «Añade tu marcaje», elige la ubicación y un tamaño de hasta A6, A5, A4 o A3 según la zona; en las mangas, hasta A5. Revisamos siempre el tejido y la superficie útil de la prenda elegida.",
      ],
      links: [
        { label: "Camisetas", href: "/ropa/camisetas/" },
        { label: "Sudaderas", href: "/ropa/sudaderas/" },
        { label: "Polos", href: "/ropa/polos/" },
        { label: "Ropa deportiva", href: "/ropa/deporte/" },
      ],
    },
    {
      eyebrow: "¿BUSCAS TRANSFERS?",
      title: "Prendas personalizadas o DTF por metros",
      paragraphs: [
        "Esta página es para personalizar prendas: eliges la prenda en nuestro catálogo, nos das el diseño y te la entregamos marcada.",
        "Si trabajas con textil y lo que necesitas son transfers impresos para aplicarlos tú, tienes DTF x metros: montas tus diseños online en una plancha de 57 cm de ancho y de 10 a 300 cm de largo, descargas un PNG a 300 ppp y nos lo envías para imprimir.",
      ],
      links: [{ label: "Ir a DTF x metros", href: "/dtf-x-metros/" }],
    },
    {
      eyebrow: "TU ARCHIVO",
      title: "Cómo preparar el diseño",
      list: [
        "Usa el archivo original de mayor calidad: PNG con fondo transparente, PDF vectorial, SVG o AI.",
        "Ampliar una imagen pequeña no crea detalle nuevo. Si el logo tiene poca resolución para el tamaño elegido, la ficha te avisa.",
        "Si el diseño lleva un fondo que no quieres imprimir, envíalo sin fondo o avísanos.",
      ],
    },
    {
      eyebrow: "CÓMO PEDIR",
      title: "Del diseño a la prenda",
      ordered: true,
      list: [
        "Elige la prenda, añade el marcaje con su zona y tamaño y adjunta tu logo.",
        "Envía la solicitud por WhatsApp o guárdala en el carrito junto a otros productos.",
        "Revisamos el logo y te enviamos una prueba; confirmas y pagas cuando das el visto bueno.",
        "Producimos en el taller y te lo enviamos (6 €, gratis desde 199 € de pedido, sin IGIC) o pasas a recogerlo.",
      ],
    },
  ],
  comparison: {
    eyebrow: "COMPARATIVA",
    title: "DTF, serigrafía, fullprint o DTF x metros",
    headers: ["Opción", "Encaja con", "Ten en cuenta"],
    rows: [
      ["DTF en prendas", "Pocas unidades, todo color, zonas y tamaños distintos", "Rentable desde 1 unidad; se aplica sobre la prenda terminada"],
      ["Serigrafía", "Series con el mismo diseño y pocos colores", "Se prepara una pantalla por color"],
      ["Fullprint", "Diseño por toda la prenda en tejidos de poliéster", "La prenda se confecciona a partir de las piezas impresas"],
      ["DTF x metros", "Quien aplica sus propios transfers", "Solo la plancha impresa, sin prenda"],
    ],
    highlight: 0,
    links: [techniquesGuide],
  },
  faqs: [
    {
      q: "¿Puedo pedir una sola camiseta con DTF?",
      a: "Sí, si la prenda elegida se puede pedir por unidades: cada ficha indica la cantidad mínima cuando corresponde. El DTF es rentable desde 1 unidad y en la ficha ves el precio con la zona y el tamaño elegidos, sin IGIC.",
    },
    {
      q: "¿Qué diferencia hay entre esta página y DTF x metros?",
      a: "Aquí personalizamos prendas: eliges la prenda y el marcaje y te la entregamos lista. En DTF x metros imprimimos la plancha con los diseños que has montado en el estudio online, sin prenda, para quien quiere aplicarlos por su cuenta.",
    },
    {
      q: "¿Qué tamaño de marcaje elijo?",
      a: "Como referencia, A6 (10,5 × 14,8 cm) es un logo pequeño, A5 (14,8 × 21 cm) un diseño mediano y A4 (21 × 29,7 cm) o A3 un diseño grande. En las mangas, el máximo es A5.",
    },
    {
      q: "¿Cómo lavo una prenda con DTF?",
      a: "Dale la vuelta, elige un programa compatible con la etiqueta y no pases la plancha directamente por el transfer. Si te indicamos un tiempo de espera tras la aplicación, respétalo.",
    },
  ],
  cta: {
    title: "¿Le damos color a tu idea?",
    text: "Dinos qué prendas quieres, cuántas unidades y dónde va el diseño. Revisamos tu archivo y te enviamos una prueba antes de producir.",
    whatsapp: whatsappLinks.dtf,
    mailSubject: "Presupuesto de impresión DTF en prendas",
    mailBody: "Hola Seritene,\n\nquiero personalizar prendas con impresión DTF.\nPrenda:\nUnidades y tallas:\nZona y tamaño del marcaje:\n\nAdjunto mi diseño.",
  },
  schema: true,
  searchName: "Impresión DTF en prendas personalizadas",
  searchKeywords: "dtf transfer impresion todo color camisetas sudaderas polos marcaje desde 1 unidad",
  related: [
    { label: "Camisetas personalizadas", href: "/ropa/camisetas/" },
    { label: "DTF x metros", href: "/dtf-x-metros/" },
    related.serigrafia,
    related.bordado,
  ],
};

export const rotulacionVehiculosPage: ServicePageData = {
  path: "/rotulacion-vehiculos/",
  crumb: "Rotulación de vehículos",
  parent: rotulacionParent,
  metaTitle: "Rotulación de vehículos y furgonetas en Tenerife",
  metaDescription:
    "Rotulación de furgonetas y coches de empresa en Tenerife con diseño adaptado a cada modelo. También imantados impresos a medida. Envía fotos y te asesoramos.",
  h1: "Rotulación de vehículos y furgonetas en Tenerife",
  title: ["Tu marca,", "en marcha."],
  intro:
    "Tu furgoneta o tu coche de empresa también es publicidad: se mueve contigo y lo ven cada día. Adaptamos tu marca a las formas del vehículo para que se lea en movimiento. Y si no quieres un rotulado fijo, tienes imantados impresos a medida.",
  dark: true,
  image: {
    src: "/catalogue/coleccion-imantados.webp",
    alt: "Mockup ilustrativo de un imantado con la marca Seritene en la puerta de una furgoneta",
    width: 1254,
    height: 1254,
  },
  tags: ["Furgonetas", "Coches de empresa", "Laterales y trasera", "Imantados", "Diseño adaptado"],
  sections: [
    {
      eyebrow: "A MEDIDA DEL VEHÍCULO",
      title: "Una propuesta para cada modelo",
      paragraphs: [
        "Cada modelo tiene sus formas: puertas, molduras, tiradores y cristales condicionan dónde va cada elemento. Antes de proponer un diseño revisamos la superficie de cada lado y organizamos la información para que el logo, el servicio y el contacto se entiendan de un vistazo.",
        "Puedes rotular solo algunas zonas —laterales, trasera, capó— o combinarlas según lo que quieras comunicar y tu presupuesto.",
      ],
    },
    {
      eyebrow: "DISEÑO",
      title: "Un diseño que se lee en movimiento",
      list: [
        "Jerarquía clara: primero la marca, después qué haces y cómo contactar contigo.",
        "Contraste y tamaño de letra pensados para leerse a distancia.",
        "Coherencia con el resto de tu imagen: uniformes, rótulos del local y material promocional pueden compartir la misma línea visual.",
      ],
      links: [
        { label: "Diseño gráfico", href: "/diseno-grafico/" },
        { label: "Ropa laboral", href: "/ropa/laboral/" },
      ],
    },
    {
      eyebrow: "PARA PRESUPUESTAR",
      title: "Qué enviarnos",
      list: [
        "Marca y modelo del vehículo.",
        "Fotos de cada lado, de frente y con el vehículo completo en el encuadre.",
        "Las zonas que quieres rotular: laterales, trasera, capó…",
        `Tu logo en vectorial (${vectorFormats}) y los textos que quieres incluir: servicio, teléfono, web o redes.`,
        "Si son varios vehículos, cuántos son y si llevarán el mismo diseño.",
      ],
    },
    {
      eyebrow: "CÓMO PEDIR",
      title: "De las fotos al vehículo rotulado",
      ordered: true,
      list: [
        "Envíanos por WhatsApp o por correo las fotos, el modelo y las zonas.",
        "Preparamos una propuesta que respete las formas del vehículo.",
        "Revisas el diseño y el presupuesto; el plazo se confirma antes de producir.",
        "En el presupuesto te confirmamos también la fecha y cómo se hace la colocación.",
      ],
    },
  ],
  comparison: {
    eyebrow: "DOS OPCIONES",
    title: "Vinilo rotulado o imantado impreso",
    intro:
      "El imantado es una lámina imantada de 0,5 mm con vinilo impreso a todo color, en mate o brillo, para superficies metálicas compatibles. Puedes calcular su precio por medidas en la web; consulta antes su uso en tu vehículo.",
    headers: ["Opción", "Encaja con", "Ten en cuenta"],
    rows: [
      ["Vinilo rotulado", "Imagen fija de la empresa en furgonetas y coches de trabajo", "Se diseña y se presupuesta para cada modelo y zona"],
      ["Imantado impreso", "Mensajes que quieres poner y quitar", "Solo sobre superficies metálicas compatibles"],
    ],
    links: [{ label: "Calcular un imantado a medida", href: "/soportes-publicitarios/imantado-impreso/" }],
  },
  faqs: [
    {
      q: "¿Puedo rotular solo una parte de la furgoneta?",
      a: "Sí. Puedes elegir las zonas —laterales, trasera, capó— según lo que quieras comunicar y tu presupuesto. Te proponemos la distribución para que cada lado se entienda por sí solo.",
    },
    {
      q: "¿Qué diferencia hay entre rotular con vinilo y un imantado?",
      a: "El vinilo se aplica sobre el vehículo y se diseña a medida de sus formas. El imantado es una lámina de 0,5 mm con vinilo impreso que se sujeta por imán a superficies metálicas compatibles; su precio se calcula por medidas en la web.",
    },
    {
      q: "¿Me ayudáis con el diseño si no tengo logo?",
      a: "Sí. Podemos crear o adaptar tu identidad visual para el vehículo y el resto de soportes. El diseño se presupuesta aparte según el alcance del trabajo.",
    },
    {
      q: "¿Cuánto tarda la rotulación?",
      a: "Depende del vehículo, de las zonas y de la aprobación del diseño. Te confirmamos el plazo en el presupuesto, antes de producir.",
    },
  ],
  cta: {
    title: "¿Ponemos tu marca en marcha?",
    text: "Mándanos el modelo, las zonas y una foto de cada lado del vehículo. Te preparamos una propuesta adaptada a sus formas.",
    whatsapp: whatsappLinks.rotulacionVehiculos,
    mailSubject: "Presupuesto de rotulación de vehículo",
    mailBody: "Hola Seritene,\n\nquiero rotular un vehículo.\nMarca y modelo:\nZonas que quiero rotular:\n\nAdjunto fotos de cada lado y el logo.",
  },
  schema: true,
  searchKeywords: "rotulacion rotular vehiculo vehiculos furgoneta furgonetas coche coches empresa vinilo imantado",
  related: [
    related.rotulacion,
    related.escaparates,
    { label: "Imantado impreso a medida", href: "/soportes-publicitarios/imantado-impreso/" },
    { label: "Ropa laboral personalizada", href: "/ropa/laboral/" },
  ],
};

export const viniloEscaparatesPage: ServicePageData = {
  path: "/vinilo-escaparates/",
  crumb: "Vinilo para escaparates",
  parent: rotulacionParent,
  metaTitle: "Vinilo para escaparates de tiendas en Tenerife",
  metaDescription:
    "Vinilo para escaparates en Tenerife: logo, horario, promociones y decoración de temporada para tu tienda. Envía las medidas del cristal y te asesoramos.",
  h1: "Vinilo para escaparates en Tenerife",
  title: ["Lo primero", "que ven de ti."],
  intro:
    "El escaparate es lo primero que ve quien pasa por delante de tu negocio. Con vinilo puedes mostrar tu logo, el horario, una promoción o una decoración de temporada. Nos indicas las medidas del cristal y lo que quieres comunicar, y valoramos el vinilo y la colocación más adecuados.",
  image: {
    src: "/catalogue/coleccion-posters.webp",
    alt: "Mockup ilustrativo de gráfica impresa con la marca Seritene en un local",
    width: 1024,
    height: 1024,
  },
  tags: ["Logo", "Horario", "Promociones", "Decoración de temporada", "Tiendas y locales", "Señalética"],
  sections: [
    {
      eyebrow: "QUÉ PUEDES PONER",
      title: "Tu escaparate, bien aprovechado",
      list: [
        "Tu logo y el nombre del negocio, para que te reconozcan desde la acera.",
        "El horario, el teléfono, la web o tus redes, junto a la puerta.",
        "Promociones, rebajas o novedades durante un periodo concreto.",
        "Decoración de temporada, como la de Navidad, o de tus propias campañas.",
      ],
    },
    {
      eyebrow: "DISEÑO",
      title: "Diseñar para el cristal",
      paragraphs: [
        "Un vinilo se ve a la distancia de quien pasa, no a la de quien lo diseña. Cuidamos la jerarquía, el contraste y el tamaño de letra para que el mensaje se entienda, sin tapar más cristal del necesario: el interior y tu producto también venden.",
        "Si quieres que el escaparate forme parte de una imagen completa, adaptamos la misma línea visual a rótulos, cartelería interior, uniformes y material promocional.",
      ],
      links: [{ label: "Diseño gráfico e identidad visual", href: "/diseno-grafico/" }],
    },
    {
      eyebrow: "MEDIDAS",
      title: "Cómo tomar las medidas",
      list: [
        "Ancho y alto de cada cristal, en centímetros. Si hay varios paños, mídelos por separado.",
        "Una foto de frente del escaparate completo y otra del entorno.",
        "Si lo sabes, si irá por dentro o por fuera y cuánto tiempo estará colocado: una promoción de unas semanas no necesita lo mismo que un logo permanente.",
        `Tu logo en vectorial (${vectorFormats}) y los textos exactos.`,
      ],
    },
    {
      eyebrow: "MÁS ALLÁ DEL CRISTAL",
      title: "Soportes que acompañan al escaparate",
      paragraphs: [
        "Un cartel de cartón pluma o un póster en el interior, un roll-up junto a la entrada o una bandera en la fachada refuerzan el mensaje. En soportes publicitarios puedes calcular el precio de cada uno con tus medidas y cantidades.",
      ],
      links: [
        { label: "Cartón pluma", href: "/soportes-publicitarios/carton-pluma/" },
        { label: "Pósteres", href: "/soportes-publicitarios/poster-impreso/" },
        { label: "Roll-ups", href: "/soportes-publicitarios/coleccion/rollups/" },
        { label: "Banderas", href: "/soportes-publicitarios/coleccion/banderas/" },
      ],
    },
    {
      eyebrow: "CÓMO PEDIR",
      title: "De las medidas al escaparate",
      ordered: true,
      list: [
        "Envíanos las medidas, las fotos y lo que quieres comunicar.",
        "Te proponemos el diseño y el vinilo adecuados, con su presupuesto.",
        "Revisas la prueba y, con tu visto bueno, la producimos.",
        "En el presupuesto te confirmamos la fecha y cómo se hace la colocación.",
      ],
    },
  ],
  faqs: [
    {
      q: "¿Cómo mido el escaparate?",
      a: "Mide el ancho y el alto de cada cristal por separado, en centímetros, y envíanos una foto de frente. Con eso preparamos una propuesta ajustada a tu escaparate.",
    },
    {
      q: "¿Puedo cambiar el vinilo en cada campaña?",
      a: "Sí, puedes renovar promociones y decoraciones de temporada. Cuéntanos cuánto tiempo estará colocado cada vinilo para elegir el material adecuado.",
    },
    {
      q: "¿Hacéis también el diseño?",
      a: "Sí. Si ya tienes logo, lo adaptamos al cristal; si no, podemos crear tu identidad visual. El diseño se valora según el alcance del trabajo.",
    },
    {
      q: "¿Cuánto cuesta un vinilo para escaparate?",
      a: "Depende de las medidas, del vinilo y de la colocación, por eso lo presupuestamos a medida. Envíanos las medidas y unas fotos y te respondemos con una propuesta.",
    },
  ],
  cta: {
    title: "¿Hacemos que tu escaparate se vea?",
    text: "Envíanos las medidas del cristal, una foto y lo que quieres comunicar. Te respondemos con una propuesta de diseño y vinilo.",
    whatsapp: whatsappLinks.viniloEscaparates,
    mailSubject: "Presupuesto de vinilo para escaparate",
    mailBody:
      "Hola Seritene,\n\nquiero un vinilo para el escaparate de mi negocio.\nMedidas del cristal (ancho × alto):\nQuiero poner:\n\nAdjunto una foto del escaparate y el logo.",
  },
  schema: true,
  searchKeywords: "vinilo vinilos escaparate escaparates cristal cristales tienda local horario rotulacion",
  related: [
    related.rotulacion,
    related.vehiculos,
    { label: "Soportes publicitarios", href: "/soportes-publicitarios/" },
    { label: "Banderas y roll-ups", href: "/banderas-rollups/" },
  ],
};

export const equipacionesPage: ServicePageData = {
  path: "/equipaciones-deportivas/",
  crumb: "Equipaciones deportivas",
  parent: { label: "Servicios", href: "/servicios/" },
  metaTitle: "Equipaciones deportivas para clubes en Tenerife",
  metaDescription:
    "Equipaciones deportivas personalizadas en Tenerife: camisetas y pantalones fullprint con tus colores, patrocinadores, nombres y dorsales para tu club.",
  h1: "Equipaciones deportivas personalizadas en Tenerife",
  title: ["Viste tu", "identidad."],
  intro:
    "Equipaciones para clubes, equipos y eventos deportivos con tus colores, tu escudo y tus patrocinadores. Con fullprint, el diseño ocupa toda la prenda y la fabricamos en nuestro taller de Tenerife. Si prefieres partir de una prenda deportiva de catálogo, le añadimos tu marcaje.",
  image: {
    src: "/catalogue/camisetas-fullprint-boxeo.webp",
    alt: "Camiseta fullprint de ejemplo con escudo en el frontal y nombre y dorsal en la espalda",
    width: 1200,
    height: 1200,
  },
  tags: ["Fútbol", "Baloncesto", "Pádel", "Running", "Deportes de combate", "Clubes y eventos"],
  works: "fullprint",
  worksTitle: "Fullprint salido de nuestro taller.",
  sections: [
    {
      eyebrow: "DOS CAMINOS",
      title: "Fullprint o prenda de catálogo",
      paragraphs: [
        "Con fullprint, colores, escudo y patrocinadores se distribuyen por los paneles de la prenda: frontal, espalda y mangas forman una sola composición. El color se transfiere por sublimación a tejidos de poliéster compatibles y después las piezas se cortan y se confeccionan. Es también la base de Kroma Sportswear, nuestra marca de ropa deportiva personalizada.",
        "Si buscas algo más sencillo, como una camiseta técnica con el escudo en el pecho, elige una prenda de ropa deportiva del catálogo y añádele el marcaje.",
      ],
      links: [
        { label: "Fullprint", href: "/fullprint/" },
        { label: "Ropa deportiva de catálogo", href: "/ropa/deporte/" },
      ],
    },
    {
      eyebrow: "PRENDAS",
      title: "Prendas para cada deporte",
      paragraphs: [
        "La colección de ropa fullprint incluye camisetas y pantalones pensados para distintos deportes, además de chaquetas, sudaderas y complementos para el club, como bufandas, toallas, lanyards o pulseras.",
      ],
      links: [
        { label: "Pantalón de fútbol GOL", href: "/fullprint/pantalon-gol/" },
        { label: "Camiseta de baloncesto MAMBA", href: "/fullprint/camiseta-mamba/" },
        { label: "Pantalón de baloncesto DUNK", href: "/fullprint/pantalon-dunk/" },
        { label: "Pantalón de pádel VÍBORA", href: "/fullprint/pantalon-vibora/" },
        { label: "Pantalón de combate STRIKE", href: "/fullprint/pantalon-strike/" },
        { label: "Camiseta de running FREEDOM", href: "/fullprint/freedom/" },
        { label: "Chaqueta WIND", href: "/fullprint/chaqueta-wind/" },
        { label: "Bufandas", href: "/fullprint/bufandas/" },
      ],
    },
    {
      eyebrow: "TEJIDOS",
      title: "El tejido, según el uso",
      list: [
        "Colmena (110 g/m², 100 % poliéster): para equipaciones de clubes y actividades deportivas.",
        "Microperforado (140 g/m², 100 % poliéster): entrenamientos, gimnasio y running.",
        "Italiano de competición (95 g/m², 89 % poliéster y 11 % elastano): running y competición, cuando buscas una camiseta ligera.",
        "Liso interlock (140 g/m², 100 % poliéster): eventos y uso diario.",
      ],
      paragraphs: ["Son las opciones de la camiseta ESSENTIAL; cada ficha indica los tejidos disponibles para su modelo."],
      links: [{ label: "Camiseta ESSENTIAL fullprint", href: "/fullprint/camisetas/" }],
    },
    {
      eyebrow: "NOMBRES Y DORSALES",
      title: "Nombres, dorsales y patrocinadores",
      paragraphs: [
        "En una equipación fullprint, el nombre y el número de cada jugador forman parte del diseño. Antes de producir revisamos contigo nombres, dorsales y logotipos, y situamos los textos importantes lejos de las costuras para que no dependan de la unión entre paneles.",
        "Prepara un listado con el nombre, el número y la talla de cada persona. En prendas de catálogo, textos y números pueden ir en vinilo de corte o DTF según la prenda.",
      ],
    },
    {
      eyebrow: "CÓMO PEDIR",
      title: "De la idea al primer partido",
      ordered: true,
      list: [
        "Cuéntanos el deporte, las prendas, las unidades y la fecha en la que las necesitáis.",
        "Envíanos el escudo, los colores de referencia y los logos de los patrocinadores. Si no tenéis diseño, lo creamos o adaptamos (se presupuesta aparte).",
        "Revisamos la propuesta gráfica y el listado de nombres, dorsales y tallas.",
        "Con vuestro visto bueno, fabricamos en el taller y os confirmamos la entrega en Tenerife o en el resto de Canarias.",
      ],
    },
  ],
  comparison: {
    eyebrow: "COMPARATIVA",
    title: "Fullprint o catálogo con marcaje",
    headers: ["Opción", "Encaja con", "Ten en cuenta"],
    rows: [
      ["Fullprint (sublimación)", "Colores propios, patrocinadores y diseño por toda la prenda", "Tejidos de poliéster; pedido mínimo y precios por tramos en cada ficha"],
      ["Prenda deportiva + marcaje", "Escudo o logo en zonas concretas, también para pocas unidades", "El diseño se limita a las zonas de marcaje"],
    ],
    highlight: 0,
    links: [{ label: "Guía: fullprint en Tenerife", href: "/blog/fullprint-tenerife/" }],
  },
  faqs: [
    {
      q: "¿Podéis poner el nombre y el número de cada jugador?",
      a: "Sí. En fullprint, nombres y dorsales se integran en el diseño de cada prenda; solo necesitamos el listado con el nombre, el número y la talla de cada persona. Lo revisamos contigo antes de producir.",
    },
    {
      q: "¿Hay un pedido mínimo para las equipaciones fullprint?",
      a: "Depende del modelo. Cada ficha fullprint indica el pedido mínimo y los precios por tramos de cantidad; el plazo te lo confirmamos en el presupuesto.",
    },
    {
      q: "¿Qué tejido es mejor para una equipación?",
      a: "Depende del deporte y del uso. En la camiseta ESSENTIAL, por ejemplo, el tejido colmena está pensado para equipaciones de clubes, el microperforado para entrenamientos y running, y el italiano de competición para quien busca una prenda ligera con elastano.",
    },
    {
      q: "¿Podemos usar el diseño de nuestro club?",
      a: "Sí. Envíanos el escudo y los logos en la mejor calidad que tengáis, mejor en vectorial. Si hay que crear o adaptar el diseño, lo presupuestamos aparte.",
    },
  ],
  cta: {
    title: "¿Vestimos a tu equipo?",
    text: "Cuéntanos el deporte, las prendas y cuántos sois. Te ayudamos a elegir modelo y tejido y preparamos la propuesta gráfica.",
    whatsapp: whatsappLinks.equipaciones,
    mailSubject: "Presupuesto de equipaciones deportivas",
    mailBody:
      "Hola Seritene,\n\nqueremos equipaciones personalizadas para nuestro club o equipo.\nDeporte:\nPrendas:\nNúmero de jugadores:\nFecha:\n\nAdjunto el escudo y los logos.",
  },
  schema: true,
  searchName: "Equipaciones deportivas personalizadas: fútbol, baloncesto, pádel y running",
  searchKeywords:
    "equipacion equipaciones club clubes equipo equipos futbol baloncesto padel running dorsal dorsales nombres sublimacion fullprint camisetas deportivas",
  related: [
    related.fullprint,
    { label: "Ropa deportiva", href: "/ropa/deporte/" },
    { label: "Trofeos, medallas y eventos", href: "/eventos/" },
    related.dtf,
  ],
};

/** Páginas nuevas (no existen en seritene.com): rutas, mapa web, /servicios/, JSON-LD y buscador. */
export const newServicePages: ServicePageData[] = [
  serigrafiaPage,
  bordadoPage,
  dtfPage,
  rotulacionVehiculosPage,
  viniloEscaparatesPage,
  equipacionesPage,
];
