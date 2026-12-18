import { useId } from "react";
import korrel from "@/assets/home/korrel.png";

/**
 * De groene lijn uit de merkstijl: donkergroen met lichte vlekken en korrel.
 * Elke sectie tekent zijn eigen stuk, dat via de rand van het beeld in en uit loopt,
 * zodat het samen als één weg door de pagina leest. Puur decoratie.
 */
interface LintProps {
  d: string;
  /** Breedte en hoogte van het tekenvlak; de lijn mag erbuiten lopen. */
  vlak: [number, number];
  breed: number;
  /** Lichte vlekken op de lijn: x, y, straal en of hij helder is. */
  vlekken: [number, number, number, boolean?][];
  /** Haltes op de route: kleine witte punten op de lijn. */
  haltes?: [number, number][];
  className?: string;
}

const Lint = ({ d, vlak, breed, vlekken, haltes, className }: LintProps) => {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const lijn = { d, fill: "none", strokeWidth: breed, strokeLinejoin: "round" as const };
  return (
    <svg className={className} viewBox={`0 0 ${vlak[0]} ${vlak[1]}`} overflow="visible" aria-hidden="true" focusable="false">
      <defs>
        {vlekken.map(([x, y, r, helder], i) => (
          <radialGradient key={i} id={`${id}v${i}`} gradientUnits="userSpaceOnUse" cx={x} cy={y} r={r}>
            <stop offset="0" stopColor={helder ? "hsl(158 62% 44%)" : "hsl(160 84% 29%)"} stopOpacity="0.95" />
            <stop offset="0.72" stopColor={helder ? "hsl(158 62% 44%)" : "hsl(160 84% 29%)"} stopOpacity="0" />
          </radialGradient>
        ))}
        <pattern id={`${id}k`} patternUnits="userSpaceOnUse" width="200" height="200">
          <image href={korrel} width="200" height="200" />
        </pattern>
      </defs>
      <path {...lijn} stroke="hsl(160 84% 16%)" />
      {vlekken.map((_, i) => (
        <path key={i} {...lijn} stroke={`url(#${id}v${i})`} />
      ))}
      <path {...lijn} stroke={`url(#${id}k)`} />
      {haltes?.map(([x, y]) => <circle key={x} cx={x} cy={y} r="11" fill="#f5f6f6" />)}
    </svg>
  );
};

export default Lint;
