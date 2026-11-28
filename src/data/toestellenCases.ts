// GEGENEREERD door scripts/mockups/scenes.mjs uit scripts/mockups/scenes.json. Niet met de hand aanpassen:
// draai nieuw-toestel.mjs opnieuw of pas scenes.json aan en draai `node scripts/mockups/scenes.mjs`.
import type { Toestel } from "@/data/toestellen";
import cAardingsbedrijfWestFrieslandLiggend from "@/assets/mockup/case-aardingsbedrijf-west-friesland-liggend.webp";
import cAardingsbedrijfWestFrieslandLiggendSet from "@/assets/mockup/case-aardingsbedrijf-west-friesland-liggend.webp?w=1280;1920;2880;3840&format=webp&as=srcset";
import cAardingsbedrijfWestFrieslandStaandSet from "@/assets/mockup/case-aardingsbedrijf-west-friesland-staand.webp?w=720;1080;1440;2160&format=webp&as=srcset";
import cAardingsbedrijfWestFrieslandMaskerLiggend from "@/assets/mockup/case-aardingsbedrijf-west-friesland-liggend-masker.png";
import cAardingsbedrijfWestFrieslandMaskerStaand from "@/assets/mockup/case-aardingsbedrijf-west-friesland-staand-masker.png";

/** Toestellen voor de cases met een eigen scène (zie scripts/mockups/README.md). */
export const caseToestellen = {
  /* Laptop op een stalen werkbank in een elektrotechnische werkplaats, bewolkt daglicht (Aardingsbedrijf West-Friesland). */
  "aardingsbedrijf-west-friesland": {
    naam: "laptop",
    src: cAardingsbedrijfWestFrieslandLiggend,
    srcSet: cAardingsbedrijfWestFrieslandLiggendSet,
    srcSetStaand: cAardingsbedrijfWestFrieslandStaandSet,
    liggend: { masker: cAardingsbedrijfWestFrieslandMaskerLiggend, ar: 1.77778, hoeken: [[0.30813,0.24398],[0.68991,0.24398],[0.69202,0.66537],[0.3063,0.66646]], verhouding: 1.61684, radius: 0 },
    staand: { masker: cAardingsbedrijfWestFrieslandMaskerStaand, ar: 0.5625, hoeken: [[0.16435,0.36589],[0.83466,0.36589],[0.83728,0.61641],[0.16435,0.61641]], verhouding: 1.50798, radius: 0.00125 },
    achtergrond: "rgb(130, 131, 137)",
    licht: "radial-gradient(ellipse 85% 80% at 50% 48%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.09) 100%)",
  },
} satisfies Record<string, Toestel>;
