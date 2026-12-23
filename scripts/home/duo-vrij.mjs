/**
 * De vrijstaande foto van Justin en Job op /over-ons: strak uitgeknipt, zonder uitloop onderaan. Bovenste deel uit de foto van de
 * homepage (duo-1648.webp), waar de elleboog links nog heel is; de onderkant komt uit het bronbestand, want de homepagefoto loopt daar uit.
 * Er wordt alleen geknipt en geplakt, aan de gezichten verandert niets.
 *
 *   node scripts/home/duo-vrij.mjs <pad naar duo-schoon.png>
 */
import sharp from "sharp";

const BOVEN = "src/assets/home/duo-1648.webp";
/** Zo ver ligt het bronbestand verschoven ten opzichte van de homepagefoto. */
const DX = 48;
const DY = 60;
/** Vanaf deze regel is de homepagefoto nog helder; daaronder begint de uitloop. */
const NAAD = 1800;

const onder = await sharp(process.argv[2]).extract({ left: 0, top: NAAD - DY, width: 1600, height: 2000 - (NAAD - DY) }).png().toBuffer();
const boven = await sharp(BOVEN).extract({ left: 0, top: 0, width: 1648, height: NAAD }).png().toBuffer();
const heel = await sharp({ create: { width: 1648, height: 2060, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
  .composite([{ input: boven, left: 0, top: 0 }, { input: onder, left: DX, top: NAAD }])
  .png()
  .toBuffer();
const vrij = sharp(await sharp(heel).extract({ left: 0, top: 590, width: 1648, height: 1470 }).png().toBuffer());
for (const b of [700, 1100, 1648]) await vrij.clone().resize({ width: b }).webp({ quality: 82, alphaQuality: 90 }).toFile(`src/assets/home/duo-vrij-${b}.webp`);
