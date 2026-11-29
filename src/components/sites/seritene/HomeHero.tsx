/* eslint-disable @next/next/no-img-element */
import { ArrowRight, Check, MessageCircle, Ruler, Search } from "lucide-react";
import { BASE_PATH, homeHeroProofs, homeOrderSteps, whatsappLinks } from "./content";
import { formatFrom, homeCategories } from "./homeCategories";
import { SiteLink } from "./SiteLink";

/**
 * Primera pantalla de la portada (componente de servidor: los importes «Pedido desde» se calculan al generar
 * el sitio en `homeCategories.ts`). En 390×844 y 1440×900 se ve qué hace Seritene (H1 y subtítulo), las
 * categorías con el importe de su pedido más pequeño, cómo se pide y la franja de garantías.
 *
 * Imágenes: el LCP es el H1 (texto), así que ninguna lleva `fetchpriority="high"`. Las cuatro primeras
 * tarjetas cargan sin diferir (la primera fila en escritorio, las dos primeras filas en móvil); el resto,
 * `lazy` (también están en pantalla, pero no compiten con la hoja de estilos ni las fuentes).
 */
export function HomeHero() {
  return (
    <section className="home-offer" aria-labelledby="home-offer-title">
      <div className="home-offer-wrap">
        <div className="home-offer-copy" data-measure="value">
          <p className="home-offer-kicker">SERITENE® · FÁBRICA DE IDEAS · LA OROTAVA</p>
          <h1 id="home-offer-title">
            Ropa personalizada, merchandising e imprenta <em>en Tenerife.</em>
          </h1>
          <p className="home-offer-lead">
            Tu logo en camisetas, uniformes, regalos de empresa, impresos y soportes publicitarios.{" "}
            <span className="home-offer-lead-more">Serigrafía, bordado, DTF y sublimación en nuestro taller, para toda Canarias.</span>
          </p>
          <form className="home-offer-search" role="search" action={`${BASE_PATH}/productos/`}>
            <label className="sr-only" htmlFor="hero-search">
              Busca lo que necesitas: productos, servicios y apartados
            </label>
            <input
              id="hero-search"
              type="search"
              required
              minLength={2}
              maxLength={100}
              placeholder="Busca lo que necesitas"
              autoComplete="off"
              name="q"
            />
            <button type="submit" aria-label="Buscar en toda la web">
              <Search size={20} aria-hidden="true" />
            </button>
          </form>
          <div className="home-offer-actions">
            <SiteLink className="edit-button" href="/productos/">
              Ver catálogo
              <ArrowRight size={17} aria-hidden="true" />
            </SiteLink>
            <a className="edit-button edit-button-outline" href={whatsappLinks.order} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={17} aria-hidden="true" />
              Pedir por WhatsApp
            </a>
          </div>
        </div>

        <ul className="home-offer-proofs" data-measure="trust" aria-label="Por qué pedir en Seritene">
          {homeHeroProofs.map((proof) => (
            <li key={proof.title}>
              <Check size={15} aria-hidden="true" />
              <span>
                <strong>{proof.title}</strong> <span>{proof.text}</span>
              </span>
            </li>
          ))}
        </ul>

        <div className="home-offer-cats" data-measure="categories">
          <h2 className="home-offer-label">
            Elige categoría <span>Importes sin IGIC ni envío</span>
          </h2>
          <ul>
            {homeCategories.map((category, i) => (
              <li key={category.href}>
                <SiteLink className="home-cat" href={category.href}>
                  <span className={`home-cat-art${category.image?.fit === "cover" ? " is-photo" : ""}`} aria-hidden="true">
                    {category.image ? (
                      <img
                        src={category.image.src}
                        srcSet={category.image.srcSet}
                        sizes={category.image.srcSet ? "(max-width:700px) 56px, 120px" : undefined}
                        alt=""
                        width={category.image.width}
                        height={category.image.height}
                        loading={i < 4 ? "eager" : "lazy"}
                        decoding="async"
                      />
                    ) : (
                      <span className="home-cat-icon">
                        <Ruler size={26} strokeWidth={1.6} />
                        <b>57 cm</b>
                      </span>
                    )}
                  </span>
                  <span className="home-cat-text">
                    <strong>{category.name}</strong>
                    <span className="home-cat-desc">{category.text}</span>
                    {category.fromCents !== null ? (
                      <span className="home-cat-price">
                        Pedido desde <b>{formatFrom(category.fromCents)}</b>
                        {category.fromLabel ? (
                          <span className="home-cat-unit" title={category.fromLabel}>
                            {category.fromLabel}
                          </span>
                        ) : null}
                      </span>
                    ) : (
                      <span className="home-cat-price is-quote">Consultar precio</span>
                    )}
                  </span>
                </SiteLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="home-offer-steps" id="como-pedir" data-measure="steps">
          <h2 className="home-offer-label">Cómo se pide</h2>
          <ol>
            {homeOrderSteps.map((step, i) => (
              <li key={step.title}>
                <span className="home-step-num" aria-hidden="true">
                  {i + 1}
                </span>
                <span>
                  <strong>{step.title}</strong>
                  <span className="home-step-text">{step.text}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>

        <p className="home-offer-note">
          «Pedido desde»: el importe del pedido más pequeño que puedes hacer en cada catálogo (la cantidad mínima
          de su producto más económico), sin IGIC ni envío; en ropa y merchandising, con un marcaje incluido.
        </p>
      </div>
    </section>
  );
}
