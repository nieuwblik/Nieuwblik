import type { ReactNode } from "react";
import type { Kruimel } from "@/lib/kruimels";
import PaginaKop from "@/components/nieuw/PaginaKop";
import GoogleScore from "@/components/nieuw/GoogleScore";
import { AnimatedButton } from "@/components/ui/animated-button";
import "@/components/nieuw/landing.css";

interface LandingHeroProps {
  h1: string;
  subtitle: ReactNode;
  /** Kruimelpad boven de titel. */
  kruimels?: Kruimel[] | undefined;
  /** Eigen knoppen in plaats van "Start nu" en "Ontdek portfolio". */
  knoppen?: ReactNode;
  /** Optioneel blokje tussen de intro en de knoppen. */
  onderIntro?: ReactNode;
}

/** Het laatste woord van de kop komt in het lichte vlak; is dat heel kort ("op maat"), dan de laatste twee. */
export const splitsKop = (kop: string) => {
  const woorden = kop.trim().split(/\s+/);
  const n = woorden.length > 2 && woorden.at(-1)!.length < 5 && woorden.slice(-2).join(" ").length < 14 ? 2 : 1;
  return { titel: woorden.slice(0, -n).join(" "), woord: woorden.slice(-n).join(" ") };
};

/** De kop van de stads-, branche-, dienst- en regiopagina's: PaginaKop met de golf, twee knoppen en de score op Google. */
const LandingHero = ({ h1, subtitle, kruimels, knoppen, onderIntro }: LandingHeroProps) => (
  <PaginaKop {...splitsKop(h1)} intro={subtitle} kruimels={kruimels} className={`hl-hero${h1.length > 42 ? " hl-hero--lang" : ""}`}>
    {onderIntro && <div className="hl-hero__extra">{onderIntro}</div>}
    <div className="hn-acties">
      {knoppen ?? (
        <>
          <AnimatedButton to="/contact">Start nu</AnimatedButton>
          <AnimatedButton to="/portfolio" variant="outline">
            Ontdek portfolio
          </AnimatedButton>
        </>
      )}
    </div>
    <GoogleScore />
  </PaginaKop>
);

export default LandingHero;
