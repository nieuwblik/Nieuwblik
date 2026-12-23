import { isNieuwePagina } from "@/config/rebrand";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentType,
  type ReactNode,
  type RefObject,
  type SVGProps,
} from "react";
import {
  BookOpen,
  Calculator,
  ChevronDown,
  FileText,
  Gauge,
  House,
  Layers,
  MapPin,
  Monitor,
  PencilRuler,
  Search,
  Send,
  ShoppingBag,
  Star,
  Tag,
  TrendingUp,
  Users,
  ArrowRight,
} from "lucide-react";
import { useRouterState } from "@tanstack/react-router";
import { Link, useLocation } from "@/lib/router-compat";
import { companyInfo } from "@/config/company";
import { SITE_URL } from "@/config/site";
import MenuNieuw from "@/components/home/MenuNieuw";
import logoSrc from "@/assets/logo.webp";
import golfBeeld from "@/assets/hero/golf-desktop.webp";
import feigroDuim from "@/assets/feigro-project-nieuwblik.webp?w=480&format=webp";
import vvmadjoeDuim from "@/assets/vvmadjoe-portfolio.webp?w=96&format=webp";
import bundelDuim from "@/assets/bundelgeluk-portfolio-nieuw.webp?w=96&format=webp";
import taxiDuim from "@/assets/taxidrechterland.webp?w=96&format=webp";
import prideDuim from "@/assets/pridemobility-portfolio-nieuw.webp?w=96&format=webp";
import puurDuim from "@/assets/puurinharmonie.webp?w=96&format=webp";

/**
 * Tabblad-navigatie. Links het logo, daarnaast vaste tabbladen (Home, Portfolio,
 * Diensten met uitklapmenu, Prijzen). "Meer"
 * opent een overzicht van alle pagina's per categorie; op mobiel doet de knop
 * met de vier vakjes rechtsboven dat.
 *
 * Bovenaan is de balk doorzichtig (de golf in de hero loopt eronder door); na een
 * paar pixels scrollen schuift er glas in. Boven een donkere sectie (zie
 * useDarkNavSection) wordt alles licht.
 */

type Icoon = ComponentType<SVGProps<SVGSVGElement> & { strokeWidth?: number }>;

/** Vier vakjes, zelf getekend: het mobiele menu laat precies deze rects tot een kruisje draaien. */
function Raster(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <rect x="3" y="3" width="7" height="7" rx="1.5" />
      <rect x="14" y="3" width="7" height="7" rx="1.5" />
      <rect x="3" y="14" width="7" height="7" rx="1.5" />
      <rect x="14" y="14" width="7" height="7" rx="1.5" />
    </svg>
  );
}

/**
 * Envelop met een losse klep die aan de bovenrand scharniert. Dicht valt de klep
 * samen met de binnenvouw; bij hover klapt hij omhoog tot een dak, verdwijnt de
 * bovenrand en zakt de vouw iets: het bekende beeld van een geopende envelop.
 */
function Envelop(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" {...props}>
      <path d="M2 7v10a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V7" />
      <path className="tn-rand" d="M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2" />
      <path className="tn-vouw" d="M2.6 6.2 12 12.6l9.4-6.4" />
      <path className="tn-klep" d="M2.6 6.2 12 12.6l9.4-6.4" />
    </svg>
  );
}

interface Pagina {
  pad: string;
  titel: string;
  Icoon: Icoon;
  /** Naam voor de icoonanimatie in de CSS. */
  ic?: string;
  beeld?: string | undefined;
}

const VAST: (Pagina & { menu?: boolean })[] = [
  { pad: "/", titel: "Home", Icoon: House, ic: "home", beeld: golfBeeld },
  {
    pad: "/portfolio",
    titel: "Portfolio",
    Icoon: Raster,
    ic: "portfolio",
    beeld: feigroDuim,
  },
  {
    pad: "/diensten",
    titel: "Diensten",
    Icoon: Layers,
    ic: "diensten",
    menu: true,
  },
  { pad: "/prijzen", titel: "Prijzen", Icoon: Tag, ic: "prijzen" },
];

const DIENSTEN: Pagina[] = [
  {
    pad: "/diensten/website-op-maat",
    titel: "Website op maat",
    Icoon: PencilRuler,
  },
  { pad: "/diensten/webshops", titel: "Webshops", Icoon: ShoppingBag },
  { pad: "/diensten/e-commerce", titel: "E-commerce", Icoon: TrendingUp },
  { pad: "/seo-enkhuizen", titel: "SEO", Icoon: Search },
];

const CASES: Pagina[] = [
  {
    pad: "/portfolio/feigro-dakwerken",
    titel: "Feigro Dakwerken",
    Icoon: Raster,
    beeld: feigroDuim,
  },
  {
    pad: "/portfolio/vv-madjoe",
    titel: "VV Madjoe",
    Icoon: Raster,
    beeld: vvmadjoeDuim,
  },
  {
    pad: "/portfolio/een-bundel-geluk",
    titel: "Een Bundel Geluk",
    Icoon: Raster,
    beeld: bundelDuim,
  },
  {
    pad: "/portfolio/taxi-drechterland",
    titel: "Taxi Drechterland",
    Icoon: Raster,
    beeld: taxiDuim,
  },
  {
    pad: "/portfolio/pride-mobility-europe",
    titel: "Pride Mobility Europe",
    Icoon: Raster,
    beeld: prideDuim,
  },
  {
    pad: "/portfolio/puur-in-harmonie",
    titel: "Puur in Harmonie",
    Icoon: Raster,
    beeld: puurDuim,
  },
];

const OVERIG: Pagina[] = [
  { pad: "/website-laten-maken", titel: "Website laten maken", Icoon: Monitor },
  { pad: "/over-ons", titel: "Over ons", Icoon: Users },
  { pad: "/reviews", titel: "Reviews", Icoon: Star },
  { pad: "/blog", titel: "Blog", Icoon: BookOpen },
  {
    pad: "/wat-kost-een-website",
    titel: "Wat kost een website",
    Icoon: Calculator,
  },
  { pad: "/contact", titel: "Contact", Icoon: Send },
  {
    pad: "/gratis-website-analyse",
    titel: "Gratis website-analyse",
    Icoon: Gauge,
  },
  { pad: "/werkgebied", titel: "Werkgebied", Icoon: MapPin },
  { pad: "/privacy", titel: "Privacybeleid", Icoon: FileText },
  {
    pad: "/algemene-voorwaarden",
    titel: "Algemene voorwaarden",
    Icoon: FileText,
  },
  { pad: "/cookies", titel: "Cookies", Icoon: FileText },
];

const BEKEND = new Map<string, Pagina>(
  [...VAST, ...DIENSTEN, ...CASES, ...OVERIG].map((p) => [p.pad, p]),
);
const p = (pad: string) => BEKEND.get(pad)!;

/** Overzicht onder het plusje: zes categorieën in twee rijen van drie. */
const CATEGORIEEN: [string, Pagina[]][] = [
  ["Algemeen", [p("/"), p("/portfolio"), p("/prijzen")]],
  ["Diensten", [...DIENSTEN, p("/website-laten-maken")]],
  ["Portfolio", CASES],
  ["Over Nieuwblik", [p("/over-ons"), p("/reviews"), p("/werkgebied")]],
  ["Kennis", [p("/blog"), p("/wat-kost-een-website")]],
  ["Contact", [p("/contact"), p("/gratis-website-analyse")]],
];

const KLEIN: { label: string; href: string }[] = [
  { label: "Privacybeleid", href: "/privacy" },
  { label: "Algemene voorwaarden", href: "/algemene-voorwaarden" },
  { label: "Cookies", href: "/cookies" },
];

/** Icoon voor een pagina die niet in de lijsten staat (blogartikel, case, plaats). */
function icoonVoor(pad: string): Icoon {
  const bekend = BEKEND.get(pad);
  if (bekend) return bekend.Icoon;
  if (pad.startsWith("/portfolio/")) return Raster;
  if (pad.startsWith("/diensten/")) return Layers;
  if (pad.startsWith("/blog/")) return BookOpen;
  if (pad.startsWith("/werkgebied/") || pad.startsWith("/regio/"))
    return MapPin;
  return FileText;
}

/** Een pagina zonder eigen icoon (bijvoorbeeld uit het overzicht), voor het voorbeeldkaartje. */
interface Extra {
  pad: string;
  titel: string;
  beeld?: string | undefined;
}

// ── Donkere secties ───────────────────────────────────────────────────────
/**
 * Een sectie met een donkere achtergrond meldt zich hiermee aan, zodat de balk
 * licht wordt zolang die sectie eronder zit:
 *   const ref = useDarkNavSection<HTMLElement>();
 *   <section ref={ref}> …donkere inhoud… </section>
 */
type RegisterDarkSection = (el: Element) => () => void;
const DarkSectionContext = createContext<RegisterDarkSection | null>(null);

export function useDarkNavSection<
  T extends Element = HTMLElement,
>(): RefObject<T | null> {
  const register = useContext(DarkSectionContext);
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !register) return;
    return register(el);
  }, [register]);
  return ref;
}

const cx = (...c: (string | false | null | undefined)[]) =>
  c.filter(Boolean).join(" ");

function Duim({
  pagina,
  className,
}: {
  pagina: Pagina | Extra;
  className?: string;
}) {
  // Alleen cases tonen hun beeld; andere pagina's hun icoon.
  if (pagina.beeld && pagina.pad.startsWith("/portfolio/")) {
    return (
      <img
        className={className ?? "tn-duim"}
        src={pagina.beeld}
        alt=""
        draggable={false}
        // Staat in een dicht menu: niet voorladen. Zonder lazy zet React er een
        // preload voor in de kop, en dan wacht het hero-beeld op deze miniaturen.
        loading="lazy"
        decoding="async"
        fetchPriority="low"
      />
    );
  }
  const I = "Icoon" in pagina ? pagina.Icoon : icoonVoor(pagina.pad);
  return <I className="tn-ic" strokeWidth={1.75} aria-hidden="true" />;
}

export default function TabNav({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  // Welke pagina's al de stijl van de rebrand hebben, staat in config/rebrand.ts; de 404 heeft hem ook.
  const nietGevonden = useRouterState({ select: (s) => s.matches.some((m) => m.status === "notFound") });
  const nieuw = isNieuwePagina(pathname) || nietGevonden;

  const kopRef = useRef<HTMLElement>(null);
  const tabsRef = useRef<HTMLElement>(null);
  const allesRef = useRef<HTMLDivElement>(null);

  const [gescrold, setGescrold] = useState(false);
  // Die beginnen donker: dan staat het logo al in de server-HTML in het wit. Een case opent met een foto, en die is meestal licht.
  const [donker, setDonker] = useState(nieuw && !pathname.startsWith("/portfolio/"));
  const [allesOpen, setAllesOpen] = useState(false);
  // Open door hover in plaats van een klik: dan geen scrollslot en geen focus
  // naar het paneel, want de bezoeker kijkt alleen even.
  const [allesViaHover, setAllesViaHover] = useState(false);
  const allesOpenRef = useRef(false);
  allesOpenRef.current = allesOpen;
  const allesViaHoverRef = useRef(false);
  allesViaHoverRef.current = allesViaHover;
  const allesTimer = useRef(0);
  const [mobielOpen, setMobielOpen] = useState(false);
  const [dienstenOpen, setDienstenOpen] = useState(false);
  const [voorbeeld, setVoorbeeld] = useState<{
    pagina: Pagina | Extra;
    left: number;
    top: number;
  } | null>(null);
  const [speel, setSpeel] = useState<string | null>(null);
  const dienstTimer = useRef(0);
  const vbTimer = useRef(0);
  const vorigPad = useRef<string | null>(null);

  const verbergVoorbeeld = useCallback(() => {
    window.clearTimeout(vbTimer.current);
    setVoorbeeld(null);
  }, []);

  // Navigatie: alles dicht en het icoon van de nieuwe pagina laten bewegen.
  useEffect(() => {
    setAllesOpen(false);
    setMobielOpen(false);
    setDienstenOpen(false);
    verbergVoorbeeld();
    if (vorigPad.current !== null && vorigPad.current !== pathname)
      setSpeel(pathname);
    vorigPad.current = pathname;
  }, [pathname, verbergVoorbeeld]);

  // Glas in de balk zodra de pagina eronder schuift.
  useEffect(() => {
    const zet = () => setGescrold(window.scrollY > 8);
    zet();
    window.addEventListener("scroll", zet, { passive: true });
    return () => window.removeEventListener("scroll", zet);
  }, []);

  // Menu of overzicht open: de pagina eronder scrolt niet mee.
  const vergrendeld = (allesOpen && !allesViaHover) || mobielOpen;
  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle("tn-vast", vergrendeld);
    return () => html.classList.remove("tn-vast");
  }, [vergrendeld]);

  // Escape sluit alles; klikken buiten het overzicht of het uitklapmenu ook.
  useEffect(() => {
    const opToets = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setDienstenOpen(false);
      setMobielOpen(false);
      setAllesOpen((open) => {
        if (open)
          kopRef.current?.querySelector<HTMLElement>(".tn-meer")?.focus();
        return false;
      });
    };
    const opDruk = (e: PointerEvent) => {
      const doel = e.target as Element;
      if (!doel.closest?.(".tn-alles, .tn-meer")) setAllesOpen(false);
      if (!doel.closest?.(".tn-met-menu")) setDienstenOpen(false);
    };
    window.addEventListener("keydown", opToets);
    window.addEventListener("pointerdown", opDruk);
    return () => {
      window.removeEventListener("keydown", opToets);
      window.removeEventListener("pointerdown", opDruk);
    };
  }, []);

  useEffect(() => {
    if (!allesOpen || allesViaHover) return;
    const t = window.setTimeout(
      () =>
        allesRef.current?.querySelector("a")?.focus({ preventScroll: true }),
      60,
    );
    return () => window.clearTimeout(t);
  }, [allesOpen, allesViaHover]);

  // ── Overzicht "Meer" bij hover ──────────────────────────────────────────
  // Zelfde vertraging als bij Diensten: kort wachten bij binnenkomst, zodat
  // overvliegen niets opent, en iets langer bij weggaan, zodat de muis de
  // ruimte tussen knop en paneel kan oversteken.
  const meerBinnen = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(allesTimer.current);
    if (allesOpenRef.current) return;
    allesTimer.current = window.setTimeout(() => {
      setDienstenOpen(false);
      verbergVoorbeeld();
      setAllesViaHover(true);
      setAllesOpen(true);
    }, 140);
  };
  const meerWeg = (e: React.PointerEvent) => {
    if (e.pointerType !== "mouse") return;
    window.clearTimeout(allesTimer.current);
    allesTimer.current = window.setTimeout(() => {
      // Alleen een hover-opening sluit vanzelf; na een klik blijft het open.
      if (allesViaHoverRef.current) setAllesOpen(false);
    }, 200);
  };
  useEffect(() => () => window.clearTimeout(allesTimer.current), []);

  // ── Donkere secties ─────────────────────────────────────────────────────
  // Een sensorband van 1px over het midden van de balk. Secties melden zich aan
  // via een ref; IntersectionObserver doet het werk, er draait niets per frame.
  const darkSectionsRef = useRef<Set<Element>>(new Set());
  const activeDarkRef = useRef<Set<Element>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const bouw = () => {
      observerRef.current?.disconnect();
      const kop = kopRef.current;
      if (!kop) return;
      const sensorY = kop.offsetHeight / 2;
      const onder = Math.max(0, window.innerHeight - sensorY - 1);
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) activeDarkRef.current.add(e.target);
            else activeDarkRef.current.delete(e.target);
          }
          setDonker(activeDarkRef.current.size > 0);
        },
        { rootMargin: `-${sensorY}px 0px -${onder}px 0px`, threshold: 0 },
      );
      darkSectionsRef.current.forEach((el) => io.observe(el));
      observerRef.current = io;
    };
    bouw();
    let t: number | undefined;
    const opResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        activeDarkRef.current.clear();
        bouw();
      }, 150);
    };
    window.addEventListener("resize", opResize);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", opResize);
      observerRef.current?.disconnect();
      observerRef.current = null;
    };
  }, []);

  const registerDarkSection = useCallback<RegisterDarkSection>((el) => {
    darkSectionsRef.current.add(el);
    observerRef.current?.observe(el);
    return () => {
      darkSectionsRef.current.delete(el);
      activeDarkRef.current.delete(el);
      observerRef.current?.unobserve(el);
      setDonker(activeDarkRef.current.size > 0);
    };
  }, []);

  // ── Uitklapmenu Diensten ────────────────────────────────────────────────
  const openDiensten = (focus = false) => {
    window.clearTimeout(dienstTimer.current);
    verbergVoorbeeld();
    setDienstenOpen(true);
    if (focus)
      window.setTimeout(
        () =>
          kopRef.current?.querySelector<HTMLElement>(".tn-dropdown a")?.focus(),
        0,
      );
  };
  const dienstenToetsen = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const items = [...e.currentTarget.querySelectorAll<HTMLElement>("a")];
    const i = items.indexOf(document.activeElement as HTMLElement);
    if (e.key === "ArrowDown") {
      e.preventDefault();
      items[(i + 1) % items.length]?.focus();
    }
    if (e.key === "ArrowUp") {
      e.preventDefault();
      items[(i - 1 + items.length) % items.length]?.focus();
    }
    if (e.key === "Escape") {
      setDienstenOpen(false);
      kopRef.current?.querySelector<HTMLElement>(".tn-chevron")?.focus();
    }
  };

  // ── Voorbeeld bij hover ─────────────────────────────────────────────────
  const toonVoorbeeld = (
    e: React.PointerEvent<HTMLElement>,
    pagina: Pagina | Extra,
  ) => {
    if (e.pointerType !== "mouse" || pagina.pad === pathname) return;
    const el = e.currentTarget;
    window.clearTimeout(vbTimer.current);
    vbTimer.current = window.setTimeout(() => {
      const r = el.getBoundingClientRect();
      setVoorbeeld({
        pagina,
        left: Math.min(window.innerWidth - 256, Math.max(8, r.left)),
        top: r.bottom + 8,
      });
    }, 450);
  };

  const categorie = (naam: string, paginas: Pagina[]) => (
    <section key={naam} className="tn-categorie">
      {/* Geen kop: navigatielabels horen niet in de kopstructuur van de pagina. */}
      <p className="tn-cat-kop">{naam}</p>
      {paginas.map((pg, i) => (
        <Link
          key={pg.pad}
          to={pg.pad}
          style={{ "--i": i } as React.CSSProperties}
          aria-current={pg.pad === pathname ? "page" : undefined}
        >
          <Duim pagina={pg} className="tn-duim-groot" />
          {pg.titel}
        </Link>
      ))}
    </section>
  );
  const kleineLinks = (
    <nav className="tn-klein" aria-label="Overige links">
      {KLEIN.map((l) =>
        /^https?:\/\//.test(l.href) ? (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
          >
            {l.label}
          </a>
        ) : (
          <Link key={l.href} to={l.href}>
            {l.label}
          </Link>
        ),
      )}
    </nav>
  );

  const licht = donker && !mobielOpen;

  if (nieuw) {
    return (
      <>
        <MenuNieuw kopRef={kopRef} donker={donker} />
        <main className="relative" style={{ overflow: "clip" }}>
          <DarkSectionContext.Provider value={registerDarkSection}>{children}</DarkSectionContext.Provider>
        </main>
      </>
    );
  }

  return (
    <>
      <header
        ref={kopRef}
        className={cx(
          "tn-kop",
          gescrold && "gescrold",
          mobielOpen && "menu-open",
        )}
        data-donker={licht ? "" : undefined}
      >
        {/* Zelfde breedte als de meeste secties. */}
        <div className="tn-binnen container mx-auto px-4 sm:px-6">
          <Link
            to="/"
            className="tn-logo"
            aria-label="Nieuwblik, naar de homepage"
          >
            <img
              src={logoSrc}
              alt="Nieuwblik"
              width={400}
              height={113}
              draggable={false}
            />
          </Link>

          <nav ref={tabsRef} className="tn-tabs" aria-label="Hoofdnavigatie">
            {VAST.map((v) => {
              // Ook actief op een pagina eronder, zoals een case onder Portfolio.
              const actief =
                v.pad === pathname ||
                (v.pad !== "/" && pathname.startsWith(`${v.pad}/`));
              const kern = (
                <Link
                  to={v.pad}
                  className="tn-link"
                  draggable={false}
                  aria-current={actief ? "page" : undefined}
                >
                  <v.Icoon
                    className={cx("tn-ic", speel === v.pad && "speel")}
                    data-ic={v.ic}
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                  <span className="tn-label">{v.titel}</span>
                </Link>
              );
              if (!v.menu) {
                return (
                  <div
                    key={v.pad}
                    className={cx("tn-tab", actief && "actief")}
                    onPointerEnter={(e) => toonVoorbeeld(e, v)}
                    onPointerLeave={verbergVoorbeeld}
                  >
                    {kern}
                  </div>
                );
              }
              return (
                <div
                  key={v.pad}
                  className={cx(
                    "tn-tab tn-met-menu",
                    actief && "actief",
                    dienstenOpen && "dd-open",
                  )}
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    window.clearTimeout(dienstTimer.current);
                    dienstTimer.current = window.setTimeout(
                      () => openDiensten(),
                      140,
                    );
                  }}
                  onPointerLeave={() => {
                    window.clearTimeout(dienstTimer.current);
                    dienstTimer.current = window.setTimeout(
                      () => setDienstenOpen(false),
                      200,
                    );
                  }}
                >
                  {kern}
                  <button
                    type="button"
                    className="tn-chevron"
                    aria-label="Diensten uitklappen"
                    aria-haspopup="menu"
                    aria-expanded={dienstenOpen}
                    onClick={() =>
                      dienstenOpen ? setDienstenOpen(false) : openDiensten()
                    }
                    onKeyDown={(e) => {
                      if (e.key === "ArrowDown") {
                        e.preventDefault();
                        openDiensten(true);
                      }
                    }}
                  >
                    <ChevronDown aria-hidden="true" strokeWidth={1.75} />
                  </button>
                  <div
                    className={cx("tn-dropdown", dienstenOpen && "open")}
                    role="menu"
                    aria-label="Diensten"
                    onKeyDown={dienstenToetsen}
                  >
                    <div className="tn-dropdown-paneel">
                      {DIENSTEN.map((d) => (
                        <Link
                          key={d.pad}
                          to={d.pad}
                          role="menuitem"
                          tabIndex={dienstenOpen ? 0 : -1}
                        >
                          <d.Icoon
                            className="tn-ic"
                            strokeWidth={1.75}
                            aria-hidden="true"
                          />
                          {d.titel}
                        </Link>
                      ))}
                      <Link
                        to="/diensten"
                        role="menuitem"
                        className="tn-alle"
                        tabIndex={dienstenOpen ? 0 : -1}
                      >
                        Alle diensten{" "}
                        <ArrowRight
                          className="tn-ic"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}

            <button
              type="button"
              className="tn-meer"
              aria-controls="tn-alle-paginas"
              aria-expanded={allesOpen}
              onPointerEnter={meerBinnen}
              onPointerLeave={meerWeg}
              onClick={() => {
                window.clearTimeout(allesTimer.current);
                setDienstenOpen(false);
                verbergVoorbeeld();
                // Al open door hover: de klik zet het vast in plaats van dicht.
                if (allesOpen && allesViaHover) {
                  setAllesViaHover(false);
                  return;
                }
                setAllesViaHover(false);
                setAllesOpen((o) => !o);
              }}
            >
              Meer
              <ChevronDown aria-hidden="true" strokeWidth={1.75} />
            </button>
          </nav>

          <Link
            to="/contact"
            className="tn-contact"
            aria-current={pathname === "/contact" ? "page" : undefined}
          >
            <Envelop className="tn-ic" aria-hidden="true" />
            Contact
          </Link>

          <button
            type="button"
            className="tn-mob-menu"
            aria-label={mobielOpen ? "Sluit menu" : "Menu"}
            aria-expanded={mobielOpen}
            aria-controls="tn-overzicht"
            onClick={() => setMobielOpen((o) => !o)}
          >
            <Raster className="tn-ic" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Overzicht van alle pagina's onder het plusje (desktop). */}
      <div
        ref={allesRef}
        id="tn-alle-paginas"
        className={cx("tn-alles", allesOpen && "open")}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") window.clearTimeout(allesTimer.current);
        }}
        onPointerLeave={meerWeg}
        role="dialog"
        aria-label="Alle pagina's"
        aria-hidden={!allesOpen}
        inert={!allesOpen}
      >
        <div className="tn-alles-raster">
          {CATEGORIEEN.map(([naam, paginas]) => categorie(naam, paginas))}
        </div>
        {kleineLinks}
      </div>

      {/* Mobiel menu: alle pagina's per categorie. */}
      <div
        id="tn-overzicht"
        className={cx("tn-overzicht", mobielOpen && "open")}
        role="dialog"
        aria-label="Alle pagina's"
        aria-hidden={!mobielOpen}
        inert={!mobielOpen}
      >
        <div className="tn-lijst">
          <div className="tn-alle-paginas">
            {/* Zonder de losse cases: die maken de lijst lang en Portfolio staat al onder Algemeen. */}
            {CATEGORIEEN.filter(([naam]) => naam !== "Portfolio").map(
              ([naam, paginas]) => categorie(naam, paginas),
            )}
            {kleineLinks}
          </div>
        </div>
      </div>

      {/* Voorbeeldkaartje bij hover over een tabblad. */}
      <div
        className={cx("tn-voorbeeld", voorbeeld && "open")}
        aria-hidden="true"
        style={
          voorbeeld ? { left: voorbeeld.left, top: voorbeeld.top } : undefined
        }
      >
        {voorbeeld && (
          <>
            <div
              className="tn-beeld"
              style={
                voorbeeld.pagina.beeld
                  ? { backgroundImage: `url('${voorbeeld.pagina.beeld}')` }
                  : undefined
              }
            />
            <b>{voorbeeld.pagina.titel}</b>
            <span>
              {new URL(SITE_URL).host}
              {voorbeeld.pagina.pad === "/" ? "" : voorbeeld.pagina.pad}
            </span>
          </>
        )}
      </div>

      <main className="relative" style={{ overflow: "clip" }}>
        <DarkSectionContext.Provider value={registerDarkSection}>
          {children}
        </DarkSectionContext.Provider>
      </main>
    </>
  );
}
