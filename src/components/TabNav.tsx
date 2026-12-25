import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { useLocation } from "@/lib/router-compat";
import MenuNieuw from "@/components/home/MenuNieuw";

/**
 * De schil van de openbare site: het menu (home/MenuNieuw.tsx) en daaronder de pagina. Boven een donkere sectie wordt het menu licht;
 * zulke secties melden zich aan met useDarkNavSection.
 */
type RegisterDarkSection = (el: Element) => () => void;
const DarkSectionContext = createContext<RegisterDarkSection | null>(null);

export function useDarkNavSection<
  T extends Element = HTMLElement,
>(): RefObject<T | null> {
  const register = useContext(DarkSectionContext);
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || !register) return;
    return register(el);
  }, [register]);
  return ref;
}


export default function TabNav({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const kopRef = useRef<HTMLElement>(null);
  // Pagina's beginnen donker: dan staat het logo al in de server-HTML in het wit. Een case opent met een foto, en die is meestal licht.
  const [donker, setDonker] = useState(!pathname.startsWith("/portfolio/"));

  // Een sensorband van 1px over het midden van de balk. Secties melden zich aan via een ref; IntersectionObserver doet het werk, er
  // draait niets per frame.
  const darkSectionsRef = useRef<Set<Element>>(new Set());
  const activeDarkRef = useRef<Set<Element>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    const bouw = () => {
      observerRef.current?.disconnect();
      const kop = kopRef.current;
      if (!kop) return;
      const sensorY = kop.offsetHeight / 2;
      const onder = Math.max(0, window.innerHeight - sensorY - 1);
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) activeDarkRef.current.add(e.target);
            else activeDarkRef.current.delete(e.target);
          }
          setDonker(activeDarkRef.current.size > 0);
        },
        { rootMargin: `-${sensorY}px 0px -${onder}px 0px`, threshold: 0 },
      );
      darkSectionsRef.current.forEach((el) => io.observe(el));
      observerRef.current = io;
    };
    bouw();
    let t: number | undefined;
    const opResize = () => {
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        activeDarkRef.current.clear();
        bouw();
      }, 150);
    };
    window.addEventListener("resize", opResize);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", opResize);
      observerRef.current?.disconnect();
      observerRef.current = null;
    };
  }, []);

  const registerDarkSection = useCallback<RegisterDarkSection>((el) => {
    darkSectionsRef.current.add(el);
    observerRef.current?.observe(el);
    return () => {
      darkSectionsRef.current.delete(el);
      activeDarkRef.current.delete(el);
      observerRef.current?.unobserve(el);
      setDonker(activeDarkRef.current.size > 0);
    };
  }, []);

  return (
    <>
      <MenuNieuw kopRef={kopRef} donker={donker} />
      <main id="inhoud" tabIndex={-1} className="relative outline-none" style={{ overflow: "clip" }}>
        <DarkSectionContext.Provider value={registerDarkSection}>{children}</DarkSectionContext.Provider>
      </main>
    </>
  );
}
