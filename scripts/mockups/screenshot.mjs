// Screenshots van een case-site in headless Chrome, voor de mockups.
// puppeteer-core is geen projectafhankelijkheid: hij komt uit de npx-cache
// (of PUPPETEER_CORE_PAD), Chrome uit CHROME_PAD of de standaardinstallatie.
import { createRequire } from "node:module";
import { existsSync } from "node:fs";

const PUPPETEER_PADEN = [
  process.env.PUPPETEER_CORE_PAD,
  "D:/Caches/npm/_npx/1722e863ebfd623b/node_modules/",
].filter(Boolean);

function laadPuppeteer() {
  try {
    return createRequire(import.meta.url)("puppeteer-core");
  } catch {
    for (const pad of PUPPETEER_PADEN) {
      try { return createRequire(pad)("puppeteer-core"); } catch { /* volgende */ }
    }
  }
  throw new Error("puppeteer-core niet gevonden. Draai eenmalig `npx puppeteer-core --version` of zet PUPPETEER_CORE_PAD.");
}

const CHROME = process.env.CHROME_PAD ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
const wacht = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * Maakt een screenshot (PNG-buffer).
 * - Cookiemelding: alleen weigeren (privacyvriendelijk), nooit accepteren.
 * - `verberg`: CSS-selectors van zwevende knoppen/pop-ups die niet in beeld mogen.
 * - Scrolt eerst de hele pagina door, zodat lazy loading en scroll-animaties klaar zijn.
 */
export async function maakScreenshot({ url, breedte, hoogte, dpr, mobiel = false, volledig = false, verberg = "", css = "" }) {
  if (!existsSync(CHROME)) throw new Error(`Chrome niet gevonden op ${CHROME} (zet CHROME_PAD).`);
  const puppeteer = laadPuppeteer();
  const browser = await puppeteer.launch({ executablePath: CHROME, headless: "new", args: ["--hide-scrollbars"] });
  try {
    const page = await browser.newPage();
    await page.setViewport({ width: breedte, height: hoogte, deviceScaleFactor: dpr, isMobile: mobiel, hasTouch: mobiel });
    await page.goto(url, { waitUntil: "networkidle2", timeout: 90000 });
    await wacht(1500);
    const geweigerd = await page.evaluate(() => {
      const knop = [...document.querySelectorAll("button, a")].find((b) =>
        /^(weiger|alles weigeren|alleen noodzakelijk|essential only|necessary only|reject|decline)/i.test(b.textContent.trim()));
      if (knop) { knop.click(); return knop.textContent.trim(); }
      return null;
    });
    console.log(`  cookiemelding: ${geweigerd ? `"${geweigerd}" geklikt` : "geen weigerknop gevonden"}`);
    await wacht(800);
    if (verberg) await page.addStyleTag({ content: `${verberg} { display: none !important; }` });
    const totaal = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < totaal; y += 300) { await page.evaluate((yy) => window.scrollTo(0, yy), y); await wacht(150); }
    await wacht(1500);
    await page.evaluate(() => window.scrollTo(0, 0));
    await wacht(1500);
    // Geen half afgeronde overgangen in beeld (bijv. een hero-slider die tussen twee
    // foto's overvloeit): alle CSS-transities direct naar hun eindstand. Inloopanimaties
    // (zoals de fade-ins van Elementor op esveldinstallatie.nl) ook: een animatie van
    // 1 ms eindigt meteen in haar eindstand, waar animation: none het element juist in
    // de beginstand (onzichtbaar) zou laten staan.
    await page.addStyleTag({
      content:
        "*, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important; animation-duration: 1ms !important; animation-delay: 0s !important; animation-iteration-count: 1 !important; }",
    });
    // Inhoud die na het doorscrollen nog onzichtbaar is (opacity 0 door een scroll-animatie
    // die alleen op een bepaalde scrollpositie afspeelt), alsnog zichtbaar maken. Alles in
    // een vaste laag (menu, pop-up, header) of met aria-hidden blijft zoals het is.
    const onthuld = await page.evaluate(() => {
      const vast = (el) => {
        for (let e = el; e && e !== document.body; e = e.parentElement) {
          const s = getComputedStyle(e);
          if (s.position === "fixed" || e.getAttribute("aria-hidden") === "true" || e.getAttribute("role") === "dialog" || /^(NAV|HEADER|DIALOG)$/.test(e.tagName)) return true;
        }
        return false;
      };
      let n = 0;
      // Elementor zet inloopblokken op visibility: hidden (.elementor-invisible) tot ze in beeld komen.
      for (const el of document.querySelectorAll(".elementor-invisible")) {
        el.classList.remove("elementor-invisible");
        el.style.setProperty("visibility", "visible", "important");
        n++;
      }
      const menu = /menu|dropdown|submenu|modal|popup|tooltip|offcanvas|drawer/i;
      for (const el of document.querySelectorAll("body *")) {
        if (getComputedStyle(el).visibility !== "hidden" || el.textContent.trim().length < 20) continue;
        if (getComputedStyle(el.parentElement).visibility === "hidden") continue;
        if (menu.test(el.className.toString()) || vast(el)) continue;
        el.style.setProperty("visibility", "visible", "important");
        n++;
      }
      // Een inline opacity tussen 0 en 1 is bijna altijd een JS-animatie die nog loopt.
      for (const el of document.querySelectorAll("body [style*='opacity']")) {
        const o = parseFloat(el.style.opacity);
        if (!(o > 0 && o < 1) || vast(el)) continue;
        el.style.setProperty("opacity", "1", "important");
        el.style.setProperty("transform", "none", "important");
        n++;
      }
      for (const el of document.querySelectorAll("body *")) {
        if (getComputedStyle(el).opacity !== "0") continue;
        if (!el.textContent.trim() && !el.querySelector("img, svg, picture, video") && !/^(IMG|SVG|PICTURE|VIDEO)$/i.test(el.tagName)) continue;
        if (vast(el)) continue;
        el.style.setProperty("opacity", "1", "important");
        el.style.setProperty("transform", "none", "important");
        el.style.setProperty("translate", "none", "important");
        n++;
      }
      return n;
    });
    if (onthuld) console.log(`  ${onthuld} onzichtbare elementen zichtbaar gemaakt (scroll-animaties)`);
    // Eigen CSS per site, bijvoorbeeld voor tekst die alleen met een scroll-animatie inloopt.
    if (css) await page.addStyleTag({ content: css });
    await wacht(400);
    return await page.screenshot({ fullPage: volledig });
  } finally {
    await browser.close();
  }
}
