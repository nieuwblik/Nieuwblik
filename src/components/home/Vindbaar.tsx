import type { CSSProperties } from "react";
import { Link } from "@/lib/router-compat";
import Golf, { boog } from "@/components/home/Golf";
import { useBinnenkomst } from "@/components/home/useBinnenkomst";
import { ZOEKMACHINES } from "@/data/zoekmachines";

/**
 * Vindbaarheid: links de tekst, rechts acht vakjes met de plekken waar klanten zoeken. De vakjes zijn vensters op één
 * groene golf die erachter doorloopt. Bij binnenkomst trekt de golf van links naar rechts en verschijnen de logo's.
 * De server levert de eindstand; zonder JavaScript of met minder beweging blijft die staan.
 */
const GOLF = boog(
  [800, 400],
  [
    [-60, 400],
    [230, 330],
    [470, 120],
    [880, 40],
  ],
  [120, 190],
  [
    [0.1, 180, true],
    [0.42, 190],
    [0.7, 200, true],
    [0.95, 180],
  ],
);

const Vindbaar = () => {
  const [vakjes, wacht] = useBinnenkomst<HTMLDivElement>();

  return (
    <section className="hn-sectie hn-vindbaar">
      <div className="container">
        <div className="hn-vindbaar__tekst">
          <h2 className="hn-kop">
            Je klant zoekt je nu op Google of ChatGPT.{" "}
            <span className="hn-heel">Vindt hij je ook?</span>
          </h2>
          <p className="hn-lead">
            Klanten zoeken niet meer alleen via Google. Ze vragen ChatGPT,
            Claude of Gemini om advies. Van{" "}
            <Link to="/seo-noord-holland">klassieke SEO</Link> tot GEO voor{" "}
            <span className="hn-heel">AI-zoekmachines</span>: we bouwen je
            website zo dat elk platform hem begrijpt, indexeert en aanbeveelt.
          </p>
          <div className="hn-acties">
            <Link to="/gratis-website-analyse" className="hn-cta">
              <span>Laat het gratis nakijken</span>
            </Link>
          </div>
        </div>
        <div
          ref={vakjes}
          className="hn-vakjes"
          data-wacht={wacht ? "" : undefined}
        >
          <Golf vorm={GOLF} wacht={wacht} className="hn-vakjes__golf" />
          <ul>
            {ZOEKMACHINES.map((z, i) => (
              <li
                key={z.naam}
                style={{ "--i": (i % 4) + Math.floor(i / 4) } as CSSProperties}
              >
                <span>
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    fillRule="evenodd"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path d={z.pad} />
                  </svg>
                  {z.naam}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Vindbaar;
