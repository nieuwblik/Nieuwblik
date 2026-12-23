/**
 * Zet .preview/ (van bouw.mjs) op preview.nieuwblik.com, in twee stappen.
 * Gebruik: node scripts/preview/zet-online.mjs
 *
 * Cloudflare levert na een update ruim een minuut lang de oude en de nieuwe versie door elkaar. Kwam de pagina van de ene en
 * een script van de andere, dan stond er "Deze pagina kon niet laden". Daarom gaan eerst alleen de nieuwe bestanden erbij, met de
 * oude pagina's; pas als die overal staan volgen de nieuwe pagina's. De vorige bestanden blijven staan voor wie nog een oude pagina open heeft.
 */
import { execSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";

const NIEUW = ".preview", VORIG = ".preview-vorig", APART = ".preview-apart";
const publiceer = () => execSync("npx -y wrangler deploy -c scripts/preview/wrangler.jsonc", { stdio: ["ignore", "ignore", "inherit"] });
// Maakt `naar` gelijk aan `van`. De map zelf blijft staan: op Windows is hij niet te hernoemen zolang de ontwikkelserver meekijkt.
const spiegel = (van, naar) => {
  mkdirSync(naar, { recursive: true });
  for (const naam of readdirSync(naar)) rmSync(`${naar}/${naam}`, { recursive: true, force: true, maxRetries: 5 });
  cpSync(van, naar, { recursive: true });
};

spiegel(NIEUW, APART);
if (existsSync(VORIG)) {
  try {
    spiegel(VORIG, NIEUW);
    cpSync(`${APART}/assets`, `${NIEUW}/assets`, { recursive: true });
    publiceer();
    console.log("Stap 1 klaar: nieuwe bestanden staan erbij. Even wachten tot ze overal staan.");
    await new Promise((klaar) => setTimeout(klaar, 90_000));
  } finally {
    spiegel(APART, NIEUW);
  }
  cpSync(`${VORIG}/assets`, `${NIEUW}/assets`, { recursive: true, force: false });
}
publiceer();
// Alleen de bestanden van deze bouw bewaren voor de volgende keer, anders groeit de map bij elke update.
spiegel(APART, VORIG);
rmSync(APART, { recursive: true, force: true });
console.log("Klaar: preview.nieuwblik.com is bijgewerkt.");
