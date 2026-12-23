import Fouten from "@/components/home/Fouten";
import { DonkereSectie, Rijen, SectieKop } from "@/components/nieuw/Sectie";
import { LEVERTIJD } from "@/config/business";

const TIJDLIJN = [
  { titel: "Kennismaking en briefing", tekst: "We bespreken je doelen, doelgroep en wensen en leggen de planning vast." },
  { titel: "Ontwerp en feedback", tekst: "Je ziet het ontwerp en geeft feedback tot het klopt." },
  { titel: "Bouw, teksten en SEO", tekst: "We bouwen de site, zetten de teksten erin en richten de vindbaarheid in." },
  { titel: "Livegang en nazorg", tekst: "De site gaat live en we blijven aanspreekpunt voor hosting en aanpassingen." },
];

/** Op de stads- en branchepagina's: de bekende fouten van de homepage, en daaronder hoe een project verloopt. */
export const ProblemSolutionSection = () => (
  <>
    <Fouten />
    <DonkereSectie className="hl-verloop">
      <div className="hl-duo">
        <SectieKop
          titel={`Zo verloopt je project, live binnen ${LEVERTIJD.standaard}`}
          intro={`Een Starter-website staat binnen ${LEVERTIJD.starter} live, grotere projecten duren ${LEVERTIJD.complex}.`}
        />
        <Rijen items={TIJDLIJN} genummerd />
      </div>
    </DonkereSectie>
  </>
);

export default ProblemSolutionSection;
