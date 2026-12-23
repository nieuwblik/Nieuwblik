import type { CSSProperties } from "react";
import { Link } from "@/lib/router-compat";
import Golf, { boog } from "@/components/home/Golf";
import { useBinnenkomst } from "@/components/home/useBinnenkomst";
import { ZOEKMACHINES } from "@/data/zoekmachines";

/**
 * Vindbaarheid: links de tekst, rechts de groene golf langs de plekken waar klanten zoeken. Op een telefoon loopt de golf
 * onder de tekst. Bij binnenkomst trekt de golf van links naar rechts en verschijnen de namen er een voor een op.
 * De server levert de eindstand; zonder JavaScript of met minder beweging blijft die staan.
 */
type Punt = [number, number];
type Baan = [Punt, Punt, Punt, Punt];

const VLAK_BREED: Punt = [1812, 620];
const BAAN_BREED: Baan = [
  [700, 760],
  [1000, 420],
  [1290, 380],
  [1900, 90],
];
const GOLF_BREED = boog(
  VLAK_BREED,
  BAAN_BREED,
  [104, 150],
  [
    [0.12, 230, true],
    [0.4, 280],
    [0.62, 300, true],
    [0.95, 320],
  ],
);
const VLAK_SMAL: Punt = [390, 384];
const BAAN_SMAL: Baan = [
  [-40, 425],
  [110, 330],
  [230, 170],
  [440, 78],
];
const GOLF_SMAL = boog(
  VLAK_SMAL,
  BAAN_SMAL,
  [70, 84],
  [
    [0.12, 100, true],
    [0.5, 120],
    [0.9, 120, true],
  ],
);

/** Plek op de hartlijn van de golf, in procenten van het vlak. */
const plek = ([bx, by]: Punt, [a, b, c, d]: Baan, t: number) => {
  const as = (k: 0 | 1) =>
    (1 - t) ** 3 * a[k] +
    3 * (1 - t) ** 2 * t * b[k] +
    3 * (1 - t) * t * t * c[k] +
    t ** 3 * d[k];
  return [
    `${((as(0) / bx) * 100).toFixed(2)}%`,
    `${((as(1) / by) * 100).toFixed(2)}%`,
  ] as const;
};
const OP_BREED = [0.3, 0.5, 0.68, 0.84];
const OP_SMAL = [0.27, 0.43, 0.59, 0.75];

const Vindbaar = () => {
  const [beeld, wacht] = useBinnenkomst<HTMLDivElement>();

  return (
    <section className="hn-sectie hn-vindbaar">
      <div className="container hn-vindbaar__tekst">
        <h2 className="hn-kop">
          Je klant zoekt je nu op Google of ChatGPT.{" "}
          <span className="hn-heel">Vindt hij je ook?</span>
        </h2>
        <p className="hn-lead">
          Klanten zoeken niet meer alleen via Google. Ze vragen ChatGPT, Claude
          of Gemini om advies. Van{" "}
          <Link to="/seo-noord-holland">klassieke SEO</Link> tot GEO voor{" "}
          <span className="hn-heel">AI-zoekmachines</span>: we bouwen je website
          zo dat elk platform hem begrijpt, indexeert en aanbeveelt.
        </p>
        <div className="hn-acties">
          <Link to="/gratis-website-analyse" className="hn-cta">
            <span>Laat het gratis nakijken</span>
          </Link>
        </div>
      </div>
      <div
        ref={beeld}
        className="hn-vindbaar__beeld"
        data-wacht={wacht ? "" : undefined}
      >
        <Golf
          vorm={GOLF_BREED}
          wacht={wacht}
          className="hn-vindbaar__golf hn-vindbaar__golf--breed"
        />
        <Golf
          vorm={GOLF_SMAL}
          wacht={wacht}
          className="hn-vindbaar__golf hn-vindbaar__golf--smal"
        />
        <ul>
          {ZOEKMACHINES.map((z, i) => {
            const [x, y] = plek(VLAK_BREED, BAAN_BREED, OP_BREED[i] ?? 0);
            const [mx, my] = plek(VLAK_SMAL, BAAN_SMAL, OP_SMAL[i] ?? 0);
            return (
              <li
                key={z.naam}
                style={
                  {
                    "--x": x,
                    "--y": y,
                    "--mx": mx,
                    "--my": my,
                    "--i": i,
                  } as CSSProperties
                }
              >
                <span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d={z.pad} />
                  </svg>
                  {z.naam}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
};

export default Vindbaar;
