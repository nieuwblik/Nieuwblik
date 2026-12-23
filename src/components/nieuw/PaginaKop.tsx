import type { ReactNode } from "react";
import { useDarkNavSection } from "@/components/TabNav";
import Golf from "@/components/home/Golf";
import "@/components/home/home.css";
import "@/components/nieuw/pagina.css";

interface PaginaKopProps {
  /** Het eerste deel van de kop; het laatste woord (of de laatste twee) staat in het lichte vlak, zoals "Enkhuizen." op de homepage. */
  titel: string;
  woord: string;
  intro: ReactNode;
  /** Knoppen of andere acties onder de tekst. */
  children?: ReactNode;
  /** Beeld aan de rechterkant. Zonder beeld loopt daar de groene golf; allebei tegelijk is te druk. */
  beeld?: ReactNode;
  className?: string;
}

/** De kop van elke pagina in de nieuwe stijl: de hero van de homepage, maar compact, zodat de inhoud eronder meteen in beeld komt. */
const PaginaKop = ({ titel, woord, intro, children, beeld, className }: PaginaKopProps) => {
  const donker = useDarkNavSection<HTMLElement>();
  return (
    <section ref={donker} className={`hp-kop${className ? ` ${className}` : ""}`}>
      {!beeld && <Golf className="hn-golf hp-kop__golf" />}
      <div className="container">
        <div className="hp-kop__tekst">
          <h1>
            {titel}{" "}
            <span className="hp-kop__blok">
              <span>{woord}</span>
            </span>
          </h1>
          <p className="hn-lead">{intro}</p>
          {children}
        </div>
        {beeld}
      </div>
    </section>
  );
};

export default PaginaKop;
