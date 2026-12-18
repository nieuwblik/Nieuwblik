import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { ChevronDown, Menu, X } from "lucide-react";
import { Link } from "@/lib/router-compat";
import Pijl from "@/components/home/Pijl";
import "@/components/home/menu.css";

import rodee from "@/assets/menu/rodee.webp";
import madjoe from "@/assets/menu/madjoe.webp";
import danique from "@/assets/menu/danique.webp";
import website from "@/assets/menu/website.webp";
import webshops from "@/assets/menu/webshops.webp";
import seo from "@/assets/menu/seo.webp";
import over from "@/assets/menu/over.webp";
import reviews from "@/assets/menu/reviews.webp";
import blog from "@/assets/menu/blog.webp";

/**
 * Zwevend menu van de rebrand: links een glazen balk met de N en de hoofdpagina's,
 * rechts los de contactknop. Portfolio, Diensten en Over ons klappen uit naar een
 * paneel met beelden. Boven een donkere sectie is alles wit op antraciet glas, boven
 * een lichte sectie antraciet op wit glas (TabNav houdt bij welke sectie eronder zit).
 *
 * Alle links staan in de HTML van de server; de beelden laden pas als iemand naar het
 * menu beweegt of de pagina tot rust is, zodat ze de hero niet ophouden.
 */
interface Kaart { titel: string; naar: string; beeld: string }
interface Groep {
  titel: string;
  naar: string;
  intro: string;
  alles: { titel: string; naar: string };
  links: { titel: string; naar: string }[];
  kaarten: Kaart[];
}

const GROEPEN: Groep[] = [
  {
    titel: "Portfolio",
    naar: "/portfolio",
    intro: "Websites en webshops voor ondernemers in heel Nederland.",
    alles: { titel: "Alle projecten", naar: "/portfolio" },
    links: [
      { titel: "Feigro Dakwerken", naar: "/portfolio/feigro-dakwerken" },
      { titel: "Taxi Drechterland", naar: "/portfolio/taxi-drechterland" },
      { titel: "Een Bundel Geluk", naar: "/portfolio/een-bundel-geluk" },
      { titel: "Pride Mobility Europe", naar: "/portfolio/pride-mobility-europe" },
      { titel: "Puur in Harmonie", naar: "/portfolio/puur-in-harmonie" },
    ],
    kaarten: [
      { titel: "RODÉE Fashion", naar: "/portfolio/rodee-fashion", beeld: rodee },
      { titel: "VV Madjoe", naar: "/portfolio/vv-madjoe", beeld: madjoe },
      { titel: "Danique Kwakman", naar: "/portfolio/danique-kwakman", beeld: danique },
    ],
  },
  {
    titel: "Diensten",
    naar: "/diensten",
    intro: "Van eerste schets tot livegang, en daarna gevonden worden.",
    alles: { titel: "Alle diensten", naar: "/diensten" },
    links: [
      { titel: "Website laten maken", naar: "/website-laten-maken" },
      { titel: "E-commerce", naar: "/diensten/e-commerce" },
      { titel: "Wat kost een website", naar: "/wat-kost-een-website" },
    ],
    kaarten: [
      { titel: "Website op maat", naar: "/diensten/website-op-maat", beeld: website },
      { titel: "Webshops", naar: "/diensten/webshops", beeld: webshops },
      { titel: "SEO", naar: "/seo-enkhuizen", beeld: seo },
    ],
  },
  {
    titel: "Over ons",
    naar: "/over-ons",
    intro: "Justin en Job, het webdesignbureau vanuit Enkhuizen.",
    alles: { titel: "Gratis website-analyse", naar: "/gratis-website-analyse" },
    links: [
      { titel: "Werkgebied", naar: "/werkgebied" },
      { titel: "Contact", naar: "/contact" },
    ],
    kaarten: [
      { titel: "Over ons", naar: "/over-ons", beeld: over },
      { titel: "Reviews", naar: "/reviews", beeld: reviews },
      { titel: "Blog", naar: "/blog", beeld: blog },
    ],
  },
];

const Logo = () => (
  <svg viewBox="0 0 392 436.8" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M0 0L133.3 0L258.7 222.9L258.7 0L392 0L392 436.8L358.7 423.2L325.4 412.1L292 403.6L258.7 397.6L133.3 174.7L133.3 397.6L100 403.6L66.6 412.1L33.3 423.2L0 436.8Z" />
  </svg>
);

const MenuNieuw = ({ kopRef, donker }: { kopRef: RefObject<HTMLElement | null>; donker: boolean }) => {
  const [open, setOpen] = useState<string | null>(null);
  const [mobiel, setMobiel] = useState(false);
  const [beelden, setBeelden] = useState(false);
  const timer = useRef(0);

  // Kort wachten bij binnenkomst (overvliegen opent niets), iets langer bij weggaan
  // (de muis mag de ruimte naar het paneel oversteken). Is er al iets open, dan meteen wisselen.
  const straks = useCallback((naar: string | null, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(naar), ms);
  }, []);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  useEffect(() => {
    const t = window.setTimeout(() => setBeelden(true), 4000);
    return () => window.clearTimeout(t);
  }, []);

  useEffect(() => {
    const dicht = () => {
      window.clearTimeout(timer.current);
      setOpen(null);
      setMobiel(false);
    };
    const opToets = (e: KeyboardEvent) => e.key === "Escape" && dicht();
    const opDruk = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.(".mn-balk, .mn-mobiel")) dicht();
    };
    window.addEventListener("keydown", opToets);
    window.addEventListener("pointerdown", opDruk);
    return () => {
      window.removeEventListener("keydown", opToets);
      window.removeEventListener("pointerdown", opDruk);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("tn-vast", mobiel);
    return () => document.documentElement.classList.remove("tn-vast");
  }, [mobiel]);

  return (
    <header ref={kopRef} className="mn" data-donker={donker ? "" : undefined} data-mobiel={mobiel ? "" : undefined}>
      <div className="mn-balk" onPointerEnter={() => setBeelden(true)}>
        <Link to="/" className="mn-logo" aria-label="Nieuwblik, naar de homepage">
          <Logo />
        </Link>
        <nav className="mn-nav" aria-label="Hoofdnavigatie">
          {GROEPEN.map((g) => {
            const is = open === g.titel;
            const id = `mn-${g.titel.toLowerCase().replace(" ", "-")}`;
            return (
              <div
                key={g.titel}
                className="mn-item"
                data-open={is ? "" : undefined}
                onPointerEnter={(e) => e.pointerType === "mouse" && straks(g.titel, open ? 0 : 110)}
                onPointerLeave={(e) => e.pointerType === "mouse" && straks(null, 220)}
              >
                <div className="mn-knop">
                  <Link to={g.naar}>{g.titel}</Link>
                  <button
                    type="button"
                    aria-label={`${g.titel} ${is ? "inklappen" : "uitklappen"}`}
                    aria-expanded={is}
                    aria-controls={id}
                    onClick={() => {
                      window.clearTimeout(timer.current);
                      setBeelden(true);
                      setOpen(is ? null : g.titel);
                    }}
                  >
                    <ChevronDown aria-hidden="true" />
                  </button>
                </div>
                <div id={id} className="mn-paneel">
                  <div className="mn-paneel__vlak">
                    <div className="mn-tekst">
                      <p>{g.intro}</p>
                      <ul>
                        {g.links.map((l) => (
                          <li key={l.naar}>
                            <Link to={l.naar}>{l.titel}</Link>
                          </li>
                        ))}
                      </ul>
                      <Link to={g.alles.naar} className="mn-alles">
                        {g.alles.titel} <Pijl />
                      </Link>
                    </div>
                    {g.kaarten.map((k) => (
                      <Link key={k.naar} to={k.naar} className="mn-kaart">
                        {beelden && <img src={k.beeld} alt="" width={480} height={640} decoding="async" fetchPriority="low" />}
                        <span>{k.titel}</span>
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
          <div className="mn-item">
            <div className="mn-knop mn-knop--los">
              <Link to="/prijzen">Prijzen</Link>
            </div>
          </div>
        </nav>
        <button type="button" className="mn-open" aria-label={mobiel ? "Sluit menu" : "Menu"} aria-expanded={mobiel} aria-controls="mn-mobiel" onClick={() => setMobiel((m) => !m)}>
          {mobiel ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
      </div>

      <Link to="/contact" className="hn-cta mn-contact">
        <span>Contact</span>
      </Link>

      <nav id="mn-mobiel" className="mn-mobiel" aria-label="Menu" inert={!mobiel}>
        {GROEPEN.map((g) => (
          <div key={g.titel}>
            <Link to={g.naar} className="mn-mobiel__kop">
              {g.titel}
            </Link>
            <ul>
              {[...g.kaarten, ...g.links].filter((l) => l.naar !== g.naar).slice(0, 5).map((l) => (
                <li key={l.naar}>
                  <Link to={l.naar}>{l.titel}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div>
          <Link to="/prijzen" className="mn-mobiel__kop">
            Prijzen
          </Link>
        </div>
        <Link to="/gratis-website-analyse" className="mn-alles">
          Gratis website-analyse <Pijl />
        </Link>
      </nav>
    </header>
  );
};

export default MenuNieuw;
