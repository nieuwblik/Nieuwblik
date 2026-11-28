// Maakt de mockup-beelden voor een portfolio-case.
//
//   node scripts/mockups/nieuwe-case.mjs <slug> <url> [--toestel monitor|tablet|bureau|werkplek|studiomonitor] [--telefoon warm|studio|bank|schoot|binnen]
//                                         [--verberg "<css-selectors>"] [--alleen hero|telefoon] [--spiegel-desktop]
//
// Voorbeeld:
//   node scripts/mockups/nieuwe-case.mjs taxi-drechterland https://taxidrechterland.nl \
//     --verberg "button.fixed.right-5.bottom-6, div.fixed.bottom-3.left-3"
//
// Schrijft naar src/assets/cases/:
//   <slug>-scherm.webp    full-page desktop-screenshot voor de hero (CaseMockup of CaseTablet)
//   <slug>-telefoon.webp  telefoonfoto met de mobiele site in het scherm (CaseTelefoon)
// en print de regels voor src/data/caseMockups.ts. Instellingen: zie README.md hiernaast.
import sharp from "sharp";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { maakScreenshot } from "./screenshot.mjs";
import { metStatusbalk, inTelefoon, GLANS } from "./telefoon.mjs";
import { leesScenes } from "./scenes.mjs";

const HIER = dirname(fileURLToPath(import.meta.url));
const UIT = join(HIER, "../../src/assets/cases");
/**
 * Telefoonfoto's met groen scherm. midden = verticaal midden van de telefoon in de
 * foto (0-1), voor caseMockups.ts; glans = licht op het glas (zie telefoon.mjs).
 */
const TELEFOONS = {
  warm: { basis: join(HIER, "basis/telefoon-groen-9x16.webp"), midden: 0.44, telefoonHoogte: 0.44, glans: GLANS.warm },
  studio: { basis: join(HIER, "basis/telefoon-studio-9x16.webp"), midden: 0.47, telefoonHoogte: 0.52, glans: GLANS.studio },
  bank: { basis: join(HIER, "basis/telefoon-bank-9x16.webp"), midden: 0.5, telefoonHoogte: 0.615, glans: GLANS.zon },
  binnen: { basis: join(HIER, "basis/telefoon-binnen-9x16.webp"), midden: 0.476, telefoonHoogte: 0.48, glans: GLANS.studio },
  // Magenta scherm: de foto zit vol groene stof, een groen scherm zou daarin wegvallen.
  schoot: { basis: join(HIER, "basis/telefoon-schoot-9x16.webp"), midden: 0.455, telefoonHoogte: 0.387, glans: GLANS.studio, sleutel: "magenta" },
};

/**
 * Hero-screenshot: het venster heeft de verhouding van het scherm in het toestel
 * (monitor 1,82, tablet 1,50, bureau 1,75, werkplek 1,96, studiomonitor 1,68), wordt scherp gemaakt en daarna op 1800 breed gezet.
 */
const HEROS = {
  monitor: { breedte: 1440, hoogte: 790, dpr: 1.5, uitBreedte: 1800, kwaliteit: 82 },
  tablet: { breedte: 1440, hoogte: 960, dpr: 1.25, uitBreedte: 1800, kwaliteit: 82 },
  bureau: { breedte: 1440, hoogte: 820, dpr: 1.25, uitBreedte: 1800, kwaliteit: 82 },
  werkplek: { breedte: 1440, hoogte: 734, dpr: 1.25, uitBreedte: 1800, kwaliteit: 82 },
  studiomonitor: { breedte: 1440, hoogte: 857, dpr: 1.25, uitBreedte: 1800, kwaliteit: 82 },
};
// Eigen scènes per case (nieuw-toestel.mjs en nieuwe-telefoon.mjs) uit scenes.json.
const SCENES = leesScenes();
for (const [n, t] of Object.entries(SCENES.toestellen)) HEROS[n] = { ...t.venster, dpr: 1.25, uitBreedte: 1800, kwaliteit: 82 };
for (const [n, t] of Object.entries(SCENES.telefoons))
  TELEFOONS[n] = { basis: join(HIER, t.basis), midden: t.midden, telefoonHoogte: t.telefoonHoogte, glans: GLANS[t.glans] ?? GLANS.studio, sleutel: t.sleutel };

/** Mobiele screenshot: iPhone-viewport zonder statusbalk (402×820 pt @3x); de statusbalk komt er los bij. */
const MOBIEL = { breedte: 402, hoogte: 820, dpr: 3, kwaliteit: 84 };
/** WebP kan niet hoger dan 16383 px. */
const WEBP_MAX = 16383;

const args = process.argv.slice(2);
const optie = (naam) => { const i = args.indexOf(naam); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
const verberg = optie("--verberg") ?? "";
// --css: extra CSS vlak voor de opname (bijv. tekst zichtbaar maken die alleen met een scroll-animatie inloopt).
const css = optie("--css") ?? "";
const alleen = optie("--alleen");
// --max-hoogte: hero-screenshot afkappen (px op 1800 breed), bijv. waar een vastgepinde scroll-sectie begint.
const maxHoogte = Number(optie("--max-hoogte") ?? 0);
// --hero-bestand / --telefoon-bestand: een eigen screenshot gebruiken (bijv. van een site achter een
// botcontrole, met de hand gemaakt) in plaats van er zelf een te maken.
const heroBestand = optie("--hero-bestand");
const telefoonBestand = optie("--telefoon-bestand");
const toestel = optie("--toestel") ?? "monitor";
const telefoonSoort = optie("--telefoon") ?? "warm";
// Desktop-variant met gespiegelde telefoonfoto (scherm naar de tekst rechts); de site zelf blijft leesbaar.
// --schrijf: zet de regels meteen in src/data/caseMockups.ts (een eerdere regel voor deze slug wordt vervangen).
const schrijfIndex = args.indexOf("--schrijf");
const schrijf = schrijfIndex >= 0;
if (schrijf) args.splice(schrijfIndex, 1);
const spiegelIndex = args.indexOf("--spiegel-desktop");
const spiegelDesktop = spiegelIndex >= 0;
if (spiegelDesktop) args.splice(spiegelIndex, 1);
const HERO = HEROS[toestel], TELEFOON = TELEFOONS[telefoonSoort];
if (!HERO) throw new Error(`Onbekend toestel: ${toestel} (${Object.keys(HEROS).join(", ")})`);
if (!TELEFOON) throw new Error(`Onbekende telefoonfoto: ${telefoonSoort} (${Object.keys(TELEFOONS).join(", ")})`);
const [slug, url] = args;
if (!slug || !url) {
  console.error('Gebruik: node scripts/mockups/nieuwe-case.mjs <slug> <url> [--toestel monitor|tablet|bureau|werkplek|studiomonitor] [--telefoon warm|studio|bank|schoot|binnen] [--verberg "<css>"] [--alleen hero|telefoon]');
  process.exit(1);
}
mkdirSync(UIT, { recursive: true });
const naam = slug.replace(/-(\w)/g, (_, c) => c.toUpperCase());
let heroMaat;

if (alleen !== "telefoon") {
  console.log(`Hero (${toestel}): full-page screenshot van ${url}`);
  const png = heroBestand ? readFileSync(heroBestand) : await maakScreenshot({ url, ...HERO, volledig: true, verberg, css });
  let beeld = sharp(png).resize(HERO.uitBreedte);
  const { info } = await beeld.clone().raw().toBuffer({ resolveWithObject: true });
  const grens = Math.min(WEBP_MAX, maxHoogte || WEBP_MAX);
  if (info.height > grens) {
    console.warn(`  pagina is ${info.height}px hoog na schalen; afgekapt op ${grens}px${grens === WEBP_MAX ? " (WebP-limiet)" : ""}`);
    beeld = sharp(await beeld.png().toBuffer()).extract({ left: 0, top: 0, width: info.width, height: grens });
  }
  const res = await beeld.webp({ quality: HERO.kwaliteit }).toFile(join(UIT, `${slug}-scherm.webp`));
  heroMaat = [res.width, res.height];
  console.log(`  -> src/assets/cases/${slug}-scherm.webp (${res.width}×${res.height}, ${Math.round(res.size / 1024)} kB)`);
}

let telefoonMaat;
if (alleen !== "hero") {
  console.log(`Telefoon: mobiele screenshot van ${url}`);
  const png = telefoonBestand ? await sharp(readFileSync(telefoonBestand)).resize(MOBIEL.breedte * MOBIEL.dpr).png().toBuffer() : await maakScreenshot({ url, ...MOBIEL, mobiel: true, verberg, css });
  const scherm = await metStatusbalk(png);
  const foto = await inTelefoon(TELEFOON.basis, scherm, TELEFOON.glans, TELEFOON.sleutel ?? "groen");
  const res = await sharp(foto).webp({ quality: MOBIEL.kwaliteit }).toFile(join(UIT, `${slug}-telefoon.webp`));
  telefoonMaat = [res.width, res.height];
  console.log(`  -> src/assets/cases/${slug}-telefoon.webp (${res.width}×${res.height}, ${Math.round(res.size / 1024)} kB)`);
  if (spiegelDesktop) {
    // Eerst de lege basisfoto spiegelen, dan pas de site erin zetten.
    const gespiegeld = await sharp(TELEFOON.basis).flop().png().toBuffer();
    const fotoDesktop = await inTelefoon(gespiegeld, scherm, TELEFOON.glans, TELEFOON.sleutel ?? "groen");
    const resD = await sharp(fotoDesktop).webp({ quality: MOBIEL.kwaliteit }).toFile(join(UIT, `${slug}-telefoon-desktop.webp`));
    console.log(`  -> src/assets/cases/${slug}-telefoon-desktop.webp (gespiegeld, ${Math.round(resD.size / 1024)} kB)`);
  }
}

console.log("\nVoeg toe aan src/data/caseMockups.ts:\n");
if (heroMaat) {
  console.log(`import ${naam} from "@/assets/cases/${slug}-scherm.webp";
import ${naam}Set from "@/assets/cases/${slug}-scherm.webp?w=720;1440;1800&format=webp&as=srcset";
// in caseMockups:
  "${slug}": { src: ${naam}, srcSet: ${naam}Set, breedte: ${heroMaat[0]}, hoogte: ${heroMaat[1]}${toestel !== "monitor" ? `, toestel: "${toestel}"` : ""} },\n`);
}
if (telefoonMaat) {
  console.log(`import ${naam}Telefoon from "@/assets/cases/${slug}-telefoon.webp";
import ${naam}TelefoonSet from "@/assets/cases/${slug}-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";
${spiegelDesktop ? `import ${naam}TelefoonDesktopSet from "@/assets/cases/${slug}-telefoon-desktop.webp?w=800;1200;1600;2160&format=webp&as=srcset";
` : ""}// in caseTelefoons:
  "${slug}": { src: ${naam}Telefoon, srcSet: ${naam}TelefoonSet,${spiegelDesktop ? ` srcSetDesktop: ${naam}TelefoonDesktopSet,` : ""} breedte: ${telefoonMaat[0]}, hoogte: ${telefoonMaat[1]}, midden: ${TELEFOON.midden}, telefoonHoogte: ${TELEFOON.telefoonHoogte} },`);
}
if (schrijf) {
  const pad = join(HIER, "../../src/data/caseMockups.ts");
  const origineel = readFileSync(pad, "utf8");
  const crlf = origineel.includes("\r\n");
  let ts = origineel.replace(/\r\n/g, "\n");
  // Eén regel per slug in het blok; een eerdere regel van dit script wordt vervangen.
  const zet = (blokKop, regel) => {
    const begin = ts.indexOf(blokKop);
    const eind = ts.indexOf("\n};", begin);
    const blok = ts.slice(begin, eind).split("\n").filter((l) => !(l.startsWith(`  "${slug}": {`) && l.trimEnd().endsWith("},"))).join("\n");
    ts = ts.slice(0, begin) + blok + "\n" + regel + ts.slice(eind);
  };
  const imports = [];
  if (heroMaat) {
    imports.push(`import ${naam} from "@/assets/cases/${slug}-scherm.webp";`, `import ${naam}Set from "@/assets/cases/${slug}-scherm.webp?w=720;1440;1800&format=webp&as=srcset";`);
    zet("export const caseMockups", `  "${slug}": { src: ${naam}, srcSet: ${naam}Set, breedte: ${heroMaat[0]}, hoogte: ${heroMaat[1]}${toestel !== "monitor" ? `, toestel: "${toestel}"` : ""} },`);
  }
  if (telefoonMaat) {
    imports.push(`import ${naam}Telefoon from "@/assets/cases/${slug}-telefoon.webp";`, `import ${naam}TelefoonSet from "@/assets/cases/${slug}-telefoon.webp?w=800;1200;1600;2160&format=webp&as=srcset";`);
    zet("export const caseTelefoons", `  "${slug}": { src: ${naam}Telefoon, srcSet: ${naam}TelefoonSet, breedte: ${telefoonMaat[0]}, hoogte: ${telefoonMaat[1]}, midden: ${TELEFOON.midden}, telefoonHoogte: ${TELEFOON.telefoonHoogte} },`);
  }
  const nieuw = imports.filter((l) => !ts.includes(l));
  if (nieuw.length) {
    const laatste = ts.lastIndexOf("\nimport ");
    const regelEind = ts.indexOf("\n", laatste + 1);
    ts = ts.slice(0, regelEind + 1) + nieuw.join("\n") + "\n" + ts.slice(regelEind + 1);
  }
  writeFileSync(pad, crlf ? ts.replace(/\n/g, "\r\n") : ts);
  console.log("\nsrc/data/caseMockups.ts bijgewerkt.");
}
console.log("\nDaarna: sitemap/lastmod bijwerken en de checks draaien (zie README.md).");
