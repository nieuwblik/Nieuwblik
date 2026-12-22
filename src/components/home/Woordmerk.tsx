import { useEffect, useRef } from "react";
import korrel from "@/assets/home/korrel.png";
import { useBinnenkomst } from "@/components/home/useBinnenkomst";

/** Het woordmerk als vector, letter voor letter van links naar rechts (vlak 1097 x 309). */
const LETTERS = [
  "m82.17,32.3c-.02,30.09-.04,60.17-.06,90.25.06,13.73.6,27.47,1.12,41.2-10.4-43.66-20.71-87.33-30.93-131.03-17.42.26-34.84.52-52.27.8-.01,91.5-.02,183-.03,274.51,16.11-2.04,32.22-4,48.35-5.86,0-30.45.02-60.91.04-91.36-.06-14.16-.57-28.33-1.13-42.48,10.21,43.52,20.51,87.02,30.91,130.5,17.4-1.87,34.8-3.65,52.22-5.35.07-87.27.15-174.53.22-261.8-16.15.2-32.29.4-48.44.62Z",
  "m147.27,31.48c-.08,86.81-.16,173.62-.24,260.43,16.58-1.53,33.17-2.98,49.77-4.31.09-85.56.17-171.11.26-256.66-16.6.17-33.19.35-49.79.54Z",
  "m262.75,210.33c0-7.76,0-11.63.02-19.39,15.45-.67,30.91-1.31,46.36-1.9.02-23.07.04-46.14.07-69.21-15.46.39-30.91.8-46.36,1.23.01-7.61.01-11.41.02-19.02,16.28-.4,32.56-.77,48.84-1.1.02-23.66.05-47.32.07-70.98-32.69.23-65.37.5-98.05.81-.09,85.17-.18,170.34-.26,255.51,33.31-2.52,66.64-4.7,99.99-6.54.02-23.89.05-47.79.07-71.68-16.93.68-33.85,1.44-50.77,2.27Z",
  "m414.33,29.41c-4.94.02-7.41.03-12.35.05-.03,48.21-.06,96.43-.1,144.64,0,8.58-1.16,15.74-3.65,20.45-2.11,3.98-5.18,6.21-9.4,6.32-4.03.11-7.43-2.05-9.76-6.9-2.02-4.21-3.45-10.65-3.44-19.26.04-48.37.07-96.75.11-145.13-16.54.08-33.07.18-49.6.28-.05,47.32-.09,94.64-.13,141.96.36,27.91,1.92,57.52,15.25,82.38,9.22,17.2,28.16,27.2,47.51,26.43,20.37-.8,38.07-12.01,47.76-29.96,3.34-6.19,6.25-13.05,8.55-21.1-10.28-66.72-20.53-133.44-30.75-200.16Z",
  "m679.04,2.5c-.97,6.12-1.45,9.19-2.42,15.31-.68,4.38-1.03,6.56-1.71,10.94-.04.26-.06.39-.1.65-9.02,57.34-18.07,114.68-27.14,172.01-1.52,9.57-3.03,19.14-4.54,28.7-2.87,18.11-5.74,36.21-8.61,54.32-.57,3.56-.85,5.34-1.42,8.9-.15.98-.9,1.68-1.78,1.66-20.7-.4-41.39-.68-62.1-.83-.9,0-1.66-.77-1.79-1.79-.44-3.53-.66-5.3-1.09-8.83-5.31-43.01-10.62-86.01-15.92-129.02-.2-1.61-2.23-1.61-2.44-.01-5.36,43-10.72,86-16.08,129.01-.44,3.53-.66,5.29-1.1,8.83-.13,1.02-.89,1.78-1.8,1.78-20.62.12-41.23.36-61.85.74-.88.02-1.64-.69-1.78-1.68-.55-3.56-.83-5.33-1.38-8.89-3.98-25.82-7.97-51.63-11.95-77.45-.57-3.71-.86-5.57-1.43-9.28-8.64-56.06-17.26-112.13-25.86-168.2l-.1-.65c-.67-4.37-1.01-6.56-1.67-10.93-.94-6.12-1.41-9.18-2.35-15.31-.2-1.28.66-2.44,1.78-2.44,20.36-.01,40.73-.02,61.09-.03.91,0,1.68.78,1.79,1.82.66,6.34.99,9.51,1.65,15.85,4.33,41.46,8.66,82.92,13,124.38.17,1.65,2.25,1.64,2.44,0,4.57-41.47,9.13-82.94,13.7-124.41.69-6.34,1.04-9.51,1.74-15.84.11-1.04.88-1.81,1.79-1.81h60.21c.91,0,1.68.78,1.79,1.82.7,6.33,1.05,9.5,1.74,15.84,4.49,40.83,8.97,81.67,13.45,122.51.18,1.65,2.26,1.66,2.44.01,4.47-40.83,8.93-81.66,13.39-122.49.69-6.35,1.04-9.52,1.73-15.86.12-1.04.88-1.82,1.79-1.82,20.37.01,40.73.02,61.1.03,1.13,0,1.98,1.18,1.79,2.46Z",
  "m757.37,148.1c16.62-12.54,19.89-34.23,19.88-52.66,0-19.29-3.98-41.24-19.97-55.18-9.03-7.87-21.13-10.74-32.95-10.65h0c-12.68-.06-25.36-.11-38.04-.17-12.81,81.53-25.67,163.05-38.59,244.57v.67c29.39.73,58.76,1.72,88.13,2.96,14.2.45,29.08-5.41,36.9-17.78,9.95-15.73,11.98-34.59,12.29-52.63.37-21.42-6.91-48.16-27.65-59.13Zm-46.41-53.74c4.99.06,7.48.1,12.46.17,3.26.05,5.19,1.52,6.71,4.05,1.73,2.88,2.3,6.5,2.31,9.84,0,3.84-.76,9.94-2.87,12.76-1.72,2.49-4.4,2.8-6.89,2.75-4.68-.09-7.02-.13-11.69-.21-.01-9.79-.02-19.58-.03-29.36Zm22.89,116.01c-1.71,2.82-3.82,3.82-6.89,3.72-6.36-.21-9.54-.31-15.91-.49,0-10.51,0-21.01-.02-31.52,5.98.16,8.97.23,14.95.4,2.88.08,5.56,1.23,7.66,4.17,1.92,2.93,2.88,7.28,2.89,11.59,0,3.23-.38,8.61-2.68,12.13Z",
  "m889.59,209.14c-14.87-.85-29.74-1.66-44.62-2.43l-.18-176.25c-16.6-.15-33.19-.28-49.79-.4.08,83.53.16,167.06.24,250.6,31.5,1.85,62.97,4.01,94.43,6.47-.03-26-.05-51.99-.08-77.99Z",
  "m949.35,31.53c-16.6-.19-33.19-.38-49.79-.55.09,85.66.17,171.31.26,256.97,16.59,1.36,33.18,2.81,49.76,4.36-.08-86.92-.15-173.85-.23-260.78Z",
  "m1053.9,142.7c13.74-36.32,27.33-72.7,40.77-109.14-19.28-.31-38.55-.6-57.82-.88-7.03,25.93-14.1,51.85-21.21,77.76-.01-26.02-.03-52.04-.04-78.06-16.53-.23-33.06-.44-49.6-.65.08,87.39.15,174.78.23,262.17,16.52,1.62,33.03,3.31,49.53,5.11,0-25.37-.03-50.75-.04-76.13,1.87-4.61,2.81-6.91,4.68-11.54,6.08,30.06,12.11,60.13,18.11,90.21,19.64,2.23,39.26,4.62,58.86,7.13-14.25-55.39-28.74-110.72-43.47-165.98Z",
];

/** Waar het licht in rust staat: onder de plek waar de golf van de sectie erboven uit de footer komt. */
const RUST = { x: 417, y: -20 };
const STRAAL = 430;
/** Hoe snel het licht zijn doel inhaalt, in milliseconden. Het vertraagt vanzelf en schiet nooit door. */
const TRAAG = 260;

/** Vloeiend van sterk naar zwak, zonder zichtbare rand om de lichtplek. */
const stappen = (kleur: string, sterk: number, zwak: number) =>
  Array.from({ length: 9 }, (_, i) => {
    const t = i / 8;
    return <stop key={i} offset={t} stopColor={kleur} stopOpacity={+(zwak + (sterk - zwak) * (1 - t * t * (3 - 2 * t))).toFixed(3)} />;
  });

/**
 * Het grote logo in de footer. Eén lichtplek valt over de letters: groen in het vlak, bijna wit op de rand, met de korrel van
 * de golf. Bij binnenkomst schuift het licht van links naar zijn plek; met een muis volgt het de aanwijzer.
 */
const Woordmerk = () => {
  const [merk, wacht] = useBinnenkomst<HTMLDivElement>("0px 0px -15% 0px");
  const svg = useRef<SVGSVGElement>(null);
  const licht = useRef({ ...RUST, doelX: RUST.x, doelY: RUST.y, frame: 0, vorig: 0 });

  /** Zet het licht op een nieuw doel en laat het lopen tot het er is. */
  const naar = useRef((x: number, y: number) => {
    const l = licht.current;
    l.doelX = x;
    l.doelY = y;
    if (l.frame) return;
    const verlopen = svg.current?.querySelectorAll("radialGradient") ?? [];
    l.vorig = performance.now();
    const stap = (nu: number) => {
      const deel = 1 - Math.exp(-Math.min(50, nu - l.vorig) / TRAAG);
      l.vorig = nu;
      l.x += (l.doelX - l.x) * deel;
      l.y += (l.doelY - l.y) * deel;
      const klaar = Math.abs(l.doelX - l.x) + Math.abs(l.doelY - l.y) < 0.5;
      verlopen.forEach((v) => {
        v.setAttribute("cx", l.x.toFixed(1));
        v.setAttribute("cy", l.y.toFixed(1));
      });
      l.frame = klaar ? 0 : requestAnimationFrame(stap);
    };
    l.frame = requestAnimationFrame(stap);
  });

  useEffect(() => {
    const l = licht.current;
    if (wacht) l.x = -STRAAL;
    else if (l.x !== RUST.x) naar.current(RUST.x, RUST.y);
  }, [wacht]);

  useEffect(() => {
    const vlak = merk.current;
    const l = licht.current;
    const stop = () => cancelAnimationFrame(l.frame);
    if (!vlak || !window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return stop;
    const volg = (e: PointerEvent) => {
      const r = svg.current?.getBoundingClientRect();
      if (r) naar.current(((e.clientX - r.left) / r.width) * 1097, ((e.clientY - r.top) / r.width) * 1097);
    };
    const terug = () => naar.current(RUST.x, RUST.y);
    vlak.addEventListener("pointermove", volg, { passive: true });
    vlak.addEventListener("pointerleave", terug);
    return () => {
      stop();
      vlak.removeEventListener("pointermove", volg);
      vlak.removeEventListener("pointerleave", terug);
    };
  }, [merk]);

  return (
    <div ref={merk} className="hn-voet__merk" data-wacht={wacht ? "" : undefined} aria-hidden="true">
      <svg ref={svg} viewBox="0 0 1097.37 308.68" focusable="false">
        <defs>
          {LETTERS.map((d, i) => (
            <path key={i} id={`merk-${i}`} d={d} />
          ))}
          <radialGradient id="merk-licht" gradientUnits="userSpaceOnUse" cx={RUST.x} cy={RUST.y} r={STRAAL}>
            {stappen("hsl(158 62% 46%)", 0.52, 0)}
          </radialGradient>
          <radialGradient id="merk-rand" gradientUnits="userSpaceOnUse" cx={RUST.x} cy={RUST.y} r={STRAAL * 1.15}>
            {stappen("hsl(155 60% 86%)", 0.7, 0.07)}
          </radialGradient>
          <pattern id="merk-korrel" width="110" height="110" patternUnits="userSpaceOnUse">
            <image href={korrel} width="110" height="110" />
          </pattern>
        </defs>
        {LETTERS.map((_, i) => (
          <g key={i} style={{ transitionDelay: `${i * 45}ms` }}>
            <use href={`#merk-${i}`} fill="hsl(158 30% 70% / .075)" />
            <use href={`#merk-${i}`} fill="url(#merk-licht)" />
            <use href={`#merk-${i}`} fill="url(#merk-korrel)" opacity=".65" />
            <use href={`#merk-${i}`} fill="none" stroke="url(#merk-rand)" />
          </g>
        ))}
      </svg>
    </div>
  );
};

export default Woordmerk;
