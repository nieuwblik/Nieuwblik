import type { ReactNode } from "react";
import { useDarkNavSection } from "@/components/TabNav";
import "@/components/home/home.css";
import "@/components/nieuw/pagina.css";
import "@/components/nieuw/landing.css";

interface SectieProps {
  children: ReactNode;
  className?: string;
  id?: string | undefined;
}

/** Lichte sectie, in de toon van het werk en de prijzen op de homepage. Twee lichte secties na elkaar delen hun tussenruimte. */
export const LichteSectie = ({ children, className, id }: SectieProps) => (
  <section id={id} className={`hl-sectie hp-licht${className ? ` ${className}` : ""}`}>
    <div className="container">{children}</div>
  </section>
);

/** Donkere sectie; het menu kleurt erboven mee. */
export const DonkereSectie = ({ children, className, id }: SectieProps) => {
  const ref = useDarkNavSection<HTMLElement>();
  return (
    <section ref={ref} id={id} className={`hl-sectie hl-donker${className ? ` ${className}` : ""}`}>
      <div className="container">{children}</div>
    </section>
  );
};

/** Kop van een sectie, met een korte tekst eronder en eventueel een knop rechts. */
export const SectieKop = ({ titel, intro, actie }: { titel: ReactNode; intro?: ReactNode; actie?: ReactNode }) => (
  <div className="hl-kop">
    <div>
      <h2 className="hn-kop">{titel}</h2>
      {intro && <p className="hp-zacht">{intro}</p>}
    </div>
    {actie}
  </div>
);

/** Rijen met een haarlijn ertussen: een kopje links, de tekst rechts. Zoals de stappen op /over-ons. */
export const Rijen = ({ items, genummerd }: { items: { titel: ReactNode; sub?: ReactNode; tekst: ReactNode }[]; genummerd?: boolean }) => {
  const Lijst = genummerd ? "ol" : "ul";
  return (
    <Lijst className="hl-rijen">
      {items.map((item, i) => (
        <li key={i}>
          <h3>{item.titel}</h3>
          <div>
            <p className="hp-zacht">{item.tekst}</p>
            {item.sub && <p className="hl-sub">{item.sub}</p>}
          </div>
        </li>
      ))}
    </Lijst>
  );
};

/** Drie of vier punten naast elkaar, elk onder een haarlijn. Zoals "Waar we voor staan" op /over-ons. */
export const Kolommen = ({ items }: { items: { titel: ReactNode; sub?: ReactNode; tekst: ReactNode }[] }) => (
  <ul className="hl-kolommen" data-aantal={items.length}>
    {items.map((item, i) => (
      <li key={i}>
        <h3>{item.titel}</h3>
        <p className="hp-zacht">{item.tekst}</p>
        {item.sub && <p className="hl-sub">{item.sub}</p>}
      </li>
    ))}
  </ul>
);
