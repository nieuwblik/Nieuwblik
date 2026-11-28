// Register van de mockupscènes per case (scenes.json) en de daaruit gegenereerde
// src/data/toestellenCases.ts. Gebruikt door nieuw-toestel.mjs, nieuwe-telefoon.mjs
// en nieuwe-case.mjs, zodat een nieuwe scène niet met de hand in drie bestanden hoeft.
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HIER = dirname(fileURLToPath(import.meta.url));
const REGISTER = join(HIER, "scenes.json");
const TS = join(HIER, "../../src/data/toestellenCases.ts");

export function leesScenes() {
  if (!existsSync(REGISTER)) return { toestellen: {}, telefoons: {} };
  return JSON.parse(readFileSync(REGISTER, "utf8"));
}

export function bewaarScenes(scenes) {
  writeFileSync(REGISTER, JSON.stringify(scenes, null, 2) + "\n");
  schrijfTs(scenes);
}

const varNaam = (naam) => "c" + naam.replace(/(^|-)(\w)/g, (_, __, c) => c.toUpperCase());
const getal = (n) => Number(n.toFixed(5));

/** Schrijft src/data/toestellenCases.ts: één toestel per scène, in de vorm van src/data/toestellen.ts. */
function schrijfTs(scenes) {
  const regels = [
    "// GEGENEREERD door scripts/mockups/scenes.mjs uit scripts/mockups/scenes.json. Niet met de hand aanpassen:",
    "// draai nieuw-toestel.mjs opnieuw of pas scenes.json aan en draai `node scripts/mockups/scenes.mjs`.",
    'import type { Toestel } from "@/data/toestellen";',
  ];
  const objecten = [];
  for (const [naam, t] of Object.entries(scenes.toestellen)) {
    const v = varNaam(naam);
    const pad = `@/assets/mockup/case-${naam}`;
    regels.push(
      `import ${v}Liggend from "${pad}-liggend.webp";`,
      `import ${v}LiggendSet from "${pad}-liggend.webp?w=1280;1920;2880;3840&format=webp&as=srcset";`,
      `import ${v}StaandSet from "${pad}-staand.webp?w=720;1080;1440;2160&format=webp&as=srcset";`,
      `import ${v}MaskerLiggend from "${pad}-liggend-masker.png";`,
      `import ${v}MaskerStaand from "${pad}-staand-masker.png";`,
    );
    const foto = (f, masker) =>
      `{ masker: ${masker}, ar: ${getal(f.ar)}, hoeken: ${JSON.stringify(f.hoeken.map(([x, y]) => [getal(x), getal(y)]))}, verhouding: ${getal(f.verhouding)}, radius: ${getal(f.radius)} }`;
    objecten.push(
      `  /* ${t.omschrijving ?? naam} */\n  "${naam}": {\n` +
        `    naam: ${JSON.stringify(t.weergave ?? "monitor")},\n` +
        `    src: ${v}Liggend,\n    srcSet: ${v}LiggendSet,\n    srcSetStaand: ${v}StaandSet,\n` +
        `    liggend: ${foto(t.liggend, `${v}MaskerLiggend`)},\n` +
        `    staand: ${foto(t.staand, `${v}MaskerStaand`)},\n` +
        `    achtergrond: ${JSON.stringify(t.achtergrond)},\n` +
        `    licht: ${JSON.stringify(t.licht)},\n` +
        (t.filter ? `    filter: ${JSON.stringify(t.filter)},\n` : "") +
        (t.donker ? `    donker: true,\n` : "") +
        (t.zoom ? `    zoom: ${t.zoom},\n` : "") +
        `  },`,
    );
  }
  regels.push("", "/** Toestellen voor de cases met een eigen scène (zie scripts/mockups/README.md). */");
  regels.push(`export const caseToestellen = {\n${objecten.join("\n")}\n} satisfies Record<string, Toestel>;\n`);
  writeFileSync(TS, regels.join("\n"));
}

// Los draaien: alleen de TS opnieuw schrijven.
if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  schrijfTs(leesScenes());
  console.log("src/data/toestellenCases.ts bijgewerkt");
}
