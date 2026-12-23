import type { ReactNode } from "react";
import { Link } from "@/lib/router-compat";
import { ArrowRight } from "lucide-react";
import { LichteSectie, Rijen } from "@/components/nieuw/Sectie";
import Vinkjes from "@/components/nieuw/Vinkjes";
import { caseLaptops, caseTelefoons, type TelefoonFoto } from "@/data/caseMockups";
import { projects } from "@/data/projects";

/** Volgorde van de casefoto's als een pagina zelf niets kiest. */
const STANDAARD = ["laptop:esveld-installatie", "feigro-dakwerken", "taxi-drechterland", "vv-madjoe", "een-bundel-geluk", "esveld-installatie"];

/** Een casefoto: een slug voor de telefoonmockup of "laptop:<slug>" voor de laptopfoto. */
export function kiesFoto(keuze: string): { foto: TelefoonFoto; alt: string; slug: string; naam: string } | null {
  const laptop = keuze.startsWith("laptop:");
  const slug = laptop ? keuze.slice("laptop:".length) : keuze;
  const foto = laptop ? caseLaptops[slug] : caseTelefoons[slug];
  if (!foto) return null;
  const naam = projects.find((p) => p.slug === slug)?.title ?? "een klant";
  return { foto, slug, naam, alt: laptop ? `Website van ${naam} op een laptop` : `Mobiele website van ${naam} op een iPhone` };
}

/**
 * De n-de casefoto voor een pagina. `seed` verschuift de volgorde (bijvoorbeeld per
 * stad of branche), zodat niet elke pagina met dezelfde foto begint.
 */
export function fotoVoor(n: number, seed = "", eigenKeuze: string[] = []) {
  // Alleen cases waar een mockup van is; de rest vult aan met de standaardvolgorde.
  const eigen = eigenKeuze.filter((s) => kiesFoto(s));
  const basis = [...eigen, ...STANDAARD.filter((s) => !eigen.includes(s))];
  let verschuiving = 0;
  for (const teken of seed) verschuiving = (verschuiving * 31 + teken.charCodeAt(0)) >>> 0;
  const start = eigen.length ? 0 : verschuiving % basis.length;
  return kiesFoto(basis[(start + n) % basis.length]!);
}

/** Een casefoto naast de tekst, om en om links en rechts. De foto linkt naar de case. */
export function BeeldBlok({
  foto,
  alt,
  links,
  slug,
  naam,
  children,
}: {
  foto: TelefoonFoto;
  alt: string;
  links: boolean;
  /** Case waar de foto naartoe linkt (/portfolio/<slug>). */
  slug?: string | undefined;
  naam?: string | undefined;
  children: ReactNode;
}) {
  const beeld = (
    <span className="hn-case__beeld">
      <img
        src={foto.src}
        srcSet={foto.srcSet}
        sizes="(min-width: 900px) 42vw, 92vw"
        width={foto.breedte}
        height={foto.hoogte}
        alt={alt}
        loading="lazy"
        decoding="async"
        style={{ objectPosition: `50% ${Math.round(foto.midden * 100)}%` }}
      />
      {slug && (
        <span className="hn-case__pijl">
          <ArrowRight aria-hidden="true" />
        </span>
      )}
    </span>
  );
  return (
    <LichteSectie>
      <div className="hl-beeld" data-rechts={links ? undefined : ""}>
        {slug ? (
          <Link to={`/portfolio/${slug}`} aria-label={`${naam ?? "Case"}: bekijk de case`} className="hn-case">
            {beeld}
          </Link>
        ) : (
          <div>{beeld}</div>
        )}
        <div className="hl-beeld__tekst">{children}</div>
      </div>
    </LichteSectie>
  );
}

/** Tekst zonder foto: de kop links en de tekst rechts ernaast. */
export const TekstBlok = ({ kop, children }: { kop: ReactNode; children: ReactNode }) => (
  <LichteSectie>
    <div className="hl-duo">
      <h2 className="hn-kop">{kop}</h2>
      <div className="hl-tekst hp-zacht">{children}</div>
    </div>
  </LichteSectie>
);

export const BlokKop = ({ children }: { children: ReactNode }) => <h2 className="hn-kop">{children}</h2>;

export const BlokTekst = ({ children }: { children: ReactNode }) => <div className="hl-tekst hp-zacht">{children}</div>;

/** Punten als regels met haarlijnen ertussen: een kopje en een zin. */
export const BlokLijst = ({ items }: { items: { h3: string; sub?: string | undefined; text: ReactNode }[] }) => (
  <Rijen items={items.map((i) => ({ titel: i.h3, sub: i.sub, tekst: i.text }))} />
);

export const BlokVinkjes = ({ items }: { items: ReactNode[] }) => <Vinkjes items={items} />;

/** Een kop met tekst naast een casefoto. Zonder foto blijft het een gewone sectie, zodat er nooit een leeg vlak staat. */
export function BeeldSectie({
  keuze,
  links = true,
  kop,
  children,
}: {
  /** Slug van de telefoonmockup of "laptop:<slug>". */
  keuze: string;
  links?: boolean;
  kop: ReactNode;
  children: ReactNode;
}) {
  const foto = kiesFoto(keuze);
  const inhoud = (
    <>
      <BlokKop>{kop}</BlokKop>
      {children}
    </>
  );
  if (!foto) return <LichteSectie>{inhoud}</LichteSectie>;
  return (
    <BeeldBlok foto={foto.foto} alt={foto.alt} slug={foto.slug} naam={foto.naam} links={links}>
      {inhoud}
    </BeeldBlok>
  );
}
