"use client";
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type ComponentType } from "react";
import {
  ArrowUpRight,
  Car,
  ChevronDown,
  Ellipsis,
  Flag,
  Layers,
  Medal,
  Menu,
  MessageCircle,
  Paintbrush,
  Palette,
  Pause,
  Play,
  Presentation,
  Printer,
  Ruler,
  Scissors,
  Search,
  Shirt,
  ShoppingCart,
  Signpost,
  Sparkles,
  Store,
  Trophy,
  Volleyball,
  X,
  type LucideProps,
} from "lucide-react";
import { asset, contact, navHelp, navMenu, utilityLinks, type NavEntry, type NavIcon } from "./content";
import { HeaderSearch } from "./HeaderSearch";
import { SiteLink } from "./SiteLink";
import { CartLink } from "./cart/CartLink";

const navIcons: Record<NavIcon, ComponentType<LucideProps>> = {
  serigrafia: Layers,
  bordado: Scissors,
  dtf: Sparkles,
  fullprint: Palette,
  dtfMetros: Ruler,
  rotulacion: Signpost,
  vehiculos: Car,
  escaparates: Store,
  soportes: Presentation,
  banderas: Flag,
  textil: Shirt,
  equipaciones: Volleyball,
  imprenta: Printer,
  eventos: Trophy,
  diseno: Paintbrush,
  medallas: Medal,
};

/** Mismo corte que site-shell.css: por encima, mega-menú; por debajo, menú móvil con acordeones. */
const DESKTOP_QUERY = "(min-width: 1024px)";
const subscribeDesktop = (onChange: () => void) => {
  const mq = window.matchMedia(DESKTOP_QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};
const useIsDesktop = () =>
  useSyncExternalStore(
    subscribeDesktop,
    () => window.matchMedia(DESKTOP_QUERY).matches,
    () => false,
  );

/** Entrada de la barra que corresponde a la página actual (una sola). */
function currentEntry(pathname: string): string | null {
  const own = (href: string) =>
    href === "/merchandising/"
      ? pathname.startsWith(href) && !pathname.includes("/medallas-")
      : pathname.startsWith(href);
  const direct = navMenu.find((entry) => own(entry.href));
  if (direct) return direct.name;
  const viaPanel = navMenu.find((entry) =>
    entry.groups?.some((group) => !group.compact && group.links.some((link) => pathname.startsWith(link.href))),
  );
  return viaPanel?.name ?? null;
}

function MegaPanel({
  entry,
  id,
  open,
  showImages,
  pathname,
  onNavigate,
}: {
  entry: NavEntry;
  id: string;
  open: boolean;
  showImages: boolean;
  pathname: string;
  onNavigate: () => void;
}) {
  const groups = entry.groups ?? [];
  return (
    <div
      className="ch-panel mm-panel"
      id={id}
      hidden={!open}
      onClick={(event) => {
        // Cerrar también al elegir la página en la que ya se está (no hay cambio de ruta).
        if ((event.target as Element).closest("a")) onNavigate();
      }}
    >
      <div className="ch-panel-heading">
        <span>EXPLORA {entry.name.toUpperCase()}</span>
        <SiteLink href={entry.href} className="mm-all">
          {entry.allLabel ?? "Ver todo"} <ArrowUpRight size={16} />
        </SiteLink>
      </div>
      <div className="mm-body">
        <div className={`mm-groups mm-groups-${groups.filter((g) => !g.compact).length}`}>
          {groups.map((group) => {
            const cards = group.links.some((link) => link.thumb);
            return (
              <div
                key={group.title}
                className={`mm-group${group.compact ? " mm-compact" : ""}${cards ? " mm-cards" : ""}`}
                style={
                  cards
                    ? {
                        ["--mm-cols" as string]: Math.ceil(group.links.length / 2),
                      }
                    : undefined
                }
              >
                <p className="mm-group-title">{group.title}</p>
                <ul>
                  {group.links.map((link) => {
                    const Icon = link.icon ? navIcons[link.icon] : null;
                    return (
                      <li key={link.href + link.name}>
                        <SiteLink href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
                          {link.thumb && (
                            <span className="mm-thumb" aria-hidden="true">
                              {showImages && (
                                <img
                                  src={asset(link.thumb)}
                                  alt=""
                                  width={96}
                                  height={96}
                                  loading="lazy"
                                  decoding="async"
                                />
                              )}
                            </span>
                          )}
                          {Icon && open && (
                            <span className="mm-icon" aria-hidden="true">
                              <Icon size={18} />
                            </span>
                          )}
                          <span className="mm-text">
                            <span className="mm-name">{link.name}</span>
                            {link.text && <small>{link.text}</small>}
                          </span>
                        </SiteLink>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
        {/* Decoración (iconos, columna lateral, fotos): solo con el panel abierto, para que el HTML de cada
            página lleve únicamente los enlaces del menú. */}
        {open && (
          <div className="mm-side">
            {entry.feature && (
              <SiteLink href={entry.feature.href} className="mm-feature">
                <span className="mm-feature-img" aria-hidden="true">
                  {showImages && (
                    <img
                      src={asset(entry.feature.image)}
                      alt=""
                      width={240}
                      height={150}
                      loading="lazy"
                      decoding="async"
                    />
                  )}
                </span>
                <span className="mm-name">
                  {entry.feature.title} <ArrowUpRight size={14} />
                </span>
                <small>{entry.feature.text}</small>
              </SiteLink>
            )}
            <div className="mm-help">
              <p>{navHelp.title}</p>
              <SiteLink href={navHelp.finder.href}>
                {showImages && (
                  <img
                    src={asset("/seribot-floating-176.webp")}
                    alt=""
                    width={28}
                    height={28}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                {navHelp.finder.label}
              </SiteLink>
              <a href={navHelp.whatsapp} target="_blank" rel="noreferrer">
                <MessageCircle size={16} aria-hidden="true" />
                Escríbenos por WhatsApp
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  const current = currentEntry(pathname);
  const isDesktop = useIsDesktop();
  const [moreOpen, setMoreOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [panel, setPanel] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuToggleRef = useRef<HTMLButtonElement>(null);
  const searchToggleRef = useRef<HTMLButtonElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const moreToggleRef = useRef<HTMLButtonElement>(null);
  const panelButtonRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  // Botones candidatos a recibir el foco tras cerrar con Escape (se usa el primero visible).
  const pendingFocus = useRef<(HTMLElement | null | undefined)[] | null>(null);

  const closeAll = () => {
    setMenuOpen(false);
    setPanel(null);
    setSearchOpen(false);
    setMoreOpen(false);
  };

  // Al navegar a otra página se cierran menús y buscador (ajuste de estado en render, sin efecto).
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    closeAll();
  }

  useEffect(() => {
    document.documentElement.classList.toggle("motion-paused", paused);
  }, [paused]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeAll();
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  useEffect(() => {
    if (searchOpen) searchInputRef.current?.focus();
  }, [searchOpen]);

  // Tras cerrar con Escape, el foco vuelve al botón que abrió el panel si sigue visible
  // (en móvil el botón de categoría queda oculto al cerrar el menú: se usa la hamburguesa).
  useEffect(() => {
    const candidates = pendingFocus.current;
    if (!candidates) return;
    pendingFocus.current = null;
    candidates.find((el) => el && el.getClientRects().length > 0)?.focus();
  });

  const onEscape = () => {
    const menuToggle = menuToggleRef.current;
    if (panel && menuOpen) {
      // Menú móvil con una categoría desplegada: se pliega solo la categoría.
      setPanel(null);
      pendingFocus.current = [panelButtonRefs.current[panel], menuToggle];
      return;
    }
    if (panel) pendingFocus.current = [panelButtonRefs.current[panel], menuToggle];
    else if (searchOpen) pendingFocus.current = [searchToggleRef.current, searchInputRef.current];
    else if (moreOpen) pendingFocus.current = [moreToggleRef.current];
    else if (menuOpen) pendingFocus.current = [menuToggle];
    else return;
    closeAll();
  };

  const openSearch = () => {
    setSearchOpen(true);
    setMenuOpen(false);
    setPanel(null);
    setMoreOpen(false);
  };

  const pauseLabel = `${paused ? "Activar" : "Pausar"} animaciones`;

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <header
        className="catalog-header"
        ref={headerRef}
        onKeyDown={(event) => {
          if (event.key === "Escape") onEscape();
        }}
        onBlur={(event) => {
          // Si el foco sale de la cabecera (Tab fuera del panel), se cierran los paneles abiertos.
          const next = event.relatedTarget;
          if (next instanceof Node && !event.currentTarget.contains(next)) closeAll();
        }}
      >
        <div className="ch-main ch-inner">
          <Link className="ch-logo" href="/" aria-label="Seritene, inicio">
            <img src={asset("/seritene-logo.webp")} width={175} height={68} alt="Seritene · Creaciones publicitarias" />
          </Link>
          <nav
            id="seritene-categories"
            className={`ch-categories${menuOpen ? " ch-open" : ""}`}
            aria-label="Menú principal"
          >
            <div className="ch-inner ch-category-row">
              <div className="ch-mobile-quick">
                <button type="button" onClick={openSearch}>
                  {menuOpen && <Search size={18} aria-hidden="true" />}
                  Buscar
                </button>
                <SiteLink href="/carrito/">
                  {menuOpen && <ShoppingCart size={18} aria-hidden="true" />}
                  Carrito
                </SiteLink>
                <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                  {menuOpen && <MessageCircle size={18} aria-hidden="true" />}
                  WhatsApp
                </a>
              </div>
              {navMenu.map((entry, index) => (
                <div key={entry.name} className={`ch-category${panel === entry.name ? " ch-active" : ""}`}>
                  {entry.groups ? (
                    <>
                      <button
                        type="button"
                        ref={(el) => {
                          panelButtonRefs.current[entry.name] = el;
                        }}
                        aria-expanded={panel === entry.name}
                        aria-controls={`ch-panel-${index}`}
                        className={current === entry.name ? "ch-current" : ""}
                        onClick={() => {
                          setPanel(panel === entry.name ? null : entry.name);
                          setSearchOpen(false);
                          setMoreOpen(false);
                        }}
                      >
                        {entry.name}
                        <ChevronDown size={14} aria-hidden="true" />
                      </button>
                      <MegaPanel
                        entry={entry}
                        id={`ch-panel-${index}`}
                        open={panel === entry.name}
                        showImages={isDesktop && panel === entry.name}
                        pathname={pathname}
                        onNavigate={closeAll}
                      />
                    </>
                  ) : (
                    <SiteLink href={entry.href} aria-current={current === entry.name ? "page" : undefined}>
                      {entry.name}
                    </SiteLink>
                  )}
                </div>
              ))}
              <div className="ch-mobile-utility">
                <p>Más sobre Seritene</p>
                {utilityLinks.map(([name, href]) => (
                  <SiteLink key={href} href={href}>
                    {name}
                  </SiteLink>
                ))}
                <button type="button" onClick={() => setPaused(!paused)}>
                  {pauseLabel}
                </button>
              </div>
            </div>
          </nav>
          <HeaderSearch open={searchOpen} inputRef={searchInputRef} />
          <div className="ch-actions">
            <CartLink />
            <button
              type="button"
              className="ch-icon ch-search-toggle"
              ref={searchToggleRef}
              onClick={() => (searchOpen ? setSearchOpen(false) : openSearch())}
              aria-label={searchOpen ? "Cerrar buscador" : "Abrir buscador"}
              aria-expanded={searchOpen}
            >
              {searchOpen ? <X size={21} /> : <Search size={21} />}
            </button>
            <button
              type="button"
              className="ch-icon ch-more-toggle"
              ref={moreToggleRef}
              aria-label="Más sobre Seritene"
              aria-expanded={moreOpen}
              aria-controls="ch-more"
              onClick={() => {
                setMoreOpen(!moreOpen);
                setPanel(null);
                setSearchOpen(false);
              }}
            >
              <Ellipsis size={20} />
            </button>
            <button
              type="button"
              className="ch-icon ch-menu-toggle"
              ref={menuToggleRef}
              onClick={() => {
                setMenuOpen(!menuOpen);
                setSearchOpen(false);
                setMoreOpen(false);
              }}
              aria-expanded={menuOpen}
              aria-controls="seritene-categories"
              aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        {/* Solo escritorio. Sus enlaces ya están en el HTML (bloque final del menú móvil): se pintan al abrir. */}
        <div className="ch-more" id="ch-more" hidden={!moreOpen}>
          {moreOpen && (
            <nav aria-label="Sobre Seritene">
              {utilityLinks.map(([name, href]) => (
                <SiteLink key={href} href={href}>
                  {name}
                  <ArrowUpRight size={14} />
                </SiteLink>
              ))}
              <a href={contact.whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
                <MessageCircle size={16} />
              </a>
              <button type="button" onClick={() => setPaused(!paused)}>
                {pauseLabel}
                {paused ? <Play size={14} /> : <Pause size={14} />}
              </button>
            </nav>
          )}
        </div>
      </header>
    </>
  );
}
