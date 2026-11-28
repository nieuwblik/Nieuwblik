// Nieuwe hero-scène voor een case: een liggende en een staande foto met een groen scherm
// (Higgsfield) worden opgemeten en klaargezet.
//
//   node scripts/mockups/nieuw-toestel.mjs <naam> <liggend-groen> <staand-groen> [--weergave monitor|tablet|laptop]
//        [--omschrijving "<tekst>"] [--licht "<css>"] [--zoom 1.1]
//
// <naam> is de slug van de case. Schrijft:
//   scripts/mockups/basis/case-<naam>-groen-liggend.webp / -staand.webp   (originelen)
//   src/assets/mockup/case-<naam>-liggend.webp / -staand.webp           (scherm zwart)
//   src/assets/mockup/case-<naam>-liggend-masker.png / -staand-masker.png
// en zet de opmeting in scenes.json, waarna src/data/toestellenCases.ts opnieuw wordt
// geschreven. Het venster van de hero-screenshot volgt uit de schermverhouding.
import sharp from "sharp";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { schermUit } from "./telefoon.mjs";
import { leesScenes, bewaarScenes } from "./scenes.mjs";

const HIER = dirname(fileURLToPath(import.meta.url));
const ASSETS = join(HIER, "../../src/assets/mockup");
const args = process.argv.slice(2);
const optie = (n) => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
const weergave = optie("--weergave") ?? "monitor";
const omschrijving = optie("--omschrijving");
const licht = optie("--licht") ?? "radial-gradient(ellipse 85% 80% at 50% 48%, rgba(0,0,0,0) 60%, rgba(0,0,0,0.09) 100%)";
const zoom = optie("--zoom");
const [naam, liggendPad, staandPad] = args;
if (!naam || !liggendPad || !staandPad) {
  console.error("Gebruik: node scripts/mockups/nieuw-toestel.mjs <naam> <liggend-groen> <staand-groen> [--weergave monitor|tablet|laptop]");
  process.exit(1);
}

/** Gemiddelde kleur van de buitenste rand (3%) van de foto: de achtergrond van de sectie. */
async function randKleur(png) {
  const { data, info } = await sharp(png).resize(200).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height, rand = Math.max(2, Math.round(W * 0.03));
  let r = 0, g = 0, b = 0, n = 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (x >= rand && x < W - rand && y >= rand && y < H - rand) continue;
    const i = (y * W + x) * 3; r += data[i]; g += data[i + 1]; b += data[i + 2]; n++;
  }
  return [r / n, g / n, b / n].map(Math.round);
}

async function verwerk(pad, stand, maat) {
  const groen = await sharp(pad).resize(maat[0], maat[1], { fit: "cover" }).png().toBuffer();
  await sharp(groen).webp({ quality: 90 }).toFile(join(HIER, `basis/case-${naam}-groen-${stand}.webp`));
  const r = await schermUit(groen);
  const uit = await sharp(r.png).webp({ quality: 82 }).toFile(join(ASSETS, `case-${naam}-${stand}.webp`));
  await sharp(r.masker).toFile(join(ASSETS, `case-${naam}-${stand}-masker.png`));
  console.log(`  ${stand}: verhouding ${r.verhouding.toFixed(3)}, afronding ${(r.radius * 100).toFixed(2)}%, ${Math.round(uit.size / 1024)} kB`);
  return { r, png: r.png };
}

console.log(`Toestel ${naam}`);
const liggend = await verwerk(liggendPad, "liggend", [3840, 2160]);
const staand = await verwerk(staandPad, "staand", [2160, 3840]);
const kleur = await randKleur(liggend.png);
const luma = 0.2126 * kleur[0] + 0.7152 * kleur[1] + 0.0722 * kleur[2];
const foto = (r) => ({ ar: r.breedte / r.hoogte, hoeken: r.hoeken, verhouding: r.verhouding, radius: r.radius });

const scenes = leesScenes();
scenes.toestellen[naam] = {
  ...(scenes.toestellen[naam] ?? {}),
  omschrijving: omschrijving ?? scenes.toestellen[naam]?.omschrijving,
  weergave,
  liggend: foto(liggend.r),
  staand: foto(staand.r),
  achtergrond: `rgb(${kleur.join(", ")})`,
  licht,
  donker: luma < 110,
  ...(zoom ? { zoom: Number(zoom) } : {}),
  venster: { breedte: 1440, hoogte: Math.round(1440 / liggend.r.verhouding) },
};
bewaarScenes(scenes);
console.log(`  achtergrond rgb(${kleur.join(", ")}), ${luma < 110 ? "donker" : "licht"}; venster 1440×${scenes.toestellen[naam].venster.hoogte}`);
console.log("  scenes.json en src/data/toestellenCases.ts bijgewerkt");
