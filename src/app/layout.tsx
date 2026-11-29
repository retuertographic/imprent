import type { Metadata } from "next";
// Estilos de producción de seritene.com (incluyen Tailwind v4 ya compilado).
// Se importan por separado para que el plugin de Tailwind no los reprocese.
import "./styles/seritene/base.css";
import "./styles/seritene/site-shell.css";
import "./styles/seritene/mega-menu.css";
import "./styles/seritene/contact-extras.css";
import "./styles/seritene/ux-improvements.css";
import "./styles/seritene/a11y-fixes.css";
import "./styles/seritene/product-seo.css";
import "./styles/seritene/search.css";
import "./styles/seritene/listing-filters.css";
import "./styles/seritene/work-gallery.css";
import "./styles/seritene/design-step.css";
import "./styles/seritene/zones.css";
import "./styles/seritene/landing.css";
import { RevealMotion } from "@/components/sites/seritene/RevealMotion";
import { SiteFooter } from "@/components/sites/seritene/SiteFooter";
import { SiteHeader } from "@/components/sites/seritene/SiteHeader";
import { SiteJsonLd } from "@/components/sites/seritene/SiteJsonLd";

export const metadata: Metadata = {
  metadataBase: new URL("https://seritene.com"),
  title: {
    default: "Seritene | Textil personalizado y merchandising en Tenerife",
    template: "%s | Seritene",
  },
  description:
    "Ropa personalizada, camisetas fullprint, merchandising e imprenta en Tenerife. Consulta stock y precios según cantidad y marcaje, y solicita tu pedido por WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body>
        <SiteJsonLd />
        <SiteHeader />
        {children}
        <SiteFooter />
        <RevealMotion />
      </body>
    </html>
  );
}
