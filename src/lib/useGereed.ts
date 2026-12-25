import { useEffect, useState } from "react";

/**
 * Wordt true zodra React de pagina heeft overgenomen. Een verzendknop is tot dan een gewone knop
 * (type="button"): anders verstuurt de browser het formulier zelf en komen naam, e-mail en telefoon in het webadres.
 */
export function useGereed(): boolean {
  const [gereed, setGereed] = useState(false);
  useEffect(() => setGereed(true), []);
  return gereed;
}
