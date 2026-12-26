import { SITE_URL } from "@/config/site";
import type { BreadcrumbItem } from "@/lib/structured-data";

/**
 * Het kruimelpad van een pagina, zonder "Home". Alleen op pagina's die onder een andere vallen: een case, een artikel, een stad.
 * Hoofdpagina's (Diensten, Prijzen, Contact) hebben er geen. Zichtbaar via PaginaKop, voor zoekmachines via kruimelSchema:
 * geef beide dezelfde lijst, dan zeggen ze altijd hetzelfde.
 */
export interface Kruimel {
  label: string;
  path: string;
}

export const DIENSTEN: Kruimel = { label: "Diensten", path: "/diensten" };
export const WEBSITE_LATEN_MAKEN: Kruimel = { label: "Website laten maken", path: "/website-laten-maken" };
export const WERKGEBIED: Kruimel = { label: "Werkgebied", path: "/werkgebied" };

/** Dezelfde lijst voor de BreadcrumbList in de structured data (SEOHead). */
export const kruimelSchema = (kruimels: Kruimel[]): BreadcrumbItem[] =>
  [{ label: "Home", path: "/" }, ...kruimels].map(({ label, path }) => ({ name: label, url: `${SITE_URL}${path}` }));
