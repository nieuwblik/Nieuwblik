import type { CSSProperties } from "react";

import xdrIphone from "@/assets/analyse/xdr-iphone-puur.webp";
import xdrIphoneSet from "@/assets/analyse/xdr-iphone-puur.webp?w=640;960;1280&format=webp&as=srcset";
import "@/components/nieuw/analyse.css";

interface Onderdeel {
  titel: string;
  tekst: string;
  /** Kant van het beeld waar het punt staat. */
  kant: "links" | "rechts";
  /** Hoogte van het punt en de lijn, in procenten van het beeld. */
  hoogte: number;
  /** Waar het toestel begint, als deel van het beeld vanaf de eigen kant. */
  diep: number;
}

const onderdelen: Onderdeel[] = [
  { titel: "Vindbaarheid", tekst: "Hoe goed je gevonden wordt in Google en AI-zoekmachines zoals ChatGPT.", kant: "links", hoogte: 16, diep: 0.027 },
  { titel: "Teksten", tekst: "Of bezoekers snel snappen wat je doet en wat ze moeten doen.", kant: "links", hoogte: 52, diep: 0.027 },
  { titel: "Design", tekst: "Of je site er verzorgd uitziet en vertrouwen geeft.", kant: "rechts", hoogte: 16, diep: 0.027 },
  { titel: "Mobiele weergave", tekst: "Of je site goed werkt op telefoon, tablet en computer.", kant: "rechts", hoogte: 76, diep: 0.112 },
];

/**
 * De vier onderdelen als aantekeningen bij één echte website: dunne lijnen lopen van de punten naar de rand van het toestel,
 * zoals in een rapport. Op kleinere schermen staat het beeld boven en de onderdelen eronder.
 */
const AnalyseOnderdelen = () => (
  <div className="ha-onderdelen">
    <img
      src={xdrIphone}
      srcSet={xdrIphoneSet}
      sizes="(min-width: 1000px) 52vw, 92vw"
      width="1550"
      height="1290"
      alt="De website van Puur in Harmonie op een monitor en een iPhone"
      loading="lazy"
      decoding="async"
    />
    <ul>
      {onderdelen.map(({ titel, tekst, kant, hoogte, diep }) => (
        <li key={titel} data-kant={kant} style={{ "--hoogte": `${hoogte}%`, "--diep": diep } as CSSProperties}>
          <div>
            <h3>{titel}</h3>
            <p className="hp-zacht">{tekst}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>
);

export default AnalyseOnderdelen;
