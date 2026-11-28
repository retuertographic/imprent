import { ArrowUpRight, MapPin, MessageCircle, Package, Plus, Upload } from "lucide-react";
import { ORIGIN, contact, mapsUrl, whatsappLinks } from "../content";
import { ORG_ID } from "../SiteJsonLd";
import { SiteLink } from "../SiteLink";
import { WorkShowcase } from "../WorkShowcase";
import { Breadcrumbs, FaqSection, PageIntro, pad2 } from "./common";
import { pageMetadata } from "./meta";
import { ZONES_PATH, zonePages, zonePath, zonesHub, type ZonePageData } from "./zonePages";

const HUB_CRUMB = "Zonas de servicio";

export const zoneMetadata = (zone: ZonePageData) => pageMetadata(zonePath(zone), zone.metaTitle, zone.metaDescription);
export const zonesHubMetadata = () => pageMetadata(ZONES_PATH, zonesHub.metaTitle, zonesHub.metaDescription);

function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const crumbList = (items: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: `${ORIGIN}${path}` })),
});

const tenerife = { "@type": "AdministrativeArea", name: "Tenerife" };

/** Service (sin LocalBusiness: no hay local en la zona) + BreadcrumbList + FAQPage con las preguntas visibles. */
const zoneJsonLd = (zone: ZonePageData) => {
  const url = `${ORIGIN}${zonePath(zone)}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: zone.h1,
        serviceType: "Personalización textil, merchandising y soportes publicitarios",
        description: zone.metaDescription,
        url,
        provider: { "@id": ORG_ID },
        areaServed: zone.areaServed.map((area) => ({ "@type": area.type, name: area.name, containedInPlace: tenerife })),
      },
      crumbList([
        ["Inicio", "/"],
        [HUB_CRUMB, ZONES_PATH],
        [zone.name, zonePath(zone)],
      ]),
      {
        "@type": "FAQPage",
        mainEntity: zone.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: { "@type": "Answer", text: faq.a },
        })),
      },
    ],
  };
};

const hubJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    crumbList([
      ["Inicio", "/"],
      [HUB_CRUMB, ZONES_PATH],
    ]),
    {
      "@type": "ItemList",
      name: "Zonas de servicio de Seritene en Tenerife",
      itemListElement: zonePages.map((zone, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: zone.h1,
        url: `${ORIGIN}${zonePath(zone)}`,
      })),
    },
  ],
};

/** Datos reales comunes: dónde recoger, cuánto cuesta el envío y cómo mandar el logo. */
function ZoneFacts() {
  return (
    <ul className="zone-facts">
      <li>
        <MapPin size={22} aria-hidden="true" />
        <span>
          <strong>Recogida en el taller</strong>
          <a href={mapsUrl} target="_blank" rel="noreferrer">
            {contact.address.street}, {contact.address.postalCode} {contact.address.locality}
            <span className="sr-only"> (ver en Google Maps)</span>
          </a>
        </span>
      </li>
      <li>
        <Package size={22} aria-hidden="true" />
        <span>
          <strong>Envío a domicilio</strong>6 € por pedido · gratis desde 199 € (sin IGIC)
        </span>
      </li>
      <li>
        <Upload size={22} aria-hidden="true" />
        <span>
          <strong>Tu logo</strong>Por WhatsApp o a {contact.email} · PNG, PDF, AI o SVG
        </span>
      </li>
    </ul>
  );
}

function ZoneActions() {
  return (
    <div className="zone-actions">
      <a className="brand-button" href={whatsappLinks.order} target="_blank" rel="noopener noreferrer">
        Escríbenos por WhatsApp <MessageCircle size={17} />
      </a>
      <SiteLink className="text-cta" href="/contacto/">
        Otras formas de contacto
      </SiteLink>
    </div>
  );
}

/** /zonas/<slug>/ */
export function ZonePage({ zone }: { zone: ZonePageData }) {
  const others = zonePages.filter((z) => z.slug !== zone.slug);
  return (
    <main id="contenido" className="brand-main zone-page">
      <JsonLd data={zoneJsonLd(zone)} />
      <Breadcrumbs items={[{ label: HUB_CRUMB, href: ZONES_PATH }, { label: zone.name }]} />
      <PageIntro
        h1={zone.h1}
        title={
          <>
            <span>{zone.slogan[0]}</span> <em>{zone.slogan[1]}</em>
          </>
        }
      >
        {zone.intro}
      </PageIntro>
      <div className="wrap">
        <ZoneActions />
      </div>

      <section className="wrap zone-serve" aria-labelledby="zona-atencion">
        <div>
          <p className="eyebrow">CÓMO TE ATENDEMOS DESDE LA OROTAVA</p>
          <h2 id="zona-atencion">{zone.serve.title}</h2>
          {zone.serve.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <ZoneFacts />
      </section>

      <section className="wrap zone-profiles" aria-labelledby="zona-servicios">
        <p className="eyebrow">SERVICIOS HABITUALES</p>
        <h2 id="zona-servicios">{zone.profilesTitle}</h2>
        <div className="zone-profile-grid">
          {zone.profiles.map((profile, i) => (
            <article key={profile.title}>
              <span className="zone-num">{pad2(i + 1)}</span>
              <h3>{profile.title}</h3>
              <p>{profile.text}</p>
              <ul>
                {profile.links.map((link) => (
                  <li key={link.href}>
                    <SiteLink href={link.href}>
                      {link.label} <ArrowUpRight size={15} aria-hidden="true" />
                    </SiteLink>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <aside className="zone-tip">
          <h3>{zone.tip.title}</h3>
          <p>{zone.tip.text}</p>
        </aside>
      </section>

      <WorkShowcase category={zone.works} title={zone.worksTitle} />
      <FaqSection faqs={zone.faqs} />

      <section className="wrap related-services zone-others" aria-labelledby="zona-otras">
        <p className="eyebrow" id="zona-otras">
          OTRAS ZONAS DE TENERIFE
        </p>
        <div>
          {others.map((z) => (
            <SiteLink key={z.slug} href={zonePath(z)}>
              {z.name}
              <Plus size={20} />
            </SiteLink>
          ))}
          <SiteLink href={ZONES_PATH}>
            Toda Tenerife y otras islas
            <Plus size={20} />
          </SiteLink>
        </div>
      </section>
    </main>
  );
}

/** /zonas/ */
export function ZonesHub() {
  const hub = zonesHub;
  return (
    <main id="contenido" className="brand-main zone-page">
      <JsonLd data={hubJsonLd} />
      <Breadcrumbs items={[{ label: HUB_CRUMB }]} />
      <PageIntro
        h1={hub.h1}
        title={
          <>
            <span>{hub.slogan[0]}</span> <em>{hub.slogan[1]}</em>
          </>
        }
      >
        {hub.intro}
      </PageIntro>
      <div className="wrap">
        <ZoneActions />
      </div>

      <section className="wrap zone-profiles" aria-labelledby="zonas-tenerife">
        <p className="eyebrow">TENERIFE</p>
        <h2 id="zonas-tenerife">Zonas con página propia</h2>
        <div className="zone-card-grid">
          {zonePages.map((zone) => (
            <SiteLink key={zone.slug} className="zone-card" href={zonePath(zone)}>
              <strong>{zone.name}</strong>
              <span>{zone.card}</span>
              <span className="zone-card-more">
                Ver zona <ArrowUpRight size={16} aria-hidden="true" />
              </span>
            </SiteLink>
          ))}
        </div>
        <p className="zone-rest">{hub.restOfTenerife}</p>
      </section>

      <section className="wrap zone-serve" aria-labelledby="zonas-proceso">
        <div>
          <p className="eyebrow">ASÍ TRABAJAMOS</p>
          <h2 id="zonas-proceso">Desde el taller, a donde lo necesites.</h2>
          <ol className="zone-steps">
            {hub.steps.map((step, i) => (
              <li key={step.title}>
                <span className="zone-num">{pad2(i + 1)}</span>
                <span>
                  <strong>{step.title}</strong>
                  {step.text}
                </span>
              </li>
            ))}
          </ol>
        </div>
        <ZoneFacts />
      </section>

      <section className="wrap zone-islands" aria-labelledby="zonas-islas">
        <p className="eyebrow">CANARIAS</p>
        <h2 id="zonas-islas">{hub.islands.title}</h2>
        <p>{hub.islands.text}</p>
        <ul aria-label="Islas a las que enviamos">
          {hub.islands.islands.map((island) => (
            <li key={island}>{island}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}
