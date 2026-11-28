// Kaartfoto voor het portfolio: de hero van de site op 1600×1000 (venster 1440×900).
//   node scripts/mockups/kaartfoto.mjs <url> <uit.webp> [--verberg "<css>"]
import sharp from "sharp";
import { maakScreenshot } from "./screenshot.mjs";

const args = process.argv.slice(2);
const optie = (n) => { const i = args.indexOf(n); return i >= 0 ? args.splice(i, 2)[1] : undefined; };
const verberg = optie("--verberg") ?? "";
const [url, uit] = args;
if (!url || !uit) { console.error('Gebruik: node scripts/mockups/kaartfoto.mjs <url> <uit.webp> [--verberg "<css>"]'); process.exit(1); }
const png = await maakScreenshot({ url, breedte: 1440, hoogte: 900, dpr: 1.25, verberg });
const res = await sharp(png).resize(1600, 1000, { fit: "cover", position: "top" }).webp({ quality: 84 }).toFile(uit);
console.log(`-> ${uit} (${res.width}×${res.height}, ${Math.round(res.size / 1024)} kB)`);
