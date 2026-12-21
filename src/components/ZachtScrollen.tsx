import { useEffect } from "react";

/**
 * Heel licht nalopen van het muiswiel, alleen op een vaste computer met een muis. Niet op Macs, telefoons, tablets en
 * laptops: daar scrolt het systeem zelf al vloeiend en voelt dit als vertraging.
 *
 * Een browser vertelt niet of iets een laptop is. Daarom gaat het alleen aan als niets daarop wijst (accu, aanraakscherm,
 * klein scherm) en alleen voor een wiel met vaste stappen. Eén beweging van een touchpad en het blijft uit. Bij twijfel
 * scrolt de browser dus gewoon zelf. Toetsen, de schuifbalk, links en scrollen binnen een vak blijven altijd gewoon.
 */
const TOUCHPAD = "nb-touchpad";
/** Twee keer uitvloeien achter elkaar: zacht op gang, zacht tot stilstand, zonder doorschieten. In seconden. */
const OP_GANG = 0.035;
const NALOOP = 0.075;

type Accu = { charging: boolean; level: number };

/** Een volle accu aan de lader is niet te onderscheiden van geen accu; de andere kenmerken vangen dat meestal op. */
const heeftAccu = async () => {
  const vraag = (navigator as unknown as { getBattery?: () => Promise<Accu> }).getBattery;
  if (!vraag) return false;
  try {
    const accu = await vraag.call(navigator);
    return !accu.charging || accu.level < 1;
  } catch {
    return false;
  }
};

const isVasteComputer = async () => {
  const past = (q: string) => window.matchMedia(q).matches;
  if (/Mac|iPhone|iPad|Android|Mobile|CrOS/i.test(navigator.userAgent)) return false;
  if (!past("(hover: hover) and (pointer: fine)") || past("(any-pointer: coarse)") || navigator.maxTouchPoints > 0) return false;
  if (past("(prefers-reduced-motion: reduce)")) return false;
  // Laptops staan meestal op 1280 tot 1536 punten breed, een los beeldscherm op 1920 of meer.
  if (Math.max(window.screen.width, window.screen.height) < 1680) return false;
  try {
    if (sessionStorage.getItem(TOUCHPAD)) return false;
  } catch {
    // Geen opslag: dan herkennen we een touchpad pas bij de eerste beweging.
  }
  return !(await heeftAccu());
};

/** Kan iets tussen de muis en de pagina zelf nog die kant op scrollen, dan is het wiel daarvoor. */
const scrolltZelf = (doel: EventTarget | null, richting: number) => {
  for (let el = doel instanceof Element ? doel : null; el && el !== document.body && el !== document.documentElement; el = el.parentElement) {
    if (el.scrollHeight <= el.clientHeight + 1 || !/auto|scroll/.test(getComputedStyle(el).overflowY)) continue;
    if (richting < 0 ? el.scrollTop > 0 : el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
  }
  return false;
};

const start = () => {
  const wortel = document.documentElement;
  let doel = 0;
  let tussen = 0;
  let plek = 0;
  let gezet = 0;
  let vorige = 0;
  let beeld = 0;

  const stop = () => {
    cancelAnimationFrame(beeld);
    beeld = 0;
  };
  const stap = (nu: number) => {
    // Iets anders heeft gescrold (schuifbalk, toets, link): dat gaat voor.
    if (Math.abs(window.scrollY - gezet) > 2) return stop();
    const dt = Math.min(0.05, (nu - vorige) / 1000);
    vorige = nu;
    tussen += (doel - tussen) * (1 - Math.exp(-dt / OP_GANG));
    plek += (tussen - plek) * (1 - Math.exp(-dt / NALOOP));
    const klaar = Math.abs(doel - plek) < 0.4;
    if (klaar) plek = doel;
    window.scrollTo({ top: plek, behavior: "instant" });
    gezet = window.scrollY;
    beeld = klaar ? 0 : requestAnimationFrame(stap);
  };

  const opWiel = (e: WheelEvent) => {
    if (e.defaultPrevented || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
    // Een wiel met vaste stappen meldt hele veelvouden van 120. Al het andere is een touchpad of een heel fijn wiel.
    const slag = (e as WheelEvent & { wheelDeltaY?: number }).wheelDeltaY ?? 0;
    if (!slag || slag % 120 !== 0) {
      weg();
      try {
        sessionStorage.setItem(TOUCHPAD, "1");
      } catch {
        // Niet te onthouden; tot de volgende keer laden is het in elk geval uit.
      }
      return;
    }
    if (getComputedStyle(wortel).overflowY === "hidden" || scrolltZelf(e.target, e.deltaY)) return;
    e.preventDefault();
    if (!beeld) {
      doel = tussen = plek = gezet = window.scrollY;
      vorige = performance.now();
      beeld = requestAnimationFrame(stap);
    }
    const maat = e.deltaMode === 1 ? 100 / 3 : e.deltaMode === 2 ? window.innerHeight * 0.9 : 1;
    doel = Math.min(wortel.scrollHeight - window.innerHeight, Math.max(0, doel + e.deltaY * maat));
  };
  const weg = () => {
    stop();
    window.removeEventListener("wheel", opWiel);
  };
  window.addEventListener("wheel", opWiel, { passive: false });
  return weg;
};

const ZachtScrollen = () => {
  useEffect(() => {
    let weg: (() => void) | undefined;
    let voorbij = false;
    void isVasteComputer().then((ja) => {
      if (ja && !voorbij) weg = start();
    });
    return () => {
      voorbij = true;
      weg?.();
    };
  }, []);
  return null;
};

export default ZachtScrollen;
