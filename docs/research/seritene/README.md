# Seritene — brief del clon

Fuente: https://seritene.com/ (web del cliente; clonada como base para mejoras de agencia).
Fecha de captura: 2026-11-01.

## Mapa de rutas

Fase 1 (clonada): las 125 páginas del sitemap salvo las ~2.000 fichas `/producto/...`.
La lista exacta está en `src/components/sites/seritene/routes.ts` (`LOCAL_ROUTES`).

| Bloque | Rutas | Código |
| --- | --- | --- |
| Home | `/` | `src/app/page.tsx`, componentes `Home*`, `UnboxHero` |
| Contenido y blog | equipo, valores, servicios, contacto, catálogos, textil, rotulación, diseño, banderas-rollups, DTF, mapa web, legales, cuestionario, `/blog/` + 7 artículos | `src/components/sites/seritene/pages/` |
| Tienda | `/ropa/*`, `/merchandising/*`, `/productos/` (buscador `?q=`), `/imprenta/*` | `src/components/sites/seritene/shop/` (datos en `public/sites/seritene/shop-data/`) |
| Fichas de producto | `/producto/stamina/<id>/` (1.584 modelos Stamina), `/producto/roly/<id>/` (407), `/producto/jhk/<código>/` (12) | `src/app/producto/{stamina,roly,jhk}/[id]/`, `src/components/sites/seritene/merch/` (datos en `merch/data/<marca>/`, tarifas y stock del día en `public/sites/seritene/shop-data/merch-pricing.json` y `roly-pricing.json`; fotos de JHK en `public/sites/seritene/images/jhk/`) |
| Fullprint | portada, 6 colecciones, 30 modelos | `src/components/sites/seritene/fullprint/` |
| Soportes y eventos | `/soportes-publicitarios/*`, `/eventos/*`, medallas | `src/components/sites/seritene/soportes/`, `eventos/` |
| Técnicas y servicios (**nuevas, no están en producción**) | `/serigrafia/`, `/bordado/`, `/dtf/`, `/rotulacion-vehiculos/`, `/vinilo-escaparates/`, `/equipaciones-deportivas/` | `pages/servicePages.ts` (`newServicePages`) + `pages/ServicePage.tsx` |

Enlaces: `SiteLink` usa la ruta local si está en `LOCAL_ROUTES`; si no, la de seritene.com.
Cada página mantiene su `canonical` hacia seritene.com.

### Datos extraídos (scripts re-ejecutables)

- `scripts/extract-shop-data.mjs` — catálogos de ropa/merchandising y secciones del buscador.
- `scripts/extract-fullprint.mjs` — modelos, colecciones y precios de Fullprint.
- `scripts/extract-seritene-soportes-eventos.mjs` — soportes, eventos y medallas.
- `scripts/extract-search-index.mjs` — índice del buscador (descripciones completas de producción).
- `scripts/extract-merch-products.mjs` — fichas Stamina, Roly y JHK (producto, variantes, contexto, JSON-LD, metadatos).
- `scripts/refresh-merch-pricing.mjs` — tarifas y stock de `/api/gor` (Stamina y Roly); lo ejecuta el deploy cada noche.

Son una foto del sitio en noviembre de 2026: si el cliente cambia precios o productos, hay que volver a ejecutarlos.

## Estructura de la home

1. `SiteHeader` — cabecera fija con megamenús (Ropa, Merchandising), buscador desplegable, menú "más"
   (incluye *Pausar animaciones*, que pone `motion-paused` en `<html>`) y menú móvil.
2. `HomeMotion` envuelve toda la portada: `[data-enter]` (aparición) y `[data-scrub]` (`--scrub` −1…1).
   - `HomeHero` (primera pantalla, componente de servidor; estilos en `home-v2.css`): H1 con la propuesta de
     valor, buscador, «Ver catálogo» / WhatsApp, franja de garantías (`homeHeroProofs`), 8 categorías con
     «Pedido desde X €» calculado en el build (`homeCategories.ts`, a partir de los datos de cada catálogo) y
     «Cómo se pide» en 4 pasos (`homeOrderSteps`, derivados de `orderSteps`).
     «Pedido desde» es el importe total del pedido más pequeño de la categoría (cantidad mínima × precio por
     unidad en esa cantidad, el mínimo de todos sus productos; sin IGIC ni envío; ropa y merchandising con un
     marcaje incluido), con debajo de qué sale (`fromLabel`: «1 camiseta con logo DTF A6», «250 pulseras»).
     Antes era el precio por unidad más bajo (tramo de máximo volumen: 0,03 € de un lápiz en 5.000 uds., 0,28 €
     del vaso en 10.000), que parecía reclamo. Ropa y merchandising usan `minimumMarkedOrder`
     (`merch/productJsonLd.ts`: el «Total del pedido» de la ficha con la tarifa del día, el mínimo/múltiplo del
     embalaje de cada talla y color y el marcaje más barato que ofrece la ficha —DTF A6 o el logo DTF UV—; sin
     marcaje calculable, el producto no cuenta); fullprint, el primer
     tramo con `calculatePrice`; imprenta, `printQuote` en la cantidad más pequeña con tarifa; soportes, el
     precio de 1 unidad de las tarjetas «Desde» (las calculadoras por m² admiten medidas desde 1 cm: no hay un
     pedido mínimo fiable); eventos, la tabla de precios de cada ficha (cantidad más pequeña con precio × su
     unitario más barato). DTF por metros: sin tarifa publicada → «Consultar precio».
   - `HomeProjects` (carrusel 3D, autoplay 2,5 s + lightbox de 20 trabajos con Base UI Dialog),
     `ConfidenceSection` (+35 años), `AudiencesSection`, `SocialSection` (4 reels), `HomeTeam` (baraja de
     10 personas, autoplay 1,8 s), `HelpSection` (FAQ en `<details>`).
   - `UnboxHero` — cierre de marca: sección sticky (165svh, 155svh en móvil) en la que 6 productos salen de
     la caja negra al hacer scroll (lógica de posición portada del sitio original), titular rotativo (H2)
     cada 4,5 s y cinta animada. Con movimiento reducido se muestra abierta y sin recorrido.
   - `FinalSection` («¿Lo hacemos tuyo?»).
3. `SiteFooter` + botones flotantes de WhatsApp y Seribot.

## Estilos

`src/app/styles/seritene/*.css` son las hojas de producción del sitio (Tailwind v4 compilado + CSS de
marca), con las fuentes en `src/app/styles/seritene/fonts/` y `url()` relativas. Se importan una a una desde
`src/app/layout.tsx` (no vía `@import` en un CSS con Tailwind: el plugin de PostCSS las recortaba).

Tokens principales: `--brand-green: #43b02a`, `--brand-ink: #080808`; tipografía Montserrat
(400 y 500–800, archivos `.woff2` propios del sitio).

### `base.css` podada (generada)

La hoja global de producción está íntegra en `base.full.css` (no se importa). `base.css`, la que importa el
layout, la **genera** `scripts/prune-css.mjs` quitando las reglas cuyos selectores exigen una clase o un id que
no aparece en `src/**` ni en `public/**` (datos incluidos; clases construidas con plantillas o `+` se
conservan por prefijo/sufijo; hay una `SAFELIST` comentada para clases que añade JS). Se conserva todo lo demás
en el mismo orden: selectores de elementos, estados, atributos, `@media`, `@layer`, `@property`, `@font-face`,
variables y los `@keyframes` referenciados. 216 KB → 112 KB (gzip 40 → 21 KB).

- **No edites `base.css` a mano**: cambia `base.full.css` (o la `SAFELIST`) y ejecuta `npm run css:prune`.
- **Al clonar o cambiar páginas** que usen clases de producción que hoy no usa nadie, esas reglas no estarán en
  `base.css`. Lo detecta `npm run check` (y el CI) de dos formas: `css:check` falla si `base.css` no coincide
  con lo que generaría el código actual (basta con `npm run css:prune` y comitear), y tras el build
  `prune-css.mjs --verify` revisa las ~2100 páginas de `out/`: ningún selector podado puede tener todas sus
  clases e ids en el HTML de una misma página. Queda un hueco: clases que sólo se añaden en tiempo de ejecución
  y no aparecen como literal en el código (p. ej. leídas de una API externa); esas van a la `SAFELIST`.
- `node scripts/prune-css.mjs --report` muestra qué se quita y lo que se podría quitar de las demás hojas
  (todas son por ruta salvo las 5 del layout, y el ahorro es pequeño, así que no se podan).

## Recursos

Todo en `public/sites/seritene/` con la misma ruta relativa que en el origen
(salvo las fuentes; `/optimized/*.webp`, `/team/*.webp`, `/trabajos/proyecto-XX-{thumb,full}.webp`, `/reels/*.jpg`,
logos, Seribot, icono de WhatsApp, fuentes). El favicon (`seritene-symbol.png`) está en `src/app/icon.png`.

## Estudio DTF (`/estudio-dtf/`)

App estática hecha para Seritene («Estudio DTF · Seritene»: semitonos, montaje en plancha de 57 cm,
PNG transparente a 300 ppp y envío por WhatsApp/email). Origen: https://seritene-dtf-studio.cesarfr.chatgpt.site/.

- Copia en `public/estudio-dtf/` (13 archivos, ~133 KB: `index.html`, `style.css`, `app.mjs`, 5 módulos, 4 workers
  y el logo), servida tal cual (solo con finales de línea LF): no pasa por el layout de Next. Todas sus URL son relativas, así que funciona
  con y sin `basePath` (`/imprent/estudio-dtf/` en GitHub Pages).
- `DtfPage.tsx` la abre en pestaña nueva con `${BASE_PATH}/estudio-dtf/index.html` (`index.html` explícito
  porque `next dev` no sirve el `index.html` de una carpeta de `public/`).
- Únicos cambios respecto al original, en `index.html`: logo y «Volver a Seritene» → `../` (home del clon),
  «Privacidad» → `../politica-privacidad/` (siguen abriendo en pestaña nueva, como en el original, para no
  perder la plancha en curso), y se quita el `<script>` que inyecta Cloudflare (`/cdn-cgi/…`).
- Siguen fuera, igual que en el original: Google Fonts (DM Sans, Manrope) y, solo al pulsar «Eliminar fondo»,
  Transformers.js desde jsDelivr y el modelo BEN2 (219 MB) desde Hugging Face. WhatsApp y email sin cambios.
- Actualizar si el cliente cambia la app: `node scripts/mirror-dtf-studio.mjs` (vuelve a descargar todo
  siguiendo imports, workers y recursos, y reaplica los cambios de arriba; avisa si alguno ya no encaja).
  `--check` solo informa de qué ha cambiado.
- Verificado con Playwright a 1440×900 y 390×844 contra el original: capturas idénticas, mismos textos en
  cada paso (guía, subida PNG/JPG, copias, anidado, avisos de resolución/solape/fondo, semitonos) y PNG
  exportados idénticos byte a byte (6732×11811 px, 300 ppp, RGBA con transparencia).

## Verificación

- Home: altura idéntica a la fuente: 7061 px (1440×900), 8683 px (390×844), 7421 px (1920×1080).
- Fase 1: las 125 rutas, comparadas a 1440×900 y 390×844, miden lo mismo que la fuente (250/250),
  sin desbordamiento horizontal ni errores; ningún enlace interno roto en el export.
- Sin desbordamiento horizontal, sin errores de consola ni imágenes rotas.
- Probado: megamenú + Escape, menú "más", pausar animaciones, buscador, rotación de titular,
  carrusel de trabajos, lightbox (flechas de teclado, cierre), FAQ, carrusel de equipo, menú móvil.
- Comparativas en `docs/design-references/seritene/` (izquierda: original, derecha: clon).

## Diferencias conocidas

- Carrito (`/carrito/`): clonado con la lógica de producción e icono con contador en la cabecera.
  Mejora propia que no existe en producción: botón «Vaciar carrito» con confirmación
  (`cart/CartView.tsx`, estilos en `src/app/styles/seritene/cart-extras.css`).
  Segunda mejora propia: la cantidad de cada selección se cambia en el propio carrito (`cart/QuantityEditor.tsx`).
  Al añadir, la ficha guarda en el campo opcional `reprice` (formato `seritene-cart-v1` intacto) la selección mínima
  para recalcular; `cart/repricers.ts` llama a las mismas funciones puras que la ficha (`fullprintOrder`, `printOrder`,
  `rollupOrder`/`flagOrder`/`photocallOrder`/`tentOrder`, `areaOrder`, `merchOrder`) y regenera precio, «Ver selección»
  y mensaje de WhatsApp como si se hubiera añadido con esa cantidad, respetando mínimos, múltiplos de embalaje, máximos,
  las cantidades fijas de imprenta (desplegable) y los avisos de stock. Las selecciones sin `reprice` (añadidas antes)
  muestran la cantidad fija con «Cambiar en la ficha»; las que no tienen cantidad en la ficha (DTF por metros, fichas
  estáticas de eventos) siguen «a confirmar». Comprobación: `node scripts/check-cart-reprice.mjs`.
  Tercera mejora propia: «Enviar por email» junto a WhatsApp (`mailto:` con el mismo `cartMessage()`; si el enlace
  pasaría de `MAILTO_MAX`, un texto corto que pide adjuntar el resumen descargado) y el bloque «Qué pasa después»
  (`orderSteps`, `logoHint` y `typicalLeadTime` —vacío hasta que el cliente dé un plazo— en `content.ts`).
- Contacto: el formulario de `/contacto/` ofrece también «Enviar por email». Dirección completa (NAP) visible en el
  pie y en `/contacto/` desde `contact.address` (`content.ts`), con enlace a Google Maps por nombre y dirección.
  Sin horario hasta tenerlo del cliente (campo comentado en `contact`).
- JSON-LD: el layout publica una vez el grafo sitewide de producción (`SiteJsonLd.tsx`: LocalBusiness, logo,
  WebSite y los 8 Service) con `geo` y `hasMap` añadidos; las fichas enlazan a `/#organization` y `/#website`.
- Buscador: **ya no es paridad con producción** (diferencia intencionada). El índice
  (`public/sites/seritene/shop-data/search-index.json`, 2119 registros, ~177 KB comprimido) sigue saliendo de
  `/api/search` con `scripts/extract-search-index.mjs`, pero la relevancia es propia (`shop/searchIndex.ts`,
  utilidades de texto en `shop/textMatch.ts`): nombre y tipo de producto pesan mucho más que la descripción,
  exacta > prefijo > dentro de palabra, plurales y sinónimos del sector, «niño/mujer/hombre» según las tallas y el
  nombre de los modelos Roly/JHK (campo `a` del índice, `scripts/lib/search-hints.mjs`; se actualiza sin red con
  `node scripts/refresh-search-hints.mjs`), corrección de erratas y, en la página y en el desplegable de la
  cabecera, productos primero, accesos a categorías/servicios y las guías aparte (máx. 3). Lo comprueba un test
  de calidad con consultas reales del sector (`npm run check:search`, incluido en `npm run check`); el antiguo
  `check-search.mjs` y sus fixtures de producción se retiraron.
- `/catalogos/` muestra una foto de la primera página del catálogo.
- Las páginas `?pagina=N` muestran la página 1 en el HTML estático y cargan la pedida en el navegador.

- El titular rotativo y los carruseles automáticos dependen del tiempo, así que una captura puede
  mostrar otra frase u otra tarjeta que el original en el mismo instante.
- Todas las páginas del sitemap están clonadas; ningún enlace del clon apunta a una ficha de seritene.com.

## Mejoras de la agencia sobre producción (SEO, accesibilidad y rendimiento)

- **`/ropa-laboral/` → `/ropa/laboral/`.** Eran la misma página (mismo título y texto, ambas con canonical propia y
  en el sitemap). Se conserva `/ropa/laboral/`: es la que enlaza el megamenú de todas las páginas, cuelga de `/ropa/`
  como el resto de categorías y es el listado completo. En el clon, `/ropa-laboral/` es una página de redirección
  (meta refresh + canonical a `/ropa/laboral/` + `noindex` + enlace visible), porque la exportación estática no puede
  responder 301; los enlaces internos van directos a `/ropa/laboral/` (`REDIRECTS` en `routes.ts`, que `SiteLink`
  aplica también a los datos de producción, como el índice del buscador).
  **En producción hay que responder `301` de `/ropa-laboral/` a `/ropa/laboral/`, quitarla del sitemap y apuntar el
  nodo `#service` del LocalBusiness (`hasOfferCatalog`) a `/ropa/laboral/`.**
- **H1 con palabra clave** en las páginas de servicio cuyo H1 era un lema: `/textil-personalizado/`, `/rotulacion/`,
  `/diseno-grafico/`, `/banderas-rollups/`, `/imprenta/`, `/fullprint/`, `/soportes-publicitarios/` y `/servicios/`
  («Imprenta en Tenerife», «Rotulación de vehículos, escaparates y lonas en Tenerife»…). El H1 ocupa el sitio del
  antetítulo, con su aspecto, y el lema sigue igual como párrafo grande (`.kw-kicker` / `.kw-slogan` en
  `src/app/styles/seritene/a11y-fixes.css`). `/rotulacion/` tiene además apartados de vehículos, escaparates y
  vinilo, lonas y rótulos.
- **Contraste:** el verde de marca `#43b02a` se mantiene en botones, fondos e iconos; como color de texto sobre fondo
  claro se usa `#267d16`. Aviso de stock bajo y textos grises pequeños oscurecidos hasta 4,5:1. Todo en
  `a11y-fixes.css` (las hojas de producción no se tocan). Queda fuera la maqueta decorativa del programa en
  `/dtf-x-metros/` y los textos blancos sobre fondo verde (tarjeta Roly de `/catalogos/`, «Ponemos tu logo…» de la home).
- **Megamenú:** Escape devuelve el foco al botón que abrió el panel (o a la hamburguesa en móvil) y el panel se cierra
  si el foco sale de la cabecera. En las fichas, el foco de teclado de las muestras de color (contorno negro
  discontinuo) se distingue del color seleccionado (anillo verde).
- **Imágenes:** las 8 fotos de colección de `/soportes-publicitarios/` (PNG de 1,6–2,5 MB, como en producción) se sirven
  en WebP de 1254 y 640 px con `srcset` (`coleccion-*.webp`, `coleccion-*-640.webp`, generadas con sharp). Los PNG se
  conservan porque `soportes/areaPricing.ts` los usa como miniatura del carrito. En los listados de productos, las dos
  primeras fotos (primera fila en móvil, donde está el LCP) se cargan sin `lazy` y con `fetchpriority="high"`; con
  más fotos no diferidas, React las precarga todas antes que el CSS y el LCP simulado empeora.

## Páginas por zona (`/zonas/`) — NUEVAS, no existen en producción

Hub `/zonas/` («Personalización textil y publicidad en toda Tenerife y Canarias») y cuatro zonas de Tenerife:
`/zonas/santa-cruz-de-tenerife/`, `/zonas/la-laguna/`, `/zonas/puerto-de-la-cruz/` (norte: Puerto de la Cruz, Los
Realejos, La Orotava) y `/zonas/adeje/` (sur: Adeje, Costa Adeje, Arona, Los Cristianos). Las otras islas son una
sección del hub (envío a Canarias), sin página por isla. Datos en `pages/zonePages.ts`, plantilla en
`pages/ZonePage.tsx`, rutas en `src/app/zonas/` (`generateStaticParams`, `dynamicParams = false`), estilos en
`zones.css`. Enlazadas desde el pie («Zonas de servicio»), `/contacto/` («¿Dónde trabajamos?»), el mapa web y entre sí.

- **SEO técnico:** canonical a `https://seritene.com/zonas/<slug>/`; JSON-LD `Service` con `areaServed` (`City`
  contenida en Tenerife) y `provider` → `/#organization`, `BreadcrumbList` y `FAQPage` solo con las tres preguntas
  visibles. **No** hay `LocalBusiness` por zona: el único local es el taller de La Orotava.
- **Solo datos reales:** dirección del taller y email de `content.ts`, envío 6 € / gratis desde 199 € (sin IGIC),
  formatos de logo y WhatsApp. Sin clientes, cifras, plazos, años ni distancias (no se ha calculado una distancia
  por carretera fiable). Los perfiles de cliente son generales («servicios habituales para…») y los trabajos reales
  no se atribuyen a ninguna zona. **Antes de publicar en producción, que el cliente confirme:** el envío de 6 € para
  todas las islas, la recogida en taller sin horario publicado y la posibilidad de enseñar muestras en el taller.
- **Política anti-doorway:** no añadir zonas copiando otra y cambiando el nombre. Una zona nueva solo si hay demanda
  real y contenido propio (perfiles, servicios enlazados, consejo y respuestas distintos), con **al menos un 60 % de
  texto diferente** frente a cada zona existente (medido con 4-gramas de palabras del texto visible de `<main>`; con las
  cuatro actuales el mínimo es ~74 % con todo el `<main>` y ~84 % sin el bloque de trabajos ni el cuadro de datos
  comunes). Si una zona no da para eso, va como mención en el hub, no como página.

## Páginas nuevas de técnicas y servicios (no existen en producción)

Seis páginas creadas en el clon, una por búsqueda local: `/serigrafia/`, `/bordado/`, `/dtf/`, `/rotulacion-vehiculos/`,
`/vinilo-escaparates/` y `/equipaciones-deportivas/`. Datos en `pages/servicePages.ts` (`newServicePages`) con la
plantilla `ServicePage` ampliada: bloques de guía visibles (`sections`), comparativa (`comparison`), llamada final con
WhatsApp y correo prellenados (`cta`, mensajes en `whatsappLinks` de `content.ts`) y JSON-LD propio (`schema`:
`BreadcrumbList` + `FAQPage` solo con las preguntas visibles). El nodo `Service` de cada una entra en el grafo global
(`SiteJsonLd`, `hasOfferCatalog`). El contenido sale del propio sitio (guías del blog, `/rotulacion/`, FAQ, marcaje DTF
de las fichas, tejidos fullprint, imantado impreso); sin precios, plazos ni mínimos que el sitio no diga. Enlaces:
mapa web, `/servicios/`, columna «Técnicas y servicios» del pie, `related` de `/textil-personalizado/` y `/rotulacion/`
y artículos del blog relacionados. En el buscador entran como apartado «SERVICIO» desde
`scripts/lib/search-index-build.mjs` (`localPageRecords`; `node scripts/refresh-search-hints.mjs` las actualiza sin red).

**Al publicarlas en seritene.com hay que:**
- Crear las seis rutas en producción con el mismo contenido y canonical, y añadirlas al `sitemap.xml`.
- Añadirlas al índice de `/api/search` (hoy solo existen en el índice estático del clon).
- Vigilar la canibalización con el blog: `/serigrafia/` y `/blog/serigrafia-tenerife/` comparten palabra clave
  («Serigrafía textil en Tenerife»); igual `/dtf/`, `/serigrafia/` y `/bordado/` con `/blog/dtf-serigrafia-bordado/`,
  y `/equipaciones-deportivas/` con `/fullprint/` y `/blog/fullprint-tenerife/`. Las páginas de servicio son la
  versión comercial (presupuesto) y enlazan a las guías como lectura; si en Search Console una guía compite por la
  consulta comercial, cambiar el título de la guía hacia lo informativo («cómo funciona…») antes que fusionar.
  `/dtf/` (prendas personalizadas) y `/dtf-x-metros/` (transfers por metros) se enlazan entre sí y explican la
  diferencia; comprobar que no se pisan en «dtf tenerife».
- Confirmar con el cliente las afirmaciones marcadas en el informe (colocación de vinilos, bordado, transfers).

## Fichas de producto (Stamina, Roly, JHK)

Las tres marcas usan el mismo componente de producción (`ShopProduct`, chunk `shop-product`), portado en
`merch/ShopProduct.tsx` con la marca como prop:

- **Precio de Roly**: igual que Stamina. La ficha trae una tarifa de caché (solo 94 de 407 la tienen) y al cargar
  pide `/api/gor?action=pricing&brand=roly&modelList=<modelo>`: tarifa por SKU (`unit`/`pack`/`box` según el
  embalaje; las tallas grandes y algunos colores tienen su propia tarifa, p. ej. 3XL o blanco frente a color),
  descuento por cantidad total (5 % desde 5 uds. … 19 % desde 2.500) y marcajes de `marking-prices` (DTF A6–A3 por
  tramos, descuento por varios marcajes textiles). Si la respuesta llega sin tarifa (`available: false`, p. ej.
  ASSEN 0201), la tarifa del SKU se sustituye por nada y el precio queda «A confirmar»: el refresco guarda esos SKU
  con tarifa −1 para reproducirlo. El «Desde» del listado sale de esa misma tarifa.
- **JHK**: tarifa manual (`basis: "manual-unit"`) en la ficha, sin llamadas a la API, «Stock a consultar».
- **Conjuntos** (chándales y conjuntos camiseta + pantalón, categoría `chnd` o descripción): la personalización
  se agrupa por prenda («Marcaje de chaqueta», «Marcaje de pantalón»), novedad del despliegue de noviembre.
- Contexto de la ficha (categoría en las migas, «Antes de elegir», personalización, entrega en Canarias y enlaces)
  viene en las props `context` de producción y se guarda con cada ficha.
- Etiqueta «Talla» (ropa) o «Formato» (Stamina); migas «Ropa» o «Merchandising».

Producción carga además `analytics-consent` (banner de cookies con Google Analytics 4 vía Google Tag Manager,
solo en seritene.com y con consentimiento). El clon no lo incluye: no añade analítica de terceros.
