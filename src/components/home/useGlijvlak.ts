import { useEffect, useLayoutEffect, useRef } from "react";

const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;

/**
 * Het vlak achter de gekozen rij in een lijst (.hn-lijst): één laag die naar die rij glijdt. De tekst erin schuift precies
 * even ver de andere kant op en blijft dus stilstaan. Alleen transforms, zodat de browser onderweg niets hoeft te tekenen.
 */
export const useGlijvlak = (rijen: string, actief: number) => {
  const vlak = useRef<HTMLDivElement>(null);
  useIsoLayoutEffect(() => {
    const el = vlak.current;
    const lijst = el?.closest(".hn-lijst");
    if (!el || !lijst) return;
    const leg = () => {
      const rij = lijst.querySelectorAll(rijen)[actief]!.getBoundingClientRect();
      el.style.setProperty("--y", `${rij.top - lijst.getBoundingClientRect().top}px`);
      el.style.setProperty("--h", `${rij.height}px`);
    };
    leg();
    const kijker = new ResizeObserver(leg);
    kijker.observe(lijst);
    return () => kijker.disconnect();
  }, [rijen, actief]);
  return vlak;
};
