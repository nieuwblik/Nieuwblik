import { useEffect, useRef, type ReactNode } from "react";
import { Link } from "@/lib/router-compat";
import Reveal from "@/components/Reveal";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useDarkNavSection } from "@/components/TabNav";
import { useReducedMotion } from "@/lib/reduced-motion";
import NMerk from "@/components/home/NMerk";
import logo from "@/assets/logo.webp";
import studio960 from "@/assets/footer/footer-studio-960.webp";
import studio1600 from "@/assets/footer/footer-studio-1600.webp";
import studio2560 from "@/assets/footer/footer-studio-2560.webp";
import { companyInfo } from "@/config/company";
import { LEVERTIJD, PRIJZEN, REVIEWS, euroTeken } from "@/config/business";

/*
 * Footer in twee delen, naar het voorbeeld van Interieurstudio Laan:
 *  - bovenaan een afsluitende call-to-action op een schermbrede sfeerfoto
 *    (avondstudio aan de haven, Higgsfield) die via een verloop overloopt in
 *    het groen van de footer;
 *  - daaronder links het logo met omschrijving, rechts vier korte
 *    linkkolommen en onderaan de juridische regel.
 * Op de homepage staat de foto-CTA uit (cta={false}): daar sluit de
 * sectie met Job de pagina al af. Boven de footer staat daar het logo in het
 * groot (home/VoetNieuw.tsx), dus hier alleen de N met de naam.
 */

const GROEN = "hsl(160 84% 12%)";
const TELEFOON = `tel:${companyInfo.phone.replace(/\s/g, "")}`;

// Bewust kort: hier staat wat bezoekers onderaan zoeken. De overige landingspagina's hangen aan een overzicht:
// alle SEO-plaatsen aan /seo-noord-holland, alle plaatsen aan /werkgebied en de regiopagina's, alle branches aan
// /website-laten-maken#branches en de rest aan /diensten. Haal je daar een link weg, controleer dan of de pagina nog
// ergens anders gelinkt is.
const NAVIGATIE = [
  { label: "Portfolio", to: "/portfolio" },
  { label: "Prijzen", to: "/prijzen" },
  { label: "Over ons", to: "/over-ons" },
  { label: "Reviews", to: "/reviews" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" },
];

const DIENSTEN = [
  { label: "Alle diensten", to: "/diensten" },
  { label: "Website laten maken", to: "/website-laten-maken" },
  { label: "Website op maat", to: "/diensten/website-op-maat" },
  { label: "Webshops", to: "/diensten/webshops" },
  { label: "SEO", to: "/seo-noord-holland" },
  { label: "Wat kost een website", to: "/wat-kost-een-website" },
  { label: "Gratis website-analyse", to: "/gratis-website-analyse" },
];

const WERKGEBIED = [
  { label: "Enkhuizen", to: "/website-laten-maken-enkhuizen" },
  { label: "West-Friesland", to: "/werkgebied/west-friesland" },
  { label: "Noord-Holland", to: "/regio/noord-holland" },
  { label: "Alle plaatsen", to: "/werkgebied" },
  { label: "Alle branches", to: "/website-laten-maken#branches" },
];

const VOLG = [
  {
    label: "WhatsApp",
    href: companyInfo.whatsapp,
    vlak: "0 0 24 24",
    pad: "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z",
  },
  {
    label: "Google-reviews",
    href: REVIEWS.profielUrl,
    vlak: "0 0 24 24",
    pad: "M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z",
  },
];

const JURIDISCH = [
  { label: "Privacy", to: "/privacy" },
  { label: "Cookies", to: "/cookies" },
  { label: "Algemene voorwaarden", to: "/algemene-voorwaarden" },
];

const LINK = "transition-colors duration-200 hover:text-white";

function Kolom({
  titel,
  className,
  children,
}: {
  titel: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <h2 className="mb-5 text-sm font-normal text-white/60">{titel}</h2>
      <ul className="space-y-3 text-[0.9375rem] text-white/85">{children}</ul>
    </div>
  );
}

/**
 * Foto die iets trager meeschuift dan de pagina. Eén scroll-listener die
 * alleen een transform zet, en alleen zolang de sectie in beeld is.
 */
function useParallax() {
  const sectieRef = useRef<HTMLElement | null>(null);
  const fotoRef = useRef<HTMLImageElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const sectie = sectieRef.current;
    const foto = fotoRef.current;
    if (!sectie || !foto || reduced) return;

    let frame = 0;
    let inBeeld = false;
    const zet = () => {
      frame = 0;
      const r = sectie.getBoundingClientRect();
      const vh = window.innerHeight;
      // -1 als de sectie net onderin binnenkomt, 1 als hij bovenin verdwijnt.
      const p = Math.max(
        -1,
        Math.min(1, (vh / 2 - (r.top + r.height / 2)) / ((vh + r.height) / 2)),
      );
      foto.style.transform = `translate3d(0, ${(p * 8).toFixed(2)}%, 0)`;
    };
    const onScroll = () => {
      if (inBeeld && !frame) frame = requestAnimationFrame(zet);
    };
    const io = new IntersectionObserver(([e]) => {
      inBeeld = !!e?.isIntersecting;
      if (inBeeld) onScroll();
    });
    io.observe(sectie);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  return { sectieRef, fotoRef };
}

function FooterCta() {
  const { sectieRef, fotoRef } = useParallax();
  return (
    <section
      ref={sectieRef}
      aria-labelledby="footer-cta-kop"
      className="relative isolate overflow-hidden"
    >
      <img
        ref={fotoRef}
        src={studio1600}
        srcSet={`${studio960} 960w, ${studio1600} 1600w, ${studio2560} 2560w`}
        sizes="100vw"
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-x-0 -top-[10%] -z-10 h-[120%] w-full object-cover will-change-transform"
        style={{ objectPosition: "50% 50%" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10"
        style={{
          background: `linear-gradient(180deg, hsl(160 60% 4% / 0.55) 0%, hsl(160 60% 4% / 0.45) 55%, ${GROEN} 100%)`,
        }}
      />
      <div className="container mx-auto px-6 py-[clamp(7rem,4rem+12vw,15rem)] text-center">
        <Reveal>
          <h2
            id="footer-cta-kop"
            className="mx-auto max-w-3xl font-bold tracking-tight text-white"
            style={{
              fontSize: "clamp(2.4rem, 1.2rem + 4.6vw, 5rem)",
              lineHeight: 1.02,
            }}
          >
            Klaar om gevonden te worden?
          </h2>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mx-auto mt-6 max-w-lg text-base leading-relaxed text-white/80 md:text-lg">
            Een website op maat die klanten oplevert. Vanaf{" "}
            {euroTeken(PRIJZEN.starter)}, binnen {LEVERTIJD.standaard} online,
            met persoonlijk contact vanuit {companyInfo.address.city}.
          </p>
        </Reveal>
        <Reveal
          delay={0.16}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          <AnimatedButton to="/contact" size="lg" variant="white">
            Start je project
          </AnimatedButton>
          <AnimatedButton href={TELEFOON} size="lg" variant="outlineWhite">
            Bel {companyInfo.phone}
          </AnimatedButton>
        </Reveal>
      </div>
    </section>
  );
}

const Footer = ({ cta = true }: { cta?: boolean }) => {
  // Donkere achtergrond: de vaste header schakelt naar licht zolang dit eronder zit.
  const darkRef = useDarkNavSection<HTMLElement>();
  const jaar = new Date().getFullYear();
  const { address } = companyInfo;

  return (
    <footer
      ref={darkRef}
      className="relative overflow-hidden text-white"
      style={{ background: GROEN }}
    >
      {cta && <FooterCta />}

      <div className="container mx-auto px-6 md:px-12">
        <div className="voet-raster grid grid-cols-2 gap-x-6 gap-y-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-6">
          <div className="col-span-2 lg:col-span-4">
            <Link
              to="/"
              aria-label="Nieuwblik, naar de homepage"
              className="inline-block"
            >
              {cta ? (
                <img
                  src={logo}
                  alt="Nieuwblik"
                  width={400}
                  height={113}
                  loading="lazy"
                  className="h-auto w-44 brightness-0 invert"
                />
              ) : (
                <span className="voet-naam">
                  <NMerk />
                  {companyInfo.name}
                </span>
              )}
            </Link>
            <p className="mt-6 max-w-sm text-[0.9375rem] leading-relaxed text-white/65">
              Webdesign bureau dat strategie en design combineert tot meetbaar
              resultaat. Geen templates, elk project op maat gebouwd.
            </p>
          </div>

          <nav aria-label="Footer" className="contents">
            <Kolom titel="Navigatie" className="lg:col-span-2">
              {NAVIGATIE.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={LINK}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </Kolom>
            <Kolom titel="Diensten" className="lg:col-span-2">
              {DIENSTEN.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={LINK}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </Kolom>
            <Kolom titel="Werkgebied" className="lg:col-span-2">
              {WERKGEBIED.map((l) => (
                <li key={l.to}>
                  <Link to={l.to} className={LINK}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </Kolom>
          </nav>

          <Kolom titel="Contact" className="lg:col-span-2">
            <li>
              <a href={TELEFOON} className={LINK}>
                {companyInfo.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${companyInfo.email}`} className={LINK}>
                {companyInfo.email}
              </a>
            </li>
            <li>
              <a
                href={address.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`${LINK} inline-block leading-relaxed`}
              >
                {address.street}
                <br />
                {address.postalCode} {address.city}
              </a>
            </li>
            <li className="flex gap-3 pt-2">
              {VOLG.map((v) => (
                <a
                  key={v.label}
                  href={v.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${v.label} (opent in nieuw venster)`}
                  className="grid h-11 w-11 place-items-center rounded-[4px] bg-white/10 text-white transition-colors duration-200 hover:bg-white hover:text-[#1d1f20]"
                  style={{
                    clipPath:
                      "polygon(0 0, 100% 0, 100% calc(100% - 11px), calc(100% - 11px) 100%, 0 100%)",
                  }}
                >
                  <svg
                    viewBox={v.vlak}
                    fill="currentColor"
                    aria-hidden="true"
                    focusable="false"
                    className="h-[1.15rem] w-[1.15rem]"
                  >
                    <path d={v.pad} />
                  </svg>
                </a>
              ))}
            </li>
          </Kolom>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-5 text-sm text-white/60 md:flex-row md:items-center md:justify-between md:pr-28">
          <p>
            © {jaar} {companyInfo.name} · KvK {companyInfo.kvk}
          </p>
          <ul className="flex flex-wrap items-center gap-x-6">
            {JURIDISCH.map((l) => (
              <li key={l.to}>
                <Link
                  to={l.to}
                  className={`${LINK} inline-flex min-h-11 items-center`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
