import type { MockupScherm } from "@/components/CaseMockup";
import type { VoorNaBeelden } from "@/components/CaseVoorNa";
import type { ToestelNaam } from "@/data/toestellen";
import taxiDrechterland from "@/assets/cases/taxi-drechterland-scherm.webp";
import taxiDrechterlandSet from "@/assets/cases/taxi-drechterland-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import taxiDrechterlandTelefoon from "@/assets/cases/taxi-drechterland-telefoon.webp";
import taxiDrechterlandTelefoonSet from "@/assets/cases/taxi-drechterland-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import feigroDakwerken from "@/assets/cases/feigro-dakwerken-scherm.webp";
import feigroDakwerkenSet from "@/assets/cases/feigro-dakwerken-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import feigroDakwerkenTelefoon from "@/assets/cases/feigro-dakwerken-telefoon.webp";
import feigroDakwerkenTelefoonSet from "@/assets/cases/feigro-dakwerken-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import feigroDakwerkenTelefoonDesktopSet from "@/assets/cases/feigro-dakwerken-telefoon-desktop.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import eenBundelGeluk from "@/assets/cases/een-bundel-geluk-scherm.webp";
import eenBundelGelukSet from "@/assets/cases/een-bundel-geluk-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import eenBundelGelukTelefoon from "@/assets/cases/een-bundel-geluk-telefoon.webp";
import eenBundelGelukTelefoonSet from "@/assets/cases/een-bundel-geluk-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import vvMadjoe from "@/assets/cases/vv-madjoe-scherm.webp";
import vvMadjoeSet from "@/assets/cases/vv-madjoe-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import vvMadjoeTelefoon from "@/assets/cases/vv-madjoe-telefoon.webp";
import vvMadjoeTelefoonSet from "@/assets/cases/vv-madjoe-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import esveldInstallatie from "@/assets/cases/esveld-installatie-scherm.webp";
import esveldInstallatieSet from "@/assets/cases/esveld-installatie-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import esveldInstallatieTelefoon from "@/assets/cases/esveld-installatie-telefoon.webp";
import esveldInstallatieTelefoonSet from "@/assets/cases/esveld-installatie-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import esveldInstallatieLaptop from "@/assets/cases/esveld-installatie-laptop.webp";
import esveldInstallatieLaptopSet from "@/assets/cases/esveld-installatie-laptop.webp?w=800;1200;1600;2560&format=webp&as=srcset";
import esveldInstallatieVoor from "@/assets/cases/esveld-installatie-voor.webp";
import esveldInstallatieVoorSet from "@/assets/cases/esveld-installatie-voor.webp?w=720;1200;1800&format=webp&as=srcset";
import esveldInstallatieNa from "@/assets/cases/esveld-installatie-na.webp";
import esveldInstallatieNaSet from "@/assets/cases/esveld-installatie-na.webp?w=720;1200;1800&format=webp&as=srcset";
import aardingsbedrijfWestFriesland from "@/assets/cases/aardingsbedrijf-west-friesland-scherm.webp";
import aardingsbedrijfWestFrieslandSet from "@/assets/cases/aardingsbedrijf-west-friesland-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import aardingsbedrijfWestFrieslandTelefoon from "@/assets/cases/aardingsbedrijf-west-friesland-telefoon.webp";
import aardingsbedrijfWestFrieslandTelefoonSet from "@/assets/cases/aardingsbedrijf-west-friesland-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import mhbTechniek from "@/assets/cases/mhb-techniek-scherm.webp";
import mhbTechniekSet from "@/assets/cases/mhb-techniek-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import mhbTechniekTelefoon from "@/assets/cases/mhb-techniek-telefoon.webp";
import mhbTechniekTelefoonSet from "@/assets/cases/mhb-techniek-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import feitsmaDakwerken from "@/assets/cases/feitsma-dakwerken-scherm.webp";
import feitsmaDakwerkenSet from "@/assets/cases/feitsma-dakwerken-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import feitsmaDakwerkenTelefoon from "@/assets/cases/feitsma-dakwerken-telefoon.webp";
import feitsmaDakwerkenTelefoonSet from "@/assets/cases/feitsma-dakwerken-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import greenProfit from "@/assets/cases/green-profit-scherm.webp";
import greenProfitSet from "@/assets/cases/green-profit-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import greenProfitTelefoon from "@/assets/cases/green-profit-telefoon.webp";
import greenProfitTelefoonSet from "@/assets/cases/green-profit-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import rrsRoyal from "@/assets/cases/rrs-royal-scherm.webp";
import rrsRoyalSet from "@/assets/cases/rrs-royal-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import rrsRoyalTelefoon from "@/assets/cases/rrs-royal-telefoon.webp";
import rrsRoyalTelefoonSet from "@/assets/cases/rrs-royal-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import quantumRehabEurope from "@/assets/cases/quantum-rehab-europe-scherm.webp";
import quantumRehabEuropeSet from "@/assets/cases/quantum-rehab-europe-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import quantumRehabEuropeTelefoon from "@/assets/cases/quantum-rehab-europe-telefoon.webp";
import quantumRehabEuropeTelefoonSet from "@/assets/cases/quantum-rehab-europe-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import puurInHarmonie from "@/assets/cases/puur-in-harmonie-scherm.webp";
import puurInHarmonieSet from "@/assets/cases/puur-in-harmonie-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import puurInHarmonieTelefoon from "@/assets/cases/puur-in-harmonie-telefoon.webp";
import puurInHarmonieTelefoonSet from "@/assets/cases/puur-in-harmonie-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import jordDeBoerOsteopathie from "@/assets/cases/jord-de-boer-osteopathie-scherm.webp";
import jordDeBoerOsteopathieSet from "@/assets/cases/jord-de-boer-osteopathie-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import jordDeBoerOsteopathieTelefoon from "@/assets/cases/jord-de-boer-osteopathie-telefoon.webp";
import jordDeBoerOsteopathieTelefoonSet from "@/assets/cases/jord-de-boer-osteopathie-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import daniqueKwakman from "@/assets/cases/danique-kwakman-scherm.webp";
import daniqueKwakmanSet from "@/assets/cases/danique-kwakman-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import daniqueKwakmanTelefoon from "@/assets/cases/danique-kwakman-telefoon.webp";
import daniqueKwakmanTelefoonSet from "@/assets/cases/danique-kwakman-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import ericaVanDijk from "@/assets/cases/erica-van-dijk-scherm.webp";
import ericaVanDijkSet from "@/assets/cases/erica-van-dijk-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import ericaVanDijkTelefoon from "@/assets/cases/erica-van-dijk-telefoon.webp";
import ericaVanDijkTelefoonSet from "@/assets/cases/erica-van-dijk-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import bushidoShop from "@/assets/cases/bushido-shop-scherm.webp";
import bushidoShopSet from "@/assets/cases/bushido-shop-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import bushidoShopTelefoon from "@/assets/cases/bushido-shop-telefoon.webp";
import bushidoShopTelefoonSet from "@/assets/cases/bushido-shop-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import carbon6 from "@/assets/cases/carbon6-scherm.webp";
import carbon6Set from "@/assets/cases/carbon6-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import carbon6Telefoon from "@/assets/cases/carbon6-telefoon.webp";
import carbon6TelefoonSet from "@/assets/cases/carbon6-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import casperNieskensPt from "@/assets/cases/casper-nieskens-pt-scherm.webp";
import casperNieskensPtSet from "@/assets/cases/casper-nieskens-pt-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import casperNieskensPtTelefoon from "@/assets/cases/casper-nieskens-pt-telefoon.webp";
import casperNieskensPtTelefoonSet from "@/assets/cases/casper-nieskens-pt-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import edventureBoats from "@/assets/cases/edventure-boats-scherm.webp";
import edventureBoatsSet from "@/assets/cases/edventure-boats-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import edventureBoatsTelefoon from "@/assets/cases/edventure-boats-telefoon.webp";
import edventureBoatsTelefoonSet from "@/assets/cases/edventure-boats-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import interieurStudioLaan from "@/assets/cases/interieur-studio-laan-scherm.webp";
import interieurStudioLaanSet from "@/assets/cases/interieur-studio-laan-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import interieurStudioLaanTelefoon from "@/assets/cases/interieur-studio-laan-telefoon.webp";
import interieurStudioLaanTelefoonSet from "@/assets/cases/interieur-studio-laan-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import karateSchoolCorSlok from "@/assets/cases/karate-school-cor-slok-scherm.webp";
import karateSchoolCorSlokSet from "@/assets/cases/karate-school-cor-slok-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import karateSchoolCorSlokTelefoon from "@/assets/cases/karate-school-cor-slok-telefoon.webp";
import karateSchoolCorSlokTelefoonSet from "@/assets/cases/karate-school-cor-slok-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import kyodaiOriginals from "@/assets/cases/kyodai-originals-scherm.webp";
import kyodaiOriginalsSet from "@/assets/cases/kyodai-originals-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import kyodaiOriginalsTelefoon from "@/assets/cases/kyodai-originals-telefoon.webp";
import kyodaiOriginalsTelefoonSet from "@/assets/cases/kyodai-originals-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import prideMobilityEurope from "@/assets/cases/pride-mobility-europe-scherm.webp";
import prideMobilityEuropeSet from "@/assets/cases/pride-mobility-europe-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import prideMobilityEuropeTelefoon from "@/assets/cases/pride-mobility-europe-telefoon.webp";
import prideMobilityEuropeTelefoonSet from "@/assets/cases/pride-mobility-europe-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
import rodeeFashion from "@/assets/cases/rodee-fashion-scherm.webp";
import rodeeFashionSet from "@/assets/cases/rodee-fashion-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
import rodeeFashionTelefoon from "@/assets/cases/rodee-fashion-telefoon.webp";
import rodeeFashionTelefoonSet from "@/assets/cases/rodee-fashion-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";

/**
 * Full-page screenshots per case voor de mockup in de hero (sleutel = slug
 * uit src/data/projects.ts), gemaakt met scripts/mockups/nieuwe-case.mjs: venster
 * in de verhouding van het scherm in het toestel (monitor 1440×790, tablet
 * 1440×960), scherp gemaakt en op 1800 breed gezet; cookiemelding geweigerd en
 * zwevende knoppen verborgen. Een case zonder screenshot houdt de gewone hero.
 */
export const caseMockups: Record<string, MockupScherm> = {
  "taxi-drechterland": {
    src: taxiDrechterland,
    srcSet: taxiDrechterlandSet,
    breedte: 1800,
    hoogte: 15704,
  },
  "feigro-dakwerken": {
    src: feigroDakwerken,
    srcSet: feigroDakwerkenSet,
    breedte: 1800,
    hoogte: 11369,
    toestel: "tablet",
  },
  "een-bundel-geluk": {
    src: eenBundelGeluk,
    srcSet: eenBundelGelukSet,
    breedte: 1800,
    hoogte: 11358,
    toestel: "bureau",
  },
  "vv-madjoe": {
    src: vvMadjoe,
    srcSet: vvMadjoeSet,
    breedte: 1800,
    hoogte: 10990,
    toestel: "werkplek",
  },
  "esveld-installatie": {
    src: esveldInstallatie,
    srcSet: esveldInstallatieSet,
    breedte: 1800,
    hoogte: 9234,
    toestel: "studiomonitor",
  },
  "green-profit": { src: greenProfit, srcSet: greenProfitSet, breedte: 1800, hoogte: 10356, toestel: "green-profit" },
  "quantum-rehab-europe": { src: quantumRehabEurope, srcSet: quantumRehabEuropeSet, breedte: 1800, hoogte: 13371, toestel: "quantum-rehab-europe" },
  "jord-de-boer-osteopathie": { src: jordDeBoerOsteopathie, srcSet: jordDeBoerOsteopathieSet, breedte: 1800, hoogte: 10469, toestel: "jord-de-boer-osteopathie" },
  "edventure-boats": { src: edventureBoats, srcSet: edventureBoatsSet, breedte: 1800, hoogte: 6405, toestel: "edventure-boats" },
  "kyodai-originals": { src: kyodaiOriginals, srcSet: kyodaiOriginalsSet, breedte: 1800, hoogte: 13783, toestel: "kyodai-originals" },
  "mhb-techniek": { src: mhbTechniek, srcSet: mhbTechniekSet, breedte: 1800, hoogte: 8135, toestel: "mhb-techniek" },
  "feitsma-dakwerken": { src: feitsmaDakwerken, srcSet: feitsmaDakwerkenSet, breedte: 1800, hoogte: 9318, toestel: "feitsma-dakwerken" },
  "casper-nieskens-pt": { src: casperNieskensPt, srcSet: casperNieskensPtSet, breedte: 1800, hoogte: 8785, toestel: "casper-nieskens-pt" },
  "karate-school-cor-slok": { src: karateSchoolCorSlok, srcSet: karateSchoolCorSlokSet, breedte: 1800, hoogte: 11694, toestel: "karate-school-cor-slok" },
  "aardingsbedrijf-west-friesland": { src: aardingsbedrijfWestFriesland, srcSet: aardingsbedrijfWestFrieslandSet, breedte: 1800, hoogte: 7350, toestel: "aardingsbedrijf-west-friesland" },
  "puur-in-harmonie": { src: puurInHarmonie, srcSet: puurInHarmonieSet, breedte: 1800, hoogte: 5000, toestel: "puur-in-harmonie" },
  "bushido-shop": { src: bushidoShop, srcSet: bushidoShopSet, breedte: 1800, hoogte: 15236, toestel: "bushido-shop" },
  "carbon6": { src: carbon6, srcSet: carbon6Set, breedte: 1800, hoogte: 6466, toestel: "carbon6" },
  "danique-kwakman": { src: daniqueKwakman, srcSet: daniqueKwakmanSet, breedte: 1800, hoogte: 15643, toestel: "danique-kwakman" },
  "interieur-studio-laan": { src: interieurStudioLaan, srcSet: interieurStudioLaanSet, breedte: 1800, hoogte: 13807, toestel: "interieur-studio-laan" },
  "erica-van-dijk": { src: ericaVanDijk, srcSet: ericaVanDijkSet, breedte: 1800, hoogte: 11163, toestel: "erica-van-dijk" },
  "rrs-royal": { src: rrsRoyal, srcSet: rrsRoyalSet, breedte: 1800, hoogte: 7425, toestel: "rrs-royal" },
  "pride-mobility-europe": { src: prideMobilityEurope, srcSet: prideMobilityEuropeSet, breedte: 1800, hoogte: 14159, toestel: "pride-mobility-europe" },
  "rodee-fashion": { src: rodeeFashion, srcSet: rodeeFashionSet, breedte: 1800, hoogte: 7048, toestel: "rodee-fashion" },
};

export interface TelefoonFoto {
  src: string;
  srcSet: string;
  /**
   * Optioneel voor desktop: dezelfde foto gespiegeld (scherm naar de tekst rechts),
   * met de site opnieuw in het scherm gezet zodat die gewoon leesbaar blijft.
   */
  srcSetDesktop?: string;
  breedte: number;
  hoogte: number;
  /** Verticaal midden van de telefoon in de foto (0-1); daar centreert het kader op. */
  midden: number;
  /** Hoogte van de telefoon (met rand) als deel van de fotohoogte; begrenst de zoom-animatie. */
  telefoonHoogte: number;
  /** Breedte van de foto als deel van de kolom op desktop (standaard 1, de hele kolom). */
  schaal?: number;
  /** Kleur van de egale achtergrond in de foto; vult de kolom als de foto smaller is. */
  achtergrond?: string;
  /** Scroll-animatie (eindstand) als die afwijkt van de standaard in CaseTelefoon. */
  effect?: { zoom: number; naarRechts: number; zoomMobiel: number; naarRechtsMobiel: number };
}

/**
 * Foto van een iPhone in de hand met de mobiele site van de case op het scherm
 * (Higgsfield-foto met groen scherm; de screenshot is er met perspectief in gezet,
 * 402×820 @3x met een statusbalk erboven). Staand 9:16, zodat de foto op halve
 * breedte 110vh kan vullen zonder in te zoomen. Vervangt de oude case-afbeelding.
 */
export const caseTelefoons: Record<string, TelefoonFoto> = {
  "taxi-drechterland": {
    src: taxiDrechterlandTelefoon,
    srcSet: taxiDrechterlandTelefoonSet,
    breedte: 2160,
    hoogte: 3840,
    midden: 0.44,
    telefoonHoogte: 0.44,
  },
  "feigro-dakwerken": {
    src: feigroDakwerkenTelefoon,
    srcSet: feigroDakwerkenTelefoonSet,
    // Op desktop gespiegeld, zodat het scherm naar de tekst ernaast kijkt.
    srcSetDesktop: feigroDakwerkenTelefoonDesktopSet,
    breedte: 2160,
    hoogte: 3840,
    midden: 0.47,
    telefoonHoogte: 0.52,
    // De telefoon staat in deze studiofoto groot in beeld: kleiner tonen en rustiger animeren.
    schaal: 0.8,
    achtergrond: "rgb(242, 241, 241)",
    effect: { zoom: 1.08, naarRechts: 3, zoomMobiel: 1.04, naarRechtsMobiel: 1.5 },
  },
  "een-bundel-geluk": {
    src: eenBundelGelukTelefoon,
    srcSet: eenBundelGelukTelefoonSet,
    breedte: 2160,
    hoogte: 3840,
    midden: 0.5,
    telefoonHoogte: 0.615,
    // Ook hier staat de telefoon groot in beeld (diagonaal): rustigere zoom.
    effect: { zoom: 1.1, naarRechts: 4, zoomMobiel: 1.05, naarRechtsMobiel: 2 },
  },
  "vv-madjoe": {
    src: vvMadjoeTelefoon,
    srcSet: vvMadjoeTelefoonSet,
    breedte: 2160,
    hoogte: 3840,
    midden: 0.455,
    telefoonHoogte: 0.387,
  },
  "esveld-installatie": {
    src: esveldInstallatieTelefoon,
    srcSet: esveldInstallatieTelefoonSet,
    breedte: 2160,
    hoogte: 3840,
    midden: 0.476,
    telefoonHoogte: 0.48,
  },
  "aardingsbedrijf-west-friesland": { src: aardingsbedrijfWestFrieslandTelefoon, srcSet: aardingsbedrijfWestFrieslandTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.439, telefoonHoogte: 0.463 },
  "feitsma-dakwerken": { src: feitsmaDakwerkenTelefoon, srcSet: feitsmaDakwerkenTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.45, telefoonHoogte: 0.501 },
  "puur-in-harmonie": { src: puurInHarmonieTelefoon, srcSet: puurInHarmonieTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.43, telefoonHoogte: 0.471 },
  "bushido-shop": { src: bushidoShopTelefoon, srcSet: bushidoShopTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.457, telefoonHoogte: 0.436 },
  "karate-school-cor-slok": { src: karateSchoolCorSlokTelefoon, srcSet: karateSchoolCorSlokTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.401, telefoonHoogte: 0.486 },
  "mhb-techniek": { src: mhbTechniekTelefoon, srcSet: mhbTechniekTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.444, telefoonHoogte: 0.495 },
  "quantum-rehab-europe": { src: quantumRehabEuropeTelefoon, srcSet: quantumRehabEuropeTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.443, telefoonHoogte: 0.438 },
  "jord-de-boer-osteopathie": { src: jordDeBoerOsteopathieTelefoon, srcSet: jordDeBoerOsteopathieTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.444, telefoonHoogte: 0.451 },
  "edventure-boats": { src: edventureBoatsTelefoon, srcSet: edventureBoatsTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.452, telefoonHoogte: 0.462 },
  "green-profit": { src: greenProfitTelefoon, srcSet: greenProfitTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.45, telefoonHoogte: 0.467 },
  "kyodai-originals": { src: kyodaiOriginalsTelefoon, srcSet: kyodaiOriginalsTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.429, telefoonHoogte: 0.47 },
  "carbon6": { src: carbon6Telefoon, srcSet: carbon6TelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.464, telefoonHoogte: 0.423 },
  "danique-kwakman": { src: daniqueKwakmanTelefoon, srcSet: daniqueKwakmanTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.442, telefoonHoogte: 0.447 },
  "casper-nieskens-pt": { src: casperNieskensPtTelefoon, srcSet: casperNieskensPtTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.419, telefoonHoogte: 0.442 },
  "erica-van-dijk": { src: ericaVanDijkTelefoon, srcSet: ericaVanDijkTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.428, telefoonHoogte: 0.569 },
  "interieur-studio-laan": { src: interieurStudioLaanTelefoon, srcSet: interieurStudioLaanTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.474, telefoonHoogte: 0.438 },
  "rrs-royal": { src: rrsRoyalTelefoon, srcSet: rrsRoyalTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.449, telefoonHoogte: 0.411 },
  "pride-mobility-europe": { src: prideMobilityEuropeTelefoon, srcSet: prideMobilityEuropeTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.461, telefoonHoogte: 0.544 },
  "rodee-fashion": { src: rodeeFashionTelefoon, srcSet: rodeeFashionTelefoonSet, breedte: 2160, hoogte: 3840, midden: 0.449, telefoonHoogte: 0.453 },
};

/**
 * Voor en na (CaseVoorNa): de oude site (via de Wayback Machine) en de huidige,
 * allebei bovenaan de homepage in de schermverhouding van het toestel (venster 1440×769
 * voor de blauwe kamer), dpr 1,25 en 1800 breed.
 */
export const caseVoorNa: Record<string, VoorNaBeelden & { toestel: ToestelNaam }> = {
  "esveld-installatie": {
    toestel: "blauwekamer",
    voor: esveldInstallatieVoor,
    voorSet: esveldInstallatieVoorSet,
    na: esveldInstallatieNa,
    naSet: esveldInstallatieNaSet,
    voorLabel: "2023",
    naLabel: "Nu",
  },
};

/**
 * Laptopfoto's met de site in het scherm (4:5), voor de tekstblokken op de dienstpagina's.
 * Gemaakt zoals de telefoons (inTelefoon in scripts/mockups/telefoon.mjs), met eigen
 * onderhoeken omdat de laptopbasis de onderrand van het scherm afdekt.
 */
export const caseLaptops: Record<string, TelefoonFoto> = {
  "esveld-installatie": {
    src: esveldInstallatieLaptop,
    srcSet: esveldInstallatieLaptopSet,
    breedte: 2560,
    hoogte: 3200,
    midden: 0.5,
    telefoonHoogte: 0.5,
  },
};
