/**
 * Zet .preview/ (van bouw.mjs) op preview.nieuwblik.com, in twee stappen.
 * Gebruik: node scripts/preview/zet-online.mjs
 *
 * Cloudflare levert na een update ruim een minuut lang de oude en de nieuwe versie door elkaar. Kwam de pagina van de ene en
 * een script van de andere, dan stond er "Deze pagina kon niet laden". Daarom gaan eerst alleen de nieuwe bestanden erbij, met de
 * oude pagina's; pas als die overal staan volgen de nieuwe pagina's. De vorige bestanden blijven staan voor wie nog een oude pagina open heeft.
 */
import { execSync } from "node:child_process";
import { cpSync, existsSync, renameSync, rmSync } from "node:fs";

const NIEUW = ".preview", VORIG = ".preview-vorig", APART = ".preview-apart";
const publiceer = () => execSync("npx -y wrangler deploy -c scripts/preview/wrangler.jsonc", { stdio: ["ignore", "ignore", "inherit"] });

if (existsSync(VORIG)) {
  rmSync(APART, { recursive: true, force: true });
  renameSync(NIEUW, APART);
  try {
    cpSync(VORIG, NIEUW, { recursive: true });
    cpSync(`${APART}/assets`, `${NIEUW}/assets`, { recursive: true });
    publiceer();
    console.log("Stap 1 klaar: nieuwe bestanden staan erbij. Even wachten tot ze overal staan.");
    await new Promise((klaar) => setTimeout(klaar, 90_000));
  } finally {
    rmSync(NIEUW, { recursive: true, force: true });
    renameSync(APART, NIEUW);
  }
}
// Alleen de bestanden van deze bouw bewaren voor de volgende keer, anders groeit de map bij elke update.
const kaal = `${APART}-kaal`;
rmSync(kaal, { recursive: true, force: true });
cpSync(NIEUW, kaal, { recursive: true });
if (existsSync(VORIG)) cpSync(`${VORIG}/assets`, `${NIEUW}/assets`, { recursive: true, force: false });
publiceer();
rmSync(VORIG, { recursive: true, force: true });
renameSync(kaal, VORIG);
console.log("Klaar: preview.nieuwblik.com is bijgewerkt.");
