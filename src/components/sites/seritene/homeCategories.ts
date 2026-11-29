/**
 * Categorías de la primera pantalla de la portada con su «Pedido desde», calculado al generar el sitio
 * (solo servidor: lo importa `HomeHero`, que no es componente de cliente) a partir de los datos reales de
 * cada catálogo. Nunca se inventa un precio: si una categoría no tiene ninguno publicado, `fromCents` es null
 * y la tarjeta muestra «Consultar precio».
 *
 * «Pedido desde» = el importe total del pedido más pequeño que se puede hacer en la categoría (sin IGIC y sin
 * envío): para cada producto, su cantidad mínima × el precio por unidad en esa cantidad, y el más bajo de
 * todos. No es el precio por unidad del tramo de más volumen (0,03 € de un lápiz en 5.000 uds. parecía reclamo).
 * - Ropa, Ropa laboral y Merchandising: con un marcaje incluido (lo que vende Seritene: el producto con logo).
 *   `minimumMarkedOrder` (`merch/productJsonLd.ts`): el «Total del pedido» de la ficha (`quoteOrder`) con la
 *   tarifa del día (merch-pricing.json / roly-pricing.json) en la cantidad mínima de cada talla y color (mínimo
 *   y múltiplo del embalaje) y el marcaje más barato que ofrece su ficha (DTF A6, o el logo DTF UV del
 *   artículo). Sin marcaje calculable («Lo quiero con mi logo») el producto no cuenta. Solo cuentan los
 *   modelos que salen en el listado de la categoría (`lists` de `shop-data/<grupo>.json`).
 * - Fullprint: primer tramo de cada variante (`tier.min`) con `calculatePrice` (tela y enganche por defecto).
 *   La impresión va incluida: es el producto.
 * - Imprenta: `printQuote` en la cantidad más pequeña con tarifa de cada producto y variante (250 tarjetas,
 *   500 flyers…), y los abanicos de papel en su primer tramo.
 * - Soportes publicitarios: precio de 1 unidad de las tarjetas «Desde …» de las colecciones (roll-up, banderas,
 *   carpas…). Las calculadoras por m² (lona, póster, cartón pluma, imantado) no cuentan: admiten medidas desde
 *   1 cm, sin un mínimo de pedido real.
 * - Eventos: tabla de precios de cada ficha de eventos (abanicos, vasos, trofeo y medalla de metacrilato): la
 *   cantidad más pequeña con precio × el unitario más barato en esa cantidad.
 * - DTF por metros: la web no publica tarifa por metro → sin precio.
 */
import { asset, services } from "./content";
import { eventProducts, medalProduct } from "./eventos/data.generated";
import type { StaticProductData } from "./eventos/types";
import { fullprintModels } from "./fullprint/data";
import { calculatePrice } from "./fullprint/pricing";
import { minimumMarkedOrder } from "./merch/productJsonLd";
import { productKind } from "./merch/productSeo";
import { getMerchProduct } from "./merch/serverData";
import type { Brand, MerchPageData } from "./merch/types";
import { findCategory } from "./shop/catalog";
import { paperFan, printProducts, printQuote } from "./shop/printData";
import { getGroupData } from "./shop/serverData";
import type { ShopGroup } from "./shop/types";
import { supportCollections, supportLanding } from "./soportes/data.generated";

export type HomeCategory = {
  name: string;
  href: string;
  /** Texto corto bajo el nombre (de `services` cuando existe). */
  text: string;
  /** Imagen de la tarjeta; sin imagen se pinta un icono. */
  image: { src: string; srcSet?: string; width: number; height: number; fit: "contain" | "cover" } | null;
  /** Importe del pedido más pequeño en céntimos (sin IGIC ni envío), o null si no hay precio publicado. */
  fromCents: number | null;
  /** De qué sale ese importe («250 tarjetas», «1 camiseta con logo DTF A6»); vacío sin precio. */
  fromLabel: string;
};

/** Pedido candidato: importe total en céntimos y qué se pide. */
type Order = { cents: number; label: string };

const cheapest = (orders: (Order | null | undefined)[]): Order | null =>
  orders.reduce<Order | null>((best, o) => (o && Number.isFinite(o.cents) && o.cents > 0 && (!best || o.cents < best.cents) ? o : best), null);

const number = new Intl.NumberFormat("es-ES");

/** «1 camiseta», «50 bolígrafos», «250 tarjetas». */
const count = (quantity: number, singular: string, plural: string) => `${number.format(quantity)} ${quantity === 1 ? singular : plural}`;

/** Plural de un sustantivo (primera palabra: «bolsa de tela» → «bolsas de tela»). */
function plural(noun: string) {
  const [first, ...rest] = noun.split(" ");
  const unaccent = (w: string) => w.normalize("NFD").replace(/[\u0301]/g, "").normalize("NFC");
  const p = /[aeiouáéó]$/i.test(first)
    ? `${first}s`
    : /z$/i.test(first)
      ? `${first.slice(0, -1)}ces`
      : /s$/i.test(first)
        ? first
        : `${/[áéíóú][ns]$/i.test(first) ? unaccent(first) : first}es`;
  return [p, ...rest].join(" ");
}

/** Sustantivo en minúsculas salvo siglas («Bolígrafo USB» → «bolígrafo USB»). */
const lowerNoun = (noun: string) => noun.replace(/^\p{Lu}(?=\p{Ll})/u, (c) => c.toLocaleLowerCase("es"));

/** «1 camiseta», «50 bolígrafos», «1 par de calcetines» (tipo de producto de `productKind`). */
function merchUnits(data: MerchPageData, quantity: number) {
  const kind = productKind(data);
  const noun = lowerNoun(kind.noun);
  if (kind.key === "calcetín") return count(quantity, "par de calcetines", "pares de calcetines");
  return kind.plural ? count(quantity, kind.key, noun) : count(quantity, noun, plural(noun));
}

/** Modelo de la ficha a partir de la clave del listado (como `merchProductIds`). */
function merchModel(group: ShopGroup, key: string): { brand: Brand; id: string } | null {
  if (group === "merchandising") return { brand: "stamina", id: key };
  const product = getGroupData(group).products[key];
  if (!product || (product.brand !== "roly" && product.brand !== "jhk")) return null;
  return { brand: product.brand, id: product.brand === "jhk" ? product.code : (product.code.match(/\d{4}/)?.[0] ?? product.code) };
}

function shopFrom(group: ShopGroup, slug?: string) {
  const listId = slug ? findCategory(group, slug)?.id : "";
  if (listId === undefined) return null;
  return cheapest(
    (getGroupData(group).lists[listId] ?? []).map((key) => {
      const model = merchModel(group, key);
      const data = model && getMerchProduct(model.id, model.brand);
      const order = data && minimumMarkedOrder(data);
      if (!data || !order) return null;
      const logo = order.mark.technique === "DTF UV" ? "con logo" : `con logo ${order.mark.technique} ${order.mark.size}`;
      return { cents: order.totalCents, label: `${merchUnits(data, order.quantity)} ${logo}` };
    }),
  );
}

function fullprintFrom() {
  return cheapest(
    fullprintModels.flatMap((model) =>
      model.variants.map((variant) => {
        const quantity = variant.tiers[0]?.min;
        const price = quantity ? calculatePrice(model, variant.id, quantity) : null;
        if (!price || !quantity) return null;
        // «Camiseta de running FREEDOM fullprint» → «camiseta de running» (el tipo, sin el modelo).
        const noun = lowerNoun(model.name.split(/\s+(?=[A-ZÁÉÍÓÚÑ0-9]{2,}\b)/)[0]);
        return { cents: price.total, label: count(quantity, noun, plural(noun)) + (variant.child ? " infantil" : "") };
      }),
    ),
  );
}

/** Nombre de la unidad de cada producto de imprenta. */
const PRINT_UNITS: Record<string, [string, string]> = {
  flyers: ["flyer", "flyers"],
  dipticos: ["díptico", "dípticos"],
  tripticos: ["tríptico", "trípticos"],
  "tarjetas-de-visita": ["tarjeta", "tarjetas"],
  "pulseras-sin-marcaje": ["pulsera", "pulseras"],
  "pulseras-full-color": ["pulsera", "pulseras"],
  "abanicos-de-papel": ["abanico", "abanicos"],
};

const printLabel = (slug: string, name: string, quantity: number) => {
  const [singular, plurals] = PRINT_UNITS[slug] ?? [name.toLocaleLowerCase("es"), name.toLocaleLowerCase("es")];
  return count(quantity, singular, plurals);
};

function printFrom() {
  const products = printProducts.flatMap((product) => {
    if (product.variants.length) {
      return product.variants.map((variant) => {
        const quantity = Math.min(...variant.prices.map((p) => p.quantity));
        const quote = Number.isFinite(quantity) ? printQuote(product, quantity, variant.id) : null;
        return quote ? { cents: quote.total, label: printLabel(product.slug, product.name, quantity) } : null;
      });
    }
    const quantity = product.tiers[0]?.min;
    const quote = quantity ? printQuote(product, quantity, "") : null;
    return [quote && quantity ? { cents: quote.total, label: printLabel(product.slug, product.name, quantity) } : null];
  });
  const fan = paperFan.tiers[0];
  return cheapest([...products, fan ? { cents: fan.unit * fan.min, label: printLabel(paperFan.slug, paperFan.name, fan.min) } : null]);
}

/** «96,00 €», «1.234,50 €» → céntimos; null si el texto no es un importe. */
const euroCents = (text: string | undefined) => {
  const match = text?.match(/([\d.]+,\d{1,2})\s*€/);
  return match ? Math.round(Number(match[1].replace(/\./g, "").replace(",", ".")) * 100) : null;
};

function supportsFrom() {
  const cards = [
    ...supportLanding.section.cards,
    ...Object.values(supportCollections).flatMap((collection) => collection.section.cards),
  ];
  return cheapest(
    cards.map((card) => {
      const cents = card.price?.strong.startsWith("Desde") ? euroCents(card.price.strong) : null;
      return cents ? { cents, label: `1 ${lowerNoun(card.name.replace(/s$/, ""))}` } : null;
    }),
  );
}

/** Unidad de cada ficha de eventos (por la ruta). */
const EVENT_UNITS: [RegExp, string, string][] = [
  [/abanico/, "abanico", "abanicos"],
  [/vaso/, "vaso", "vasos"],
  [/trofeo/, "trofeo", "trofeos"],
  [/medalla/, "medalla", "medallas"],
];

/** «100», «1.000», «1–4 uds.», «100+ uds.», «3.000 uds.» → primera cantidad; null si no empieza por un número. */
const leadQuantity = (text: string) => {
  const match = text.trim().match(/^(\d{1,3}(?:\.\d{3})*|\d+)(?=\s|$|[–+-])/);
  return match ? Number(match[1].replace(/\./g, "")) : null;
};

/**
 * Pedido mínimo de una ficha de eventos con su tabla: las cantidades van en la primera columna (abanicos, trofeo,
 * medalla) o en la cabecera (vasos: «3.000 uds.»). Cantidad más pequeña con algún precio × el más barato en ella.
 */
function eventOrder(product: StaticProductData): Order | null {
  const { head, rows } = product.table;
  const cells: { quantity: number; cents: number }[] = [];
  const byRow = rows.length > 0 && rows.every((row) => leadQuantity(row.label) !== null);
  const columnQuantities = head.slice(1).map(leadQuantity);
  for (const row of rows) {
    row.cells.forEach((cell, i) => {
      const quantity = byRow ? leadQuantity(row.label) : columnQuantities[i];
      const cents = euroCents(cell);
      if (quantity && cents) cells.push({ quantity, cents });
    });
  }
  if (!cells.length) return null;
  const quantity = Math.min(...cells.map((c) => c.quantity));
  const unit = Math.min(...cells.filter((c) => c.quantity === quantity).map((c) => c.cents));
  const [, singular, plurals] = EVENT_UNITS.find(([pattern]) => pattern.test(product.route)) ?? [null, "unidad", "unidades"];
  return { cents: unit * quantity, label: count(quantity, singular, plurals) };
}

function eventsFrom() {
  return cheapest([...Object.values(eventProducts), medalProduct].map(eventOrder));
}

const service = (href: string) => services.find((s) => s.href === href);

const mockup = (name: string) => ({
  src: asset(`/optimized/${name}-360.webp`),
  srcSet: `${asset(`/optimized/${name}-360.webp`)} 360w, ${asset(`/optimized/${name}-720.webp`)} 720w`,
  width: 300,
  height: 340,
  fit: "contain" as const,
});

const priced = (order: Order | null) => ({ fromCents: order?.cents ?? null, fromLabel: order?.label ?? "" });

const fromService = (href: string, order: Order | null, fallbackText = ""): HomeCategory => {
  const s = service(href);
  return { name: s?.name ?? "", href, text: s?.text ?? fallbackText, image: s ? mockup(s.image) : null, ...priced(order) };
};

/** Orden: lo más pedido primero (textil y merchandising), luego el resto de catálogos del menú. */
export const homeCategories: HomeCategory[] = [
  fromService("/ropa/", shopFrom("ropa")),
  fromService("/merchandising/", shopFrom("merchandising")),
  fromService("/ropa/laboral/", shopFrom("ropa", "laboral")),
  fromService("/fullprint/", fullprintFrom()),
  fromService("/imprenta/", printFrom()),
  fromService("/soportes-publicitarios/", supportsFrom()),
  {
    name: "Eventos",
    href: "/eventos/",
    text: "Trofeos, medallas, abanicos y vasos.",
    image: { src: asset("/eventos-en-uso/trofeos-400.webp"), width: 400, height: 400, fit: "cover" },
    ...priced(eventsFrom()),
  },
  {
    name: "DTF por metros",
    href: "/dtf-x-metros/",
    text: "Monta tu plancha de 57 cm y pídela.",
    image: null,
    fromCents: null,
    fromLabel: "",
  },
];

const euroWhole = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
const euroCents2 = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2 });

/**
 * «43 €», «12,50 €»: sin decimales si el importe es exacto. Redondea hacia arriba al céntimo: nunca queda por
 * debajo del importe real.
 */
export const formatFrom = (cents: number) => {
  const rounded = Math.ceil(cents - 1e-6);
  return rounded % 100 === 0 ? euroWhole.format(rounded / 100) : euroCents2.format(rounded / 100);
};
