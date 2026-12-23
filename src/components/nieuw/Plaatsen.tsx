import Pijl from "@/components/home/Pijl";
import { Link } from "@/lib/router-compat";
import "@/components/nieuw/landing.css";
import "@/components/nieuw/regio.css";

export interface Plaats {
  naam: string;
  /** Kleine regel onder de naam: de provincie of een korte omschrijving. */
  noot: string;
  to: string;
}

/** Plaatsen op de regio- en werkgebiedpagina's: de lijst van MeerLinks, met de naam groter en een kleine regel eronder. */
const Plaatsen = ({ items }: { items: Plaats[] }) => (
  <ul className="hl-links hr-plaatsen">
    {items.map((p) => (
      <li key={p.to}>
        <Link to={p.to}>
          <span>
            <span className="hr-plaatsen__naam">{p.naam}</span> <span className="hr-plaatsen__noot hp-zacht">{p.noot}</span>
          </span>
          <Pijl />
        </Link>
      </li>
    ))}
  </ul>
);

export default Plaatsen;
