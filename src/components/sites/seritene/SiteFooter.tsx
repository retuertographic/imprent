/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { asset, contact, mapsUrl, whatsappLinks } from "./content";
import { BrandCta } from "./BrandCta";
import { SiteLink } from "./SiteLink";

const explore: [string, string][] = [
  ["Ropa personalizada", "/ropa/"],
  ["Técnicas textiles", "/textil-personalizado/"],
  ["Fullprint", "/fullprint/"],
  ["DTF x metros", "/dtf-x-metros/"],
  ["Imprenta", "/imprenta/"],
  ["Soportes publicitarios", "/soportes-publicitarios/"],
  ["Productos y configurador", "/productos/"],
  ["Merchandising", "/merchandising/"],
  ["Eventos y premios", "/eventos/"],
  ["Todos los servicios", "/servicios/"],
];

/** Técnicas y servicios con página propia (pages/servicePages.ts). */
const techniques: [string, string][] = [
  ["Serigrafía", "/serigrafia/"],
  ["Bordado", "/bordado/"],
  ["Impresión DTF", "/dtf/"],
  ["Equipaciones deportivas", "/equipaciones-deportivas/"],
  ["Rotulación de vehículos", "/rotulacion-vehiculos/"],
  ["Vinilo para escaparates", "/vinilo-escaparates/"],
];

const company: [string, string][] = [
  ["Nuestro equipo", "/sobre-nosotros/"],
  ["Trabajos reales", "/trabajos/"],
  ["Nuestros valores", "/nuestros-valores/"],
  ["Catálogos", "/catalogos/"],
  ["Ideas y guías", "/blog/"],
  ["Zonas de servicio", "/zonas/"],
  ["Contacto", "/contacto/"],
];

export function SiteFooter() {
  return (
    <>
      <BrandCta />
      <footer className="brand-footer">
        <div className="wrap footer-grid footer-grid-5">
          <div>
            <Link href="/" className="footer-original-logo" aria-label="Seritene, inicio">
              <img
                src={asset("/seritene-original-white.png")}
                alt="Seritene · Creaciones Publicitarias"
                width={714}
                height={500}
                loading="lazy"
              />
            </Link>
            <p>
              Textil, ideas y mucho oficio.
              <br />
              Desde Tenerife, para Canarias.
            </p>
            <a href={contact.instagram} target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
          <div>
            <strong>Explora</strong>
            {explore.map(([name, href]) => (
              <SiteLink key={href} href={href} className={href === "/dtf-x-metros/" ? "dtf-nav-link" : undefined}>
                {name}
              </SiteLink>
            ))}
          </div>
          <div>
            <strong>Técnicas y servicios</strong>
            {techniques.map(([name, href]) => (
              <SiteLink key={href} href={href}>
                {name}
              </SiteLink>
            ))}
          </div>
          <div>
            <strong>Seritene</strong>
            {company.map(([name, href]) => (
              <SiteLink key={href} href={href}>
                {name}
              </SiteLink>
            ))}
          </div>
          <div>
            <strong>Hablemos</strong>
            <a href={`tel:${contact.phone}`}>{contact.displayPhone}</a>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={mapsUrl} target="_blank" rel="noreferrer" className="footer-address">
              <address>
                {contact.address.street}
                <br />
                {contact.address.postalCode} {contact.address.locality}
                <br />
                {contact.address.region}
              </address>
              <span className="sr-only"> (ver en Google Maps)</span>
            </a>
            <a href={contact.whatsapp} target="_blank" rel="noreferrer">
              Escríbenos por WhatsApp
            </a>
          </div>
        </div>
        <div className="wrap footer-bottom">
          <span>© {new Date().getFullYear()} Seritene</span>
          <div>
            <SiteLink href={"/aviso-legal/"}>Aviso legal</SiteLink>
            <SiteLink href={"/politica-privacidad/"}>Privacidad</SiteLink>
            <SiteLink href={"/mapa-web/"}>Mapa web</SiteLink>
          </div>
        </div>
      </footer>
      <a
        className="seritene-chat-float"
        href={whatsappLinks.order}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Hablar con Seritene por WhatsApp (se abre en otra pestaña)"
      >
        <img src={asset("/whatsapp-white.svg")} width={28} height={28} alt="" aria-hidden="true" />
      </a>
      <SiteLink
        className="seribot-float"
        href={"/encuentra-tu-producto/"}
        aria-label="Seribot: abre el asistente para encontrar tu producto"
        title="Encuentra lo que necesitas en cuatro preguntas"
      >
        <img src={asset("/seribot-floating-176.webp")} alt="" aria-hidden="true" width={88} height={88} loading="lazy" />
        <span>¿Te ayudo?</span>
      </SiteLink>
    </>
  );
}
