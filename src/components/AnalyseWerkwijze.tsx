import { LichteSectie } from "@/components/nieuw/Sectie";
import { AnimatedButton } from "@/components/ui/animated-button";
import { REVIEWS } from "@/config/business";
import samenLaptop from "@/assets/analyse/samen-laptop.webp";
import samenLaptopSet from "@/assets/analyse/samen-laptop.webp?w=480;800;1200&format=webp&as=srcset";
import "@/components/nieuw/analyse.css";

const cijfers = [
  { waarde: "€0", tekst: "kost de analyse, zonder verplichtingen" },
  { waarde: "1 werkdag", tekst: "en de PDF staat in je mail" },
  { waarde: "4 onderdelen", tekst: "vindbaarheid, mobiel, design en teksten" },
  { waarde: REVIEWS.scoreLabel, tekst: `op Google, op basis van ${REVIEWS.aantalLabel}reviews` },
];

/** Hoe de analyse verloopt: de foto links, de zin met de knop rechts en daaronder vier kerncijfers. */
const AnalyseWerkwijze = ({ onKnop }: { onKnop: () => void }) => (
  <LichteSectie className="ha-zinnen">
    <div className="ha-werkwijze">
      <img
        src={samenLaptop}
        srcSet={samenLaptopSet}
        sizes="(min-width: 900px) 44vw, 92vw"
        width="1400"
        height="2087"
        alt="Twee mensen bekijken samen een website op een laptop"
        loading="lazy"
        decoding="async"
      />
      <div>
        <h2 className="hn-kop">
          Je vult je website in en wij doen de rest. Binnen 1 werkdag heb je een PDF in je mail, en daarna beslis jij wat je
          ermee doet.
        </h2>
        <AnimatedButton onClick={onKnop}>Ontvang mijn gratis analyse</AnimatedButton>
      </div>
    </div>
    <ul className="ha-cijfers">
      {cijfers.map(({ waarde, tekst }) => (
        <li key={waarde}>
          <strong>{waarde}</strong>
          <span className="hp-zacht">{tekst}</span>
        </li>
      ))}
    </ul>
  </LichteSectie>
);

export default AnalyseWerkwijze;
