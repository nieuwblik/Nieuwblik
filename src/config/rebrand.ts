/**
 * De pagina's die al in de nieuwe merkstijl staan. Hier hangen het menu (TabNav), de zwevende analysekaart en de
 * preview aan. Een pagina ombouwen is dus: de pagina zelf, en hier zijn adres erbij.
 */
const PAGINAS = ["/", "/over-ons", "/reviews", "/contact", "/privacy", "/cookies", "/algemene-voorwaarden"];
/** Hiervan doen ook alle pagina's eronder mee, zoals de cases onder /portfolio. */
const MAPPEN = ["/portfolio"];

export const isNieuwePagina = (pad: string) => {
  const kaal = pad.length > 1 ? pad.replace(/\/+$/, "") : pad;
  return PAGINAS.includes(kaal) || MAPPEN.some((map) => kaal === map || kaal.startsWith(`${map}/`));
};
