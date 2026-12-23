import type { ReactNode } from "react";
import { useDarkNavSection } from "@/components/TabNav";
import Golf, { boog } from "@/components/home/Golf";
import "@/components/home/home.css";
import "@/components/nieuw/pagina.css";

/**
 * De golf komt achter de lichte heuvel onder de kop vandaan (Heuvel.tsx) en loopt rechtsboven het scherm uit, zodat hij nergens recht
 * wordt afgesneden. Breed rechts naast de tekst, smal onder de knoppen langs.
 */
const GOLF_BREED = boog([1627, 800], [[640, 960], [960, 690], [1060, 210], [1760, 190]], [95, 190], [[0.2, 260, true], [0.5, 300], [0.72, 300, true], [0.95, 320]]);
const GOLF_SMAL = boog([390, 260], [[40, 330], [170, 190], [230, 95], [450, 70]], [40, 72], [[0.2, 110, true], [0.55, 120], [0.92, 120, true]]);

interface PaginaKopProps {
  /** Het eerste deel van de kop; het laatste woord (of de laatste twee) staat in het lichte vlak, zoals "Enkhuizen." op de homepage. */
  titel?: string | undefined;
  woord: string;
  intro?: ReactNode;
  /** Knoppen of andere acties onder de tekst. */
  children?: ReactNode;
  /** Beeld aan de rechterkant. Zonder beeld loopt daar de groene golf; allebei tegelijk is te druk. */
  beeld?: ReactNode;
  /** Uit op pagina's die alleen om de tekst gaan, zoals de voorwaarden. */
  golf?: boolean;
  className?: string;
}

/** De kop van elke pagina in de nieuwe stijl: de hero van de homepage, maar compact, zodat de inhoud eronder meteen in beeld komt. */
const PaginaKop = ({ titel, woord, intro, children, beeld, golf = !beeld, className }: PaginaKopProps) => {
  const donker = useDarkNavSection<HTMLElement>();
  return (
    <section ref={donker} className={`hp-kop${className ? ` ${className}` : ""}`}>
      {golf && (
        <>
          <Golf vorm={GOLF_BREED} className="hn-golf hp-kop__golf hp-kop__golf--breed" />
          <Golf vorm={GOLF_SMAL} className="hn-golf hp-kop__golf hp-kop__golf--smal" />
        </>
      )}
      <div className="container">
        <div className="hp-kop__tekst">
          <h1>
            {titel && `${titel} `}
            <span className={`hp-kop__blok${/[gjpqy,]/.test(woord) ? " hp-kop__blok--staart" : ""}`}>
              <span>{woord}</span>
            </span>
          </h1>
          {intro && <p className="hn-lead">{intro}</p>}
          {children}
        </div>
        {beeld}
      </div>
    </section>
  );
};

export default PaginaKop;
