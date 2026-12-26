import { Link } from "@/lib/router-compat";
import type { Kruimel } from "@/lib/kruimels";

/** Het kruimelpad boven de titel (zie PaginaKop). Voor zoekmachines staat hetzelfde pad in de structured data. */
const Breadcrumb = ({ items }: { items: Kruimel[] }) => (
  <nav aria-label="Kruimelpad" className="hp-kruimels">
    <ol>
      {[{ label: "Home", path: "/" }, ...items].map((item, i) => (
        <li key={item.path}>
          {i === items.length ? <span aria-current="page">{item.label}</span> : <Link to={item.path} activeOptions={{ exact: true }}>{item.label}</Link>}
        </li>
      ))}
    </ol>
  </nav>
);

export default Breadcrumb;
