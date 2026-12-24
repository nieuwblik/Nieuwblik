import { Fragment, useCallback, useEffect, useRef, useState, type RefObject } from "react";
import type gsapType from "gsap";
import { ChevronDown } from "lucide-react";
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
import werkgebied from "@/assets/menu/werkgebied.webp";
import analyse from "@/assets/menu/analyse.webp";
import wordpress from "@/assets/menu/wordpress.webp";

/**
 * Zwevend menu van de rebrand: links een glazen balk met de N en de hoofdpagina's,
 * rechts los de contactknop. Portfolio, Diensten, Over ons en Meer klappen uit naar een
 * paneel met beelden. Boven een donkere sectie is alles wit op antraciet glas, boven
 * een lichte sectie antraciet op wit glas (TabNav houdt bij welke sectie eronder zit).
 *
 * Er is één paneel: wie van Portfolio naar Diensten gaat, ziet het vlak staan terwijl de
 * inhoud in de looprichting wisselt en de pil in de balk meeglijdt (GSAP).
 *
 * Op de telefoon staat het logo links en de menuknop rechts. Het menu is daar een vlak over het
 * hele scherm met grote regels die uitklappen, en onderaan de twee knoppen uit de hero.
 *
 * Alle links staan in de HTML van de server; de beelden laden pas als iemand naar het
 * menu beweegt of de pagina tot rust is, zodat ze de hero niet ophouden.
 */
interface Kaart { titel: string; naar: string; beeld: string }
interface Groep {
  titel: string;
  /** Meer heeft geen eigen pagina: daar is de hele knop alleen om uit te klappen. */
  naar?: string;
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
      { titel: "Ons werk", naar: "/portfolio" },
      { titel: "Contact", naar: "/contact" },
    ],
    kaarten: [
      { titel: "Over ons", naar: "/over-ons", beeld: over },
      { titel: "Reviews", naar: "/reviews", beeld: reviews },
      { titel: "Werkgebied", naar: "/werkgebied", beeld: werkgebied },
    ],
  },
  {
    titel: "Meer",
    intro: "Tips en uitleg voor als je een website of webshop wilt.",
    alles: { titel: "Alle artikelen", naar: "/blog" },
    links: [
      { titel: "Reviews", naar: "/reviews" },
      { titel: "Websites per branche", naar: "/website-laten-maken#branches" },
      { titel: "Shopify-webshop", naar: "/shopify-webshop-laten-maken" },
      { titel: "WooCommerce-webshop", naar: "/woocommerce-webshop-laten-maken" },
    ],
    kaarten: [
      { titel: "Blog", naar: "/blog", beeld: blog },
      { titel: "Gratis website-analyse", naar: "/gratis-website-analyse", beeld: analyse },
      { titel: "Over\u00adstappen van WordPress", naar: "/overstappen-van-wordpress", beeld: wordpress },
    ],
  },
];

type Gsap = typeof gsapType;
const paneelId = (titel: string) => `mn-${titel.toLowerCase().replace(" ", "-")}`;
const minderBeweging = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const Logo = () => (
  <svg viewBox="0 0 392 436.8" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M0 0L133.3 0L258.7 222.9L258.7 0L392 0L392 436.8L358.7 423.2L325.4 412.1L292 403.6L258.7 397.6L133.3 174.7L133.3 397.6L100 403.6L66.6 412.1L33.3 423.2L0 436.8Z" />
  </svg>
);

/** De beweging. Alles op transform en opacity, behalve de breedte van de kleine pil. */
const ZACHT = "power3.out";
const OPEN = 0.5;
const WISSEL = 0.42;
const DICHT = 0.3;

const MenuNieuw = ({ kopRef, donker }: { kopRef: RefObject<HTMLElement | null>; donker: boolean }) => {
  const [open, setOpen] = useState<string | null>(null);
  /** Het item onder de muis; de pil staat daar, ook bij Prijzen dat geen paneel heeft. */
  const [over, setOver] = useState<string | null>(null);
  const [mobiel, setMobiel] = useState(false);
  /** De uitgeklapte regel in het mobiele menu. */
  const [regel, setRegel] = useState<string | null>(null);
  const [beelden, setBeelden] = useState(false);
  const [gsap, setGsap] = useState<Gsap | null>(null);
  const timer = useRef(0);
  const openRef = useRef<string | null>(null);
  openRef.current = open;

  const navRef = useRef<HTMLElement>(null);
  const pilRef = useRef<HTMLSpanElement>(null);
  const paneelRef = useRef<HTMLDivElement>(null);
  const vlakRef = useRef<HTMLDivElement>(null);
  const mobielRef = useRef<HTMLDivElement>(null);
  const mobielKnopRef = useRef<HTMLButtonElement>(null);

  // Kort wachten bij binnenkomst (overvliegen opent niets), iets langer bij weggaan
  // (de muis mag de ruimte naar het paneel oversteken).
  const straks = useCallback((naar: string | null, ms: number) => {
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpen(naar), ms);
  }, []);

  useEffect(() => {
    let weg = false;
    // De hero laadt GSAP ook; hier komt het dus uit de cache.
    void import("gsap").then((m) => !weg && setGsap(() => m.default));
    const t = window.setTimeout(() => setBeelden(true), 4000);
    return () => {
      weg = true;
      window.clearTimeout(t);
      window.clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    const dicht = () => {
      window.clearTimeout(timer.current);
      setOpen(null);
      setOver(null);
      setMobiel(false);
    };
    const opToets = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      // Wie met het toetsenbord in het paneel zat, komt terug op de knop die het opende.
      if (paneelRef.current?.contains(document.activeElement))
        navRef.current?.querySelector<HTMLElement>(`[data-item="${openRef.current}"] button`)?.focus();
      if (mobielRef.current?.contains(document.activeElement)) mobielKnopRef.current?.focus();
      dicht();
    };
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

  // Met het mobiele menu open: de pagina erachter staat vast, Tab blijft binnen kop en menu, en wie
  // het scherm breder maakt dan de telefoonweergave krijgt de gewone balk terug.
  useEffect(() => {
    if (!mobiel) {
      setRegel(null);
      return;
    }
    const html = document.documentElement;
    html.classList.add("tn-vast");
    const opTab = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const alle = [...(kopRef.current?.querySelectorAll<HTMLElement>("a[href], button") ?? [])].filter((el) => el.checkVisibility() && !el.closest("[inert]"));
      const [eerste, laatste] = [alle[0], alle[alle.length - 1]];
      if (document.activeElement !== (e.shiftKey ? eerste : laatste)) return;
      e.preventDefault();
      (e.shiftKey ? laatste : eerste)?.focus();
    };
    const breed = window.matchMedia("(min-width: 900px)");
    const opBreed = () => breed.matches && setMobiel(false);
    window.addEventListener("keydown", opTab);
    breed.addEventListener("change", opBreed);
    return () => {
      html.classList.remove("tn-vast");
      window.removeEventListener("keydown", opTab);
      breed.removeEventListener("change", opBreed);
    };
  }, [mobiel, kopRef]);

  // ── De pil glijdt mee met het actieve item ──────────────────────────────
  const actief = over ?? open;
  const pilZichtbaar = useRef(false);
  useEffect(() => {
    const pil = pilRef.current;
    const doel = actief && navRef.current?.querySelector<HTMLElement>(`[data-item="${actief}"]`);
    if (!pil || !gsap) return;
    const t = minderBeweging() ? 0 : 1;
    if (!doel) {
      pilZichtbaar.current = false;
      gsap.to(pil, { opacity: 0, duration: 0.25 * t, ease: "power2.out", overwrite: "auto" });
      return;
    }
    const plek = { x: doel.offsetLeft, width: doel.offsetWidth };
    // Was hij weg, dan verschijnt hij op zijn plek; anders glijdt hij van het vorige item.
    if (!pilZichtbaar.current) gsap.set(pil, plek);
    pilZichtbaar.current = true;
    gsap.to(pil, { ...plek, opacity: 1, duration: WISSEL * t, ease: ZACHT, overwrite: true });
  }, [actief, gsap]);

  // ── Het paneel: één vlak dat open blijft terwijl de inhoud wisselt ───────
  const vorig = useRef<string | null>(null);
  useEffect(() => {
    const paneel = paneelRef.current;
    const vlak = vlakRef.current;
    if (!paneel || !vlak || !gsap) return;
    const was = vorig.current;
    vorig.current = open;
    if (was === open) return;
    const t = minderBeweging() ? 0 : 1;
    const inhoud = (naam: string) => vlak.querySelector<HTMLElement>(`[data-inhoud="${naam}"]`);
    const stukken = (el: HTMLElement) => ({
      tekst: [...el.querySelectorAll(".mn-tekst > *")],
      kaarten: [...el.querySelectorAll(".mn-kaart")],
    });

    if (!open) {
      // Dicht: de openbeweging terug, iets sneller. De inhoud blijft staan tot het vlak weg is.
      gsap.to(vlak, { opacity: 0, scale: 0.97, y: -10, duration: DICHT * t, ease: "power2.in", overwrite: true, onComplete: () => void gsap.set(paneel, { visibility: "hidden" }) });
      return;
    }

    const nieuw = inhoud(open);
    if (!nieuw) return;
    const { tekst, kaarten } = stukken(nieuw);
    const wasWeg = getComputedStyle(paneel).visibility === "hidden";
    const wissel = !!was && !wasWeg;
    const richting = wissel ? Math.sign(GROEPEN.findIndex((g) => g.titel === open) - GROEPEN.findIndex((g) => g.titel === was)) : 0;

    // Het vlak groeit vanuit het item dat het opent.
    if (wasWeg) {
      const item = navRef.current?.querySelector<HTMLElement>(`[data-item="${open}"]`);
      const midden = item ? item.offsetLeft + item.offsetWidth / 2 + (navRef.current?.offsetLeft ?? 0) : 0;
      gsap.set(vlak, { opacity: 0, scale: 0.97, y: -12, transformOrigin: `${midden}px 0px` });
    }
    gsap.set(paneel, { visibility: "visible" });
    gsap.to(vlak, { opacity: 1, scale: 1, y: 0, duration: OPEN * t, ease: ZACHT, overwrite: true });

    for (const g of GROEPEN) {
      if (g.titel === open) continue;
      const el = inhoud(g.titel);
      if (el) gsap.to(el, { autoAlpha: 0, x: wissel ? -18 * richting : 0, duration: (wissel ? 0.16 : 0) * t, ease: "power1.out", overwrite: true });
    }
    gsap.set(nieuw, { autoAlpha: 1, x: 0, overwrite: true });
    // Bij een wissel schuift de inhoud mee met de richting van de pil; bij openen komt hij van onderen.
    const uit = wissel ? { opacity: 0, x: 22 * richting, y: 0 } : { opacity: 0, x: 0, y: 10 };
    const inn = { opacity: 1, x: 0, y: 0, scale: 1, ease: ZACHT, overwrite: true };
    gsap.fromTo(tekst, uit, { ...inn, duration: WISSEL * t, stagger: 0.035 * t, delay: (wissel ? 0.1 : 0.08) * t });
    gsap.fromTo(
      richting < 0 ? [...kaarten].reverse() : kaarten,
      { ...uit, y: wissel ? 0 : 16, scale: 0.95 },
      { ...inn, duration: OPEN * t, stagger: 0.065 * t, delay: (wissel ? 0.09 : 0.12) * t },
    );
  }, [open, gsap]);

  // ── Mobiel: het vlak rolt van boven open, dan komen de regels na elkaar ──
  // Zonder GSAP of met minder beweging gaat het direct open en dicht (data-open in menu.css).
  const tijdlijn = useRef<ReturnType<Gsap["timeline"]> | null>(null);
  useEffect(() => {
    const el = mobielRef.current;
    if (!el || !gsap || minderBeweging()) return;
    gsap.set(el, { autoAlpha: 0 });
    const tl = gsap
      .timeline({ paused: true, defaults: { ease: ZACHT } })
      .set(el, { autoAlpha: 1, immediateRender: false })
      .fromTo(el, { clipPath: "inset(0% 0% 100% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: 0.45, ease: "power3.inOut" })
      .from(el.querySelectorAll(".mn-regel"), { y: 18, autoAlpha: 0, duration: 0.4, stagger: 0.045 }, 0.15)
      .from(el.querySelectorAll(".mn-acties > *"), { y: 18, autoAlpha: 0, duration: 0.4, stagger: 0.045 }, 0.3);
    // Was het menu al open voordat GSAP er was, dan staat het er meteen.
    if (el.hasAttribute("data-open")) tl.progress(1);
    tijdlijn.current = tl;
    return () => {
      tl.revert();
      tijdlijn.current = null;
    };
  }, [gsap]);
  useEffect(() => {
    if (mobiel) tijdlijn.current?.timeScale(1).play();
    else tijdlijn.current?.timeScale(1.6).reverse();
  }, [mobiel]);

  // Bij het verlaten van de homepage niets laten doorlopen.
  useEffect(() => {
    if (!gsap) return;
    const kop = kopRef.current;
    return () => {
      if (kop) gsap.killTweensOf([kop, ...kop.querySelectorAll("*")]);
    };
  }, [gsap, kopRef]);

  // Bovenaan de pagina staat de balk op een telefoon zonder vlak (menu.css); het glas komt pas bij het scrollen.
  const [boven, setBoven] = useState(true);
  useEffect(() => {
    const zet = () => setBoven(window.scrollY < 8);
    zet();
    window.addEventListener("scroll", zet, { passive: true });
    return () => window.removeEventListener("scroll", zet);
  }, []);

  return (
    <header ref={kopRef} className="mn" data-boven={boven ? "" : undefined} data-donker={donker ? "" : undefined} data-mobiel={mobiel ? "" : undefined}>
      <div
        className="mn-balk"
        onPointerEnter={() => setBeelden(true)}
        onPointerLeave={(e) => {
          if (e.pointerType !== "mouse") return;
          setOver(null);
          straks(null, 240);
        }}
      >
        <Link to="/" className="mn-logo" aria-label="Nieuwblik, naar de homepage" onClick={() => setMobiel(false)}>
          <Logo />
        </Link>
        <nav ref={navRef} className="mn-nav" aria-label="Hoofdnavigatie">
          <span ref={pilRef} className="mn-pil" aria-hidden="true" />
          {GROEPEN.map((g) => {
            const is = open === g.titel;
            const knop = (
              <div
                key={g.titel}
                data-item={g.titel}
                className={g.naar ? "mn-knop" : "mn-knop mn-knop--heel"}
                data-open={is ? "" : undefined}
                onPointerEnter={(e) => {
                  if (e.pointerType !== "mouse") return;
                  setOver(g.titel);
                  straks(g.titel, open ? 50 : 110);
                }}
              >
                {g.naar && <Link to={g.naar}>{g.titel}</Link>}
                <button
                  type="button"
                  aria-label={g.naar ? `${g.titel} ${is ? "inklappen" : "uitklappen"}` : undefined}
                  aria-expanded={is}
                  aria-controls={paneelId(g.titel)}
                  onClick={(e) => {
                    window.clearTimeout(timer.current);
                    setBeelden(true);
                    setOpen(is ? null : g.titel);
                    // Met het toetsenbord (detail 0) meteen door naar de eerste link in het paneel.
                    if (!is && e.detail === 0)
                      window.setTimeout(() => document.getElementById(paneelId(g.titel))?.querySelector<HTMLElement>("a")?.focus({ preventScroll: true }), 60);
                  }}
                >
                  {!g.naar && <span>{g.titel}</span>}
                  <ChevronDown aria-hidden="true" />
                </button>
              </div>
            );
            return g.naar ? (
              knop
            ) : (
              <Fragment key={g.titel}>
                <div
                  data-item="Prijzen"
                  className="mn-knop mn-knop--los"
                  onPointerEnter={(e) => {
                    if (e.pointerType !== "mouse") return;
                    setOver("Prijzen");
                    straks(null, 160);
                  }}
                >
                  <Link to="/prijzen">Prijzen</Link>
                </div>
                {knop}
              </Fragment>
            );
          })}
        </nav>
        <button
          ref={mobielKnopRef}
          type="button"
          className="mn-open"
          aria-label={mobiel ? "Sluit menu" : "Menu"}
          aria-expanded={mobiel}
          aria-controls="mn-mobiel"
          onClick={() => {
            setBeelden(true);
            setMobiel((m) => !m);
          }}
        >
          <span />
          <span />
        </button>

        <div
          ref={paneelRef}
          className="mn-paneel"
          style={!open ? { pointerEvents: "none" } : undefined}
          onPointerEnter={(e) => {
            if (e.pointerType !== "mouse" || !openRef.current) return;
            window.clearTimeout(timer.current);
            setOver(openRef.current);
          }}
        >
          <div ref={vlakRef} className="mn-paneel__vlak">
            {GROEPEN.map((g) => (
              <div key={g.titel} id={paneelId(g.titel)} data-inhoud={g.titel} className="mn-inhoud">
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
            ))}
          </div>
        </div>
      </div>

      <Link to="/contact" className="hn-cta mn-contact">
        <span>Contact</span>
      </Link>

      <div ref={mobielRef} id="mn-mobiel" className="mn-mobiel" data-open={mobiel ? "" : undefined} inert={!mobiel}>
        <nav aria-label="Menu">
          <ul>
            {GROEPEN.map((g) => {
              const is = regel === g.titel;
              const sub = `${paneelId(g.titel)}-mobiel`;
              const rij = (
                <li key={g.titel} className="mn-regel">
                  <button type="button" className="mn-regel__kop" aria-expanded={is} aria-controls={sub} onClick={() => setRegel(is ? null : g.titel)}>
                    <span>{g.titel}</span>
                    <ChevronDown aria-hidden="true" />
                  </button>
                  <div id={sub} className="mn-sub" data-open={is ? "" : undefined} inert={!is}>
                    <div>
                      <div className="mn-sub__kaarten">
                        {g.kaarten.map((k) => (
                          <Link key={k.naar} to={k.naar} className="mn-kaart" onClick={() => setMobiel(false)}>
                            {beelden && <img src={k.beeld} alt="" width={480} height={640} decoding="async" fetchPriority="low" />}
                            <span>{k.titel}</span>
                          </Link>
                        ))}
                      </div>
                      {/* Portfolio: de drie beelden zijn genoeg, de rest staat op de portfoliopagina. */}
                      {g.naar === "/portfolio" ? (
                        <Link to="/portfolio" className="mn-alles" aria-label="Bekijk alles in het portfolio" onClick={() => setMobiel(false)}>
                          Bekijk alles <Pijl />
                        </Link>
                      ) : (
                        <ul>
                          {[...g.links, g.alles]
                            .filter((l) => l.naar !== "/gratis-website-analyse")
                            .map((l) => (
                              <li key={l.naar}>
                                <Link to={l.naar} onClick={() => setMobiel(false)}>
                                  {l.titel}
                                </Link>
                              </li>
                            ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </li>
              );
              return g.naar ? (
                rij
              ) : (
                <Fragment key={g.titel}>
                  <li className="mn-regel">
                    <Link to="/prijzen" className="mn-regel__kop" onClick={() => setMobiel(false)}>
                      <span>Prijzen</span>
                      <Pijl />
                    </Link>
                  </li>
                  {rij}
                </Fragment>
              );
            })}
          </ul>
        </nav>
        <div className="mn-acties">
          <Link to="/contact" className="hn-cta" onClick={() => setMobiel(false)}>
            <span>Start je project</span>
          </Link>
          <Link to="/gratis-website-analyse" className="hn-cta hn-cta--lijn" onClick={() => setMobiel(false)}>
            <span>Gratis website-analyse</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default MenuNieuw;
