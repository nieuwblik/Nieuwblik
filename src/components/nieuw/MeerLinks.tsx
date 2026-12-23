import Pijl from "@/components/home/Pijl";
import { Link } from "@/lib/router-compat";
import "@/components/nieuw/landing.css";

/** Verwijzingen naar andere pagina's (plaatsen, branches, regio's) als rustige lijst in kolommen. */
const MeerLinks = ({ items }: { items: { label: string; to: string }[] }) => (
  <ul className="hl-links">
    {items.map((l) => (
      <li key={l.to}>
        <Link to={l.to}>
          {l.label}
          <Pijl />
        </Link>
      </li>
    ))}
  </ul>
);

export default MeerLinks;
