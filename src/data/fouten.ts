import { LEVERTIJD } from "@/config/business";

/** De bekende fouten en hoe wij ze voorkomen, op de stads- en branchepagina's. Per regel horen probleem en oplossing bij elkaar. */
export const FOUTEN = [
  { probleem: "Mijn website ziet er verouderd of amateuristisch uit.", oplossing: "Een eigen ontwerp op maat, geen standaardthema, dat écht bij jouw merk past." },
  { probleem: "Het kost maanden voordat mijn nieuwe site live staat.", oplossing: `Vaste planning: een standaard website staat binnen ${LEVERTIJD.standaard} live.` },
  { probleem: "Ik weet niet hoe ik meer leads en klanten via mijn website binnenkrijg.", oplossing: "Conversiegerichte websites die bezoekers omzetten in leads en klanten." },
  { probleem: "Mijn huisstijl en branding voelen niet consistent of professioneel aan.", oplossing: "Sterke, samenhangende branding & huisstijl die direct herkenbaar en krachtig overkomt." },
  { probleem: "Ik moet zelf eindeloos aanpassingen doen.", oplossing: "Alles uit handen: jij geeft input, wij regelen ontwerp, ontwikkeling en oplevering." },
  { probleem: "Mijn website scoort slecht in Google en is traag op mobiel.", oplossing: "SEO-geoptimaliseerd, met lichte WebP-afbeeldingen en pagina's die vanaf de server laden, voor een snelle site op elk apparaat." },
];

/** De compacte versie voor de homepage: uitstraling en tijd zijn elk samengevoegd tot één regel. */
export const FOUTEN_KORT = [
  { probleem: "Mijn website en huisstijl zien er verouderd of amateuristisch uit.", oplossing: "Een eigen ontwerp op maat en één sterke huisstijl die bij jouw merk past." },
  { probleem: "Het kost maanden en ik moet zelf eindeloos aanpassingen doen.", oplossing: `Alles uit handen: een standaard website staat binnen ${LEVERTIJD.standaard} live.` },
  { probleem: "Ik weet niet hoe ik meer leads en klanten via mijn website binnenkrijg.", oplossing: "Conversiegerichte websites die bezoekers omzetten in leads en klanten." },
  { probleem: "Mijn website scoort slecht in Google en is traag op mobiel.", oplossing: "SEO-geoptimaliseerd en snel op elk apparaat." },
];
