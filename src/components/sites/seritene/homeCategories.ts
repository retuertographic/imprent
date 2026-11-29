/**
 * Categorías de la primera pantalla de la portada con su precio «desde», calculado al generar el sitio
 * (solo servidor: lo importa `HomeHero`, que no es componente de cliente) a partir de los datos reales de
 * cada catálogo. Nunca se inventa un precio: si una categoría no tiene ninguno publicado, `fromCents` es null
 * y la tarjeta no muestra «desde».
 *
 * Qué es «desde» en cada catálogo (precio por unidad, sin IGIC; el más bajo de la categoría):
 * - Ropa, Ropa laboral y Merchandising: `fromPrice` de las tarjetas del listado (`shop-data/<grupo>.json`,
 *   el mismo dato que pinta `ShopCard` y que ordena «Precio: de menor a mayor»), producto sin marcaje.
 *   Solo cuentan los modelos que salen en el listado de la categoría (`lists`).
 * - Fullprint: tramos de precio de cada modelo con `calculatePrice` (el cálculo de la ficha, con la tela y el
 *   enganche por defecto). La impresión ya va incluida: es el producto.
 * - Imprenta: tarifas de `printData` (`printQuote`, el cálculo de la ficha) en cada cantidad publicada.
 * - Soportes publicitarios: precios «Desde …» de las tarjetas de las colecciones (1 unidad).
 * - Eventos: precio «Desde …» de cada ficha de producto de eventos (orientativo, según cantidad).
 * - DTF por metros: la web no publica tarifa por metro → sin «desde».
 */
import { asset, services } from "./content";
import { eventProducts, medalProduct } from "./eventos/data.generated";
import { fullprintModels } from "./fullprint/data";
import { calculatePrice } from "./fullprint/pricing";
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
  /** Precio «desde» por unidad en céntimos (puede tener decimales), o null si no hay precio publicado. */
  fromCents: number | null;
};

const min = (values: (number | null | undefined)[]) => {
  const valid = values.filter((v): v is number => typeof v === "number" && Number.isFinite(v) && v > 0);
  return valid.length ? Math.min(...valid) : null;
};

/** «Desde 96,00 €», «Desde 0,28 €/ud.» → céntimos; null si el texto no es un precio. */
const labelCents = (label: string | undefined) => {
  const match = label?.match(/^Desde\s+([\d.]+,\d{1,2})\s*€/);
  return match ? Math.round(Number(match[1].replace(/\./g, "").replace(",", ".")) * 100) : null;
};

function shopFrom(group: ShopGroup, slug?: string) {
  const data = getGroupData(group);
  const listId = slug ? findCategory(group, slug)?.id : "";
  if (listId === undefined) return null;
  return min((data.lists[listId] ?? []).map((key) => data.products[key]?.fromPrice).map((euros) => (euros == null ? null : euros * 100)));
}

function fullprintFrom() {
  return min(
    fullprintModels.flatMap((model) =>
      model.variants.flatMap((variant) => variant.tiers.map((tier) => calculatePrice(model, variant.id, tier.min)?.unit)),
    ),
  );
}

function printFrom() {
  const fromProducts = printProducts.flatMap((product) =>
    product.variants.length
      ? product.variants.flatMap((variant) => variant.prices.map((price) => printQuote(product, price.quantity, variant.id)?.unit))
      : product.tiers.map((tier) => printQuote(product, tier.min, "")?.unit),
  );
  return min([...fromProducts, ...paperFan.tiers.map((tier) => tier.unit)]);
}

function supportsFrom() {
  const cards = [
    ...supportLanding.section.cards,
    ...Object.values(supportCollections).flatMap((collection) => collection.section.cards),
  ];
  return min(cards.map((card) => labelCents(card.price?.strong)));
}

function eventsFrom() {
  return min([...Object.values(eventProducts), medalProduct].map((product) => labelCents(product.priceLead)));
}

const service = (href: string) => services.find((s) => s.href === href);

const mockup = (name: string) => ({
  src: asset(`/optimized/${name}-360.webp`),
  srcSet: `${asset(`/optimized/${name}-360.webp`)} 360w, ${asset(`/optimized/${name}-720.webp`)} 720w`,
  width: 300,
  height: 340,
  fit: "contain" as const,
});

const fromService = (href: string, fromCents: number | null, fallbackText = ""): HomeCategory => {
  const s = service(href);
  return { name: s?.name ?? "", href, text: s?.text ?? fallbackText, image: s ? mockup(s.image) : null, fromCents };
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
    fromCents: eventsFrom(),
  },
  {
    name: "DTF por metros",
    href: "/dtf-x-metros/",
    text: "Monta tu plancha de 57 cm y pídela.",
    image: null,
    fromCents: null,
  },
];

const euro = new Intl.NumberFormat("es-ES", { style: "currency", currency: "EUR", minimumFractionDigits: 2, maximumFractionDigits: 2 });

/** «2,13 €». Redondea hacia arriba al céntimo: «desde» nunca queda por debajo del precio real. */
export const formatFrom = (cents: number) => euro.format(Math.ceil(cents - 1e-6) / 100);
