/**
 * Maakt de vier fases voor "Binnen 2 tot 4 weken ben je live" (Stappen.tsx): dezelfde klantsite als lijntekening, als
 * ontwerp, half gebouwd en af. Bron: feigro-480x676.png, een opname van feigro.nl op 480 x 676 (2,5x).
 * Gebruik: node scripts/home/stappen.mjs [map van playwright-core]
 */
import { createRequire } from "node:module";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
const sharp = createRequire(import.meta.url)("sharp");
const { chromium } = createRequire(process.argv[2] ?? import.meta.url)("playwright-core");
const site = `data:image/png;base64,${readFileSync(new URL("./feigro-480x676.png", import.meta.url)).toString("base64")}`;

// Plekken gemeten op de site zelf: logo, telefoon, menu, foto, kop, tekst en twee knoppen.
const TEKST = [[24, 476, 432, 12], [92, 500, 296, 12]];
const lijn = `<svg viewBox="0 0 480 676"><rect width="480" height="676" fill="#2a2d2e"/><g fill="none" stroke="#f5f6f6" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
<rect x="24" y="30" width="105" height="28" rx="4"/><circle cx="384" cy="44" r="13"/><path d="M425 36h24M425 44h24M425 52h24"/>
<path d="M0 88H480M0 314H480M0 88L480 314M480 88L0 314"/><rect x="60" y="370" width="360" height="32" rx="4"/><rect x="92" y="414" width="296" height="32" rx="4"/>
<path d="M36 482H444M92 506H388"/><rect x="16" y="538" width="448" height="52" rx="8"/><rect x="16" y="602" width="448" height="52" rx="8"/></g></svg>`;
const blok = (kleur) => TEKST.map(([x, y, b, h]) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="3" fill="${kleur}"/>`).join("");
const ontwerp = `<div class="wit"></div><img src="${site}" style="filter:grayscale(1) contrast(1.1);clip-path:inset(367px 0 218px 0)"><svg viewBox="0 0 480 676">
<rect x="24" y="30" width="105" height="28" rx="4" fill="#aab2b4"/><circle cx="384" cy="44" r="13" fill="#aab2b4"/><path d="M425 36h24M425 44h24M425 52h24" stroke="#1d1f20" stroke-width="2.5" stroke-linecap="round"/>
<rect y="88" width="480" height="226" fill="#cdd3d5"/><path d="M168 245l48-60 34 40 22-24 40 44z" fill="#aab2b4"/><circle cx="292" cy="161" r="13" fill="#aab2b4"/>
${blok("#c3cacc")}<rect x="16" y="538" width="448" height="52" rx="8" fill="#1d1f20"/><rect x="17" y="603" width="446" height="50" rx="8" fill="none" stroke="#1d1f20" stroke-width="2"/></svg>`;
const G = "hsl(158 62% 40%)";
const bouw = `<img src="${site}"><svg viewBox="0 0 480 676"><rect y="462" width="480" height="214" fill="#eef1f3"/>${blok("#c3cacc")}<rect x="16" y="538" width="448" height="52" rx="8" fill="#d5dadc"/><rect x="16" y="602" width="448" height="52" rx="8" fill="#d5dadc"/>
<rect x="60" y="367" width="360" height="92" fill="none" stroke="${G}" stroke-width="2.5"/>${[[60, 367], [420, 367], [60, 459], [420, 459]].map(([x, y]) => `<rect x="${x - 5}" y="${y - 5}" width="10" height="10" fill="#fff" stroke="${G}" stroke-width="2.5"/>`).join("")}</svg>`;
const FASES = { lijn, ontwerp, bouw, live: `<img src="${site}">` };

const b = await chromium.launch({ channel: "chrome" });
const p = await b.newPage({ viewport: { width: 480, height: 676 }, deviceScaleFactor: 2 });
for (const [naam, html] of Object.entries(FASES)) {
  await p.setContent(`<style>*{margin:0}body{position:relative;width:480px;height:676px;overflow:hidden}body>*{position:absolute;inset:0;width:480px;height:676px}.wit{background:#fff}</style>${html}`);
  await p.waitForTimeout(250);
  const png = await p.screenshot();
  for (const w of [480, 960]) await sharp(png).resize(w).webp({ quality: 86 }).toFile(fileURLToPath(new URL(`../../src/assets/home/stap-${naam}-${w}.webp`, import.meta.url)));
}
await b.close();
