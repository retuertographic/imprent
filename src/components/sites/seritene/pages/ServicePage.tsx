/* eslint-disable @next/next/no-img-element */
import { ArrowUpRight, Check, Mail, MessageCircle, Plus } from "lucide-react";
import { ORIGIN, asset, mailtoUrl } from "../content";
import { SiteLink } from "../SiteLink";
import { WorkShowcase } from "../WorkShowcase";
import { Breadcrumbs, FaqSection, pad2, type Crumb } from "./common";
import { pageMetadata } from "./meta";
import type { ServiceComparison, ServiceCta, ServiceLink, ServicePageData, ServiceSection } from "./servicePages";
import { TechniqueExplorer } from "./TechniqueExplorer";

export const serviceMetadata = (page: ServicePageData) => pageMetadata(page.path, page.metaTitle, page.metaDescription);

/**
 * JSON-LD propio de la página (solo con `schema`): migas y FAQPage con las preguntas visibles. El nodo
 * `Service` (`…#service`, con `provider` → `/#organization`) está en el grafo global de SiteJsonLd.
 */
export function serviceJsonLd(page: ServicePageData) {
  const url = `${ORIGIN}${page.path}`;
  const crumbs = [{ name: "Inicio", path: "/" }, ...(page.parent ? [{ name: page.parent.label, path: page.parent.href }] : []), { name: page.crumb, path: page.path }];
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: `${ORIGIN}${c.path}` })),
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        url,
        inLanguage: "es",
        about: { "@id": `${url}#service` },
        mainEntity: page.faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}

function LinkChips({ links }: { links: ServiceLink[] }) {
  return (
    <div className="service-guide-links">
      {links.map((link) => (
        <SiteLink key={link.href} href={link.href}>
          {link.label}
          <ArrowUpRight size={15} />
        </SiteLink>
      ))}
    </div>
  );
}

/** Bloques «qué es / cuándo elegirla / cómo pedir…» (texto visible, sin acordeones). */
function ServiceGuide({ sections }: { sections: ServiceSection[] }) {
  return (
    <section className="wrap service-guide">
      {sections.map((section, i) => {
        const List = section.ordered ? "ol" : "ul";
        return (
          <article className="service-guide-row" key={section.title}>
            <header>
              <span>{pad2(i + 1)}</span>
              {section.eyebrow && <p className="eyebrow">{section.eyebrow}</p>}
              <h2>{section.title}</h2>
            </header>
            <div>
              {section.list && (
                <List className={section.ordered ? "service-steps" : "service-checks"}>
                  {section.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </List>
              )}
              {section.paragraphs?.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {section.links && <LinkChips links={section.links} />}
            </div>
          </article>
        );
      })}
    </section>
  );
}

function ComparisonTable({ comparison }: { comparison: ServiceComparison }) {
  const [first, ...rest] = comparison.headers;
  return (
    <section className="wrap service-compare" aria-labelledby="service-compare-title">
      <div className="service-compare-head">
        {comparison.eyebrow && <p className="eyebrow">{comparison.eyebrow}</p>}
        <h2 id="service-compare-title">{comparison.title}</h2>
        {comparison.intro && <p>{comparison.intro}</p>}
      </div>
      <table>
        <thead>
          <tr>
            {comparison.headers.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.rows.map(([name, ...cells], i) => (
            <tr key={name} className={i === comparison.highlight ? "is-current" : undefined}>
              <th scope="row" data-label={first}>
                {name}
              </th>
              {cells.map((cell, k) => (
                <td key={rest[k]} data-label={rest[k]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {comparison.links && <LinkChips links={comparison.links} />}
    </section>
  );
}

function ContactCta({ cta }: { cta: ServiceCta }) {
  return (
    <section className="wrap service-contact-cta" aria-labelledby="service-contact-title">
      <div>
        <p className="eyebrow">PIDE TU PRESUPUESTO</p>
        <h2 id="service-contact-title">{cta.title}</h2>
        <p>{cta.text}</p>
      </div>
      <div className="service-contact-actions">
        <a className="brand-button" href={cta.whatsapp} target="_blank" rel="noreferrer">
          <MessageCircle size={18} /> Escríbenos por WhatsApp
        </a>
        <a className="service-contact-mail" href={mailtoUrl(cta.mailSubject, cta.mailBody)}>
          <Mail size={17} /> Prefiero escribir un correo
        </a>
        <SiteLink className="text-cta" href="/contacto/">
          Ver todas las formas de contacto
        </SiteLink>
      </div>
    </section>
  );
}

/** Plantilla común de las páginas de servicio. */
export function ServicePage({ page }: { page: ServicePageData }) {
  const crumbs: Crumb[] = [...(page.parent ? [page.parent] : []), { label: page.crumb }];
  return (
    <main id="contenido" className="brand-main">
      {page.schema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd(page)).replace(/</g, "\\u003c") }} />
      )}
      <Breadcrumbs items={crumbs} />
      <section className={`service-hero wrap ${page.dark ? "service-hero-dark" : ""}`}>
        <div>
          {/* H1 descriptivo con aspecto de antetítulo; el lema conserva el aspecto del antiguo H1. */}
          <h1 className="eyebrow kw-kicker">{page.h1}</h1>
          <p className="kw-slogan">
            <span>{page.title[0]}</span>
            <em>{page.title[1]}</em>
          </p>
          <p>{page.intro}</p>
          {page.cta ? (
            <a className="brand-button" href={page.cta.whatsapp} target="_blank" rel="noreferrer">
              Pedir presupuesto por WhatsApp <Plus size={17} />
            </a>
          ) : (
            <SiteLink className="brand-button" href="/contacto/">
              Pedir asesoramiento <Plus size={17} />
            </SiteLink>
          )}
        </div>
        <figure className={page.image.productMockup ? "service-product-mockup" : undefined}>
          <img
            src={asset(page.image.src)}
            alt={page.image.alt}
            width={page.image.width ?? 1536}
            height={page.image.height ?? 1024}
            fetchPriority="high"
          />
          <figcaption>Inspiración visual · Las opciones se adaptan a tu proyecto</figcaption>
        </figure>
      </section>
      <div className="wrap service-tags">
        {page.tags.map((tag) => (
          <span key={tag}>
            <Check size={16} />
            {tag}
          </span>
        ))}
      </div>
      {page.sections && <ServiceGuide sections={page.sections} />}
      {page.comparison && <ComparisonTable comparison={page.comparison} />}
      {page.story && page.story.length > 0 && (
        <section className="wrap section-pad service-story">
          <div className="sticky-title">
            {page.storyEyebrow && <p className="eyebrow">{page.storyEyebrow}</p>}
            <h2>
              Hecho a la medida
              <br />
              de tu proyecto.
            </h2>
            {page.storyCta && (
              <SiteLink className="text-cta" href={page.storyCta.href}>
                {page.storyCta.label}
              </SiteLink>
            )}
          </div>
          <div>
            {page.story.map((row, i) => (
              <details className="story-row" key={row.title}>
                <summary className="service-detail-toggle">
                  <span>{pad2(i + 1)}</span>
                  <h3>{row.title}</h3>
                  <Plus size={20} />
                </summary>
                <p>{row.text}</p>
              </details>
            ))}
          </div>
        </section>
      )}
      {page.works && <WorkShowcase category={page.works} title={page.worksTitle} />}
      {page.techniques && <TechniqueExplorer />}
      <FaqSection faqs={page.faqs} />
      {page.cta && <ContactCta cta={page.cta} />}
      <section className="wrap related-services">
        <p className="eyebrow">TU IDEA PUEDE SEGUIR CRECIENDO</p>
        <div>
          {page.related.map((link) => (
            <SiteLink key={link.href} href={link.href}>
              {link.label}
              <Plus size={20} />
            </SiteLink>
          ))}
        </div>
      </section>
    </main>
  );
}
