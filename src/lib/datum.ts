/** Datum voor op de site. Vaste tijdzone: anders toont een browser buiten Europa een dag eerder dan de server en geeft React een hydratiefout. */
export const datumTekst = (datum: string, maand: "long" | "short" = "long") =>
  new Date(datum).toLocaleDateString("nl-NL", { year: "numeric", month: maand, day: "numeric", timeZone: "Europe/Amsterdam" });
