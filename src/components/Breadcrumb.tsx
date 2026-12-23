import { Link } from "@/lib/router-compat";
import "@/components/nieuw/landing.css";

interface BreadcrumbItem {
  label: string;
  path: string;
}

/** Kruimelpad met microdata. Staat in de nieuwe stijl onder de kop van de pagina, zodat er niets boven de titel staat. */
const Breadcrumb = ({ items }: { items: BreadcrumbItem[] }) => (
  <nav aria-label="Kruimelpad" className="hl-kruimels">
    <ol itemScope itemType="https://schema.org/BreadcrumbList">
      {[{ label: "Home", path: "/" }, ...items].map((item, i) => (
        <li key={item.path} itemProp="itemListElement" itemScope itemType="https://schema.org/ListItem">
          {i === items.length ? (
            <span itemProp="name" aria-current="page">
              {item.label}
            </span>
          ) : (
            <Link to={item.path} itemProp="item">
              <span itemProp="name">{item.label}</span>
            </Link>
          )}
          <meta itemProp="position" content={String(i + 1)} />
        </li>
      ))}
    </ol>
  </nav>
);

export default Breadcrumb;
