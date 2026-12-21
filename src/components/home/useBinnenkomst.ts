import { useEffect, useRef, useState } from "react";

/**
 * Voor een entree bij binnenkomst: wacht is true zolang het element nog onder in beeld moet komen. De server levert de
 * eindstand en een element dat bij het laden al in beeld staat, wacht niet; bij "minder beweging" ook niet.
 */
export const useBinnenkomst = <T extends Element>(marge = "0px 0px -20% 0px") => {
  const ref = useRef<T>(null);
  const [wacht, setWacht] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight) return;
    setWacht(true);
    const kijker = new IntersectionObserver(
      ([e]) => {
        if (!e || (!e.isIntersecting && e.boundingClientRect.top > 0)) return;
        kijker.disconnect();
        setWacht(false);
      },
      { rootMargin: marge },
    );
    kijker.observe(el);
    return () => kijker.disconnect();
  }, [marge]);
  return [ref, wacht] as const;
};
