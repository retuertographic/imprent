import "./styles/seritene/home.css";
import "./styles/seritene/home-projects.css";
import "./styles/seritene/home-team.css";
import "./styles/seritene/home-v2.css";
import { HomeHero } from "@/components/sites/seritene/HomeHero";
import { HomeMotion } from "@/components/sites/seritene/HomeMotion";
import { HomeProjects } from "@/components/sites/seritene/HomeProjects";
import {
  AudiencesSection,
  ConfidenceSection,
  FinalSection,
  HelpSection,
  SocialSection,
} from "@/components/sites/seritene/HomeSections";
import { HomeTeam } from "@/components/sites/seritene/HomeTeam";
import { UnboxHero } from "@/components/sites/seritene/UnboxHero";

/**
 * Portada: primero lo que hace falta para comprar (qué hacemos, categorías con precio «desde», cómo se pide
 * y garantías, en `HomeHero`); después trabajos, confianza, para quién, taller, equipo y dudas; la caja
 * animada cierra como momento de marca antes de la llamada final.
 */
export default function Home() {
  return (
    <>
      <main id="contenido" className="brand-main bold-home">
        <HomeMotion>
          <HomeHero />
          <HomeProjects />
          <ConfidenceSection />
          <AudiencesSection />
          <SocialSection />
          <HomeTeam />
          <HelpSection />
          <UnboxHero />
          <FinalSection />
        </HomeMotion>
      </main>
    </>
  );
}
