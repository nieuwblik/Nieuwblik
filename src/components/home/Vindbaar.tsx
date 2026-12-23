import type { CSSProperties } from "react";
import { Link } from "@/lib/router-compat";
import { useBinnenkomst } from "@/components/home/useBinnenkomst";
import { ZOEKMACHINES } from "@/data/zoekmachines";

/**
 * Vindbaarheid: links de tekst, rechts de vier plekken waar klanten het meest zoeken, twee bij twee met een haarlijn ertussen.
 * Bij binnenkomst verschijnen de logo's een voor een. De server levert de eindstand; zonder JavaScript of met minder
 * beweging blijft die staan.
 */

const Vindbaar = () => {
  const [logos, wacht] = useBinnenkomst<HTMLUListElement>();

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
        <ul ref={logos} className="hn-zoek" data-wacht={wacht ? "" : undefined}>
          {ZOEKMACHINES.map((z, i) => (
            <li key={z.naam} style={{ "--i": i } as CSSProperties}>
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
    </section>
  );
};

export default Vindbaar;
