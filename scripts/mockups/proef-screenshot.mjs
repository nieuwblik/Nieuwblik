// Proef: full-page desktop-screenshot van een site naar een los bestand, om te controleren
// of alles zichtbaar is voordat nieuwe-case.mjs de echte beelden maakt.
//   node scripts/mockups/proef-screenshot.mjs <url> <uit.jpg> [--verberg "<css>"] [--mobiel]
import sharp from "sharp";
import { maakScreenshot } from "./screenshot.mjs";

const args = process.argv.slice(2);
const optie = (n) => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
const verberg = optie("--verberg") ?? "";
const mi = args.indexOf("--mobiel");
const mobiel = mi >= 0;
if (mobiel) args.splice(mi, 1);
const [url, uit] = args;
const png = mobiel
  ? await maakScreenshot({ url, breedte: 402, hoogte: 820, dpr: 1, mobiel: true, verberg })
  : await maakScreenshot({ url, breedte: 1440, hoogte: 857, dpr: 1, volledig: true, verberg });
await sharp(png).resize({ height: mobiel ? 820 : 1600, width: mobiel ? undefined : 1600, fit: "inside" }).jpeg({ quality: 78 }).toFile(uit);
console.log("->", uit);
