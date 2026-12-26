import type { ElementType, ReactNode } from "react";
import type { Kruimel } from "@/lib/kruimels";
import GoogleSterren from "@/components/nieuw/GoogleSterren";
import LandingHero from "@/components/LandingHero";
import MeerLinks from "@/components/nieuw/MeerLinks";
import { LichteSectie, Rijen, SectieKop as Kop } from "@/components/nieuw/Sectie";
import VinkjesLijst from "@/components/nieuw/Vinkjes";
import { Strook } from "@/components/dienst/Strook";
import { AnimatedButton } from "@/components/ui/animated-button";
import { companyInfo } from "@/config/company";

/*
 * Bouwblokken voor de dienst-, prijs- en werkgebiedpagina's in de nieuwe stijl (landing.css): lichte secties, haarlijnen in plaats
 * van kaarten en een donker vlak voor het aanbod.
 */

export function DienstHero({
  kruimels,
  titel,
  accent,
  intro,
  kader,
  knop,
  tweedeKnop,
}: {
  /** Alleen op pagina's die onder een andere vallen. */
  kruimels?: Kruimel[];
  /** Eerste deel van de kop. */
  titel: string;
  /** Laatste deel van de kop (optioneel). */
  accent?: string;
  intro: ReactNode;
  /** Optionele extra alinea onder de intro. */
  kader?: ReactNode;
  knop: { label: string; to: string };
  /** Tweede knop (alleen een rand). Zonder deze prop: WhatsApp. */
  tweedeKnop?: { label: string; to: string };
}) {
  return (
    <LandingHero
      h1={accent ? `${titel} ${accent}` : titel}
      subtitle={intro}
      kruimels={kruimels}
      onderIntro={kader ? <div className="hl-tekst">{kader}</div> : undefined}
      knoppen={
        <>
          <AnimatedButton to={knop.to}>{knop.label}</AnimatedButton>
          {tweedeKnop ? (
            <AnimatedButton to={tweedeKnop.to} variant="outline">
              {tweedeKnop.label}
            </AnimatedButton>
          ) : (
            <AnimatedButton href={companyInfo.whatsapp} variant="outline">
              WhatsApp direct
            </AnimatedButton>
          )}
        </>
      }
    />
  );
}

export const Sectie = ({ children }: { children: ReactNode }) => <LichteSectie>{children}</LichteSectie>;

export const SectieKop = Kop;

export interface Pijler {
  icon?: ElementType;
  title: string;
  subtitle?: string;
  description: string;
}

/** Drie of vier punten naast elkaar. */
export const Pijlers = ({ items }: { items: Pijler[] }) => (
  <Strook items={items.map((p) => ({ titel: p.title, sub: p.subtitle, tekst: p.description }))} />
);

/** Een werkwijze in stappen, onder elkaar. */
export const Stappen = ({ items }: { items: { title: string; description: string }[] }) => (
  <Rijen items={items.map((s) => ({ titel: s.title, tekst: s.description }))} genummerd />
);

/** Wat erbij hoort: links kop, prijs of termijn en knop, rechts de punten als regels met eronder wat er ook kan. */
export const Inbegrepen = ({ titel, intro, knop, punten, ook }: { titel: string; intro: ReactNode; knop: string; punten: string[]; ook: string }) => (
  <LichteSectie>
    <div className="hl-duo dv-inbegrepen">
      <div>
        <SectieKop titel={titel} intro={intro} />
        <AnimatedButton to="/contact">{knop}</AnimatedButton>
      </div>
      <div>
        <VinkjesLijst items={punten} />
        <p className="hp-zacht">{ook}</p>
      </div>
    </div>
  </LichteSectie>
);

/** Prijs- of offerteblok: een donker vlak met de knop ernaast. */
export const GroenPaneel = ({
  titel,
  tekst,
  knop,
}: {
  titel: string;
  tekst: ReactNode;
  /** to voor een interne pagina, href voor een externe link (nieuw tabblad). */
  knop: { label: string; to?: string; href?: string };
}) => (
  <LichteSectie>
    <div className="hl-paneel">
      <Kop titel={titel} intro={tekst} actie={<AnimatedButton {...(knop.href ? { href: knop.href } : { to: knop.to ?? "/contact" })}>{knop.label}</AnimatedButton>} />
    </div>
  </LichteSectie>
);

/** Vragen met alle antwoorden zichtbaar. */
export const Vragen = ({ items }: { items: { question: string; answer: string }[] }) => (
  <ul className="hl-rijen">
    {items.map((f) => (
      <li key={f.question}>
        <h3 data-faq-vraag="">{f.question}</h3>
        <p className="hp-zacht">{f.answer}</p>
      </li>
    ))}
  </ul>
);

/** Citaat van een klant. `google`: het is een Google-review met 5 sterren en ziet er ook zo uit. */
export const Quote = ({ tekst, naam, google }: { tekst: string; naam: string; google?: boolean }) => (
  <figure className={google ? "hl-citaat hl-citaat--google" : "hl-citaat"}>
    {google && <GoogleSterren />}
    <blockquote>
      <p>“{tekst}”</p>
    </blockquote>
    <figcaption className="hp-zacht">{naam}</figcaption>
  </figure>
);

/** Lopende tekst. */
export const Tekst = ({ children }: { children: ReactNode }) => <div className="hl-tekst hp-zacht">{children}</div>;

export interface Pakket {
  naam: string;
  prijs: string;
  omschrijving: string;
  levertijd?: string;
  /** Donker vlak, voor het meest gekozen pakket. */
  uitgelicht?: boolean;
  /** Wat erin zit (optioneel). */
  punten?: string[];
}

/** Prijzen naast elkaar; op telefoon en tablet onder elkaar. */
export const Pakketten = ({ items, knop = "Start je project" }: { items: Pakket[]; knop?: string }) => (
  <div className="hl-pakketten">
    {items.map((p) => {
      const vanaf = /^vanaf\s+/i.test(p.prijs);
      return (
        <article key={p.naam} className={`hl-pakket${p.uitgelicht ? " hl-paneel" : ""}`}>
          <h3>{p.naam}</h3>
          <p className="hl-pakket__prijs">
            {vanaf && <span className="hp-zacht">vanaf</span>} <strong>{p.prijs.replace(/^vanaf\s+/i, "")}</strong>
          </p>
          <p className="hp-zacht">{p.omschrijving}</p>
          {p.punten && <VinkjesLijst items={p.punten} />}
          <div className="hl-pakket__onder">
            {p.levertijd && <p className="hp-zacht">Levertijd: {p.levertijd}</p>}
            <AnimatedButton to="/contact" variant={p.uitgelicht ? "solid" : "outline"}>
              {knop}
            </AnimatedButton>
          </div>
        </article>
      );
    })}
  </div>
);

/** Lijst met vinkjes in twee kolommen. */
export const Vinkjes = ({ items }: { items: string[] }) => <VinkjesLijst items={items} breed />;

/** Interne links (branches, regio's). */
export const Linkjes = ({ items }: { items: { label: string; to: string }[] }) => <MeerLinks items={items} />;
