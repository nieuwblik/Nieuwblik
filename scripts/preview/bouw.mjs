/**
 * Bouwt de homepage van deze branch als losse preview in .preview/.
 * Gebruik: node scripts/preview/bouw.mjs
 *
 * De server draait maar even, om de homepage als HTML op te halen. Beheer, portaal,
 * mailbeelden, sitemap en service worker gaan niet mee.
 */
import { execSync, spawn } from "node:child_process";
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const POORT = "4311";
const env = { ...process.env, VITE_PREVIEW: "1", NITRO_PRESET: "node-server" };
execSync("npx vite build", { stdio: ["ignore", "ignore", "inherit"], env });
// De build werkt sitemap en routeboom bij; dat hoort niet bij een preview.
execSync("git checkout -q -- public/robots.txt public/sitemap.xml src/data/lastmod.ts src/routeTree.gen.ts");

rmSync(".preview", { recursive: true, force: true });
cpSync(".output/public", ".preview", { recursive: true });
for (const weg of ["admin", "portaal", "mail", "sitemap.xml", "robots.txt", "sw.js", "llms.txt", "disavow.txt", "_headers", "_redirects"]) {
  rmSync(`.preview/${weg}`, { recursive: true, force: true });
}

const server = spawn(process.execPath, [".output/server/index.mjs"], { env: { ...env, PORT: POORT }, stdio: "ignore" });
try {
  let html;
  for (let i = 0; i < 40 && !html; i++) {
    await new Promise((r) => setTimeout(r, 500));
    html = await fetch(`http://localhost:${POORT}/`).then((r) => (r.ok ? r.text() : undefined)).catch(() => undefined);
  }
  if (!html) throw new Error("De server gaf geen homepage");
  for (const [goed, melding] of [
    [html.includes('content="noindex, nofollow"') && !/content="index, follow/.test(html), "noindex ontbreekt"],
    [!html.includes("googletagmanager.com/gtag"), "Google-meting staat nog aan"],
    [!html.includes('rel="canonical"'), "canonical staat er nog in"],
  ]) if (!goed) throw new Error(melding);
  writeFileSync(".preview/index.html", html);
  const weg = await fetch(`http://localhost:${POORT}/404`);
  const wegHtml = await weg.text();
  if (weg.status !== 404 || !wegHtml.includes("noindex")) throw new Error("De 404-pagina klopt niet");
  writeFileSync(".preview/404.html", wegHtml);
  // Bestanden levert Cloudflare rechtstreeks, zonder de Worker: via de Worker bleef een paar
  // procent van de verzoeken hangen. Daarom komt noindex voor de bestanden uit _headers.
  writeFileSync(
    ".preview/_headers",
    [
      "/*",
      "  X-Robots-Tag: noindex, nofollow",
      "  X-Content-Type-Options: nosniff",
      "/assets/*",
      "  Cache-Control: public, max-age=31536000, immutable",
      "",
    ].join("\n"),
  );
} finally {
  server.kill();
}
console.log("Klaar: .preview/ (" + Math.round(readFileSync(".preview/index.html").length / 1024) + " kB HTML)");
