/**
 * Maakt het beeld van "Zo bouwden we de website van Trijntje" (Trijntje.tsx) uit slide 4 van de gepinde Instagram-post:
 *   - trijntje-*.webp   de monitor in de studio, met de website op het scherm en randen die in de achtergrond uitlopen
 *   - trijntje-*.mp4    de opname van de website, al in perspectief; Trijntje.tsx legt hem precies op het scherm
 * Gebruik: node scripts/home/trijntje.mjs   (ffmpeg nodig; de bronnen staan alleen op de pc van Nieuwblik)
 */
import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
const sharp = createRequire(import.meta.url)("sharp");
const SOCIAL = "D:/Nieuwblik/nieuwblik-social-posts/";
const STUDIO = `${SOCIAL}Nieuwblik/Gepinde post/scripts/studio.jpg`;
const OPNAME = `${SOCIAL}Interieurstudio Laan/Reel/clips/monitor-portfolio_monitor.mp4`;
const uit = (naam) => fileURLToPath(new URL(`../../src/assets/home/${naam}`, import.meta.url));

// Uit studio.mjs van de post: de hoeken van het scherm in de foto (linksboven, rechtsboven, rechtsonder, linksonder).
const HOEKEN = [[601.2, 1404.5], [3048, 1512.1], [3075.8, 2972.7], [629.9, 3141.5]];
// Het deel van de foto dat de site gebruikt.
const KADER = { left: 0, top: 830, width: 3634, height: 3230 };
const X = Math.floor(HOEKEN[0][0]), Y = Math.floor(HOEKEN[0][1]), B = Math.ceil(HOEKEN[2][0]) - X, H = Math.ceil(HOEKEN[3][1]) - Y;
const pct = (n, d) => ((n / d) * 100).toFixed(3) + "%";
console.log("scherm:", `left: ${pct(X - KADER.left, KADER.width)}; top: ${pct(Y - KADER.top, KADER.height)}; width: ${pct(B, KADER.width)}; height: ${pct(H, KADER.height)};`);
console.log("clip-path:", `polygon(${HOEKEN.map(([x, y]) => `${pct(x - X, B)} ${pct(y - Y, H)}`).join(", ")})`);

const tijdelijk = mkdtempSync(join(tmpdir(), "trijntje-"));
const ffmpeg = (...a) => { const r = spawnSync("ffmpeg", ["-loglevel", "error", "-y", ...a], { stdio: "inherit" }); if (r.status) throw new Error("ffmpeg " + r.status); };
const film = (b) => {
  const s = b / B, h = Math.round((H * s) / 2) * 2, sh = h / H;
  const [lb, rb, ro, lo] = HOEKEN.map(([x, y]) => [((x - X) * s).toFixed(2), ((y - Y) * sh).toFixed(2)]);
  // De lus begint als de homepage helemaal in beeld staat; het eind vloeit over in het begin.
  return `[0:v]scale=1720:1000:force_original_aspect_ratio=increase:flags=lanczos,crop=1720:1000,setsar=1,fps=30,format=gbrp,settb=1/30,split[a][c];`
    + `[a]trim=0.5,setpts=PTS-STARTPTS[r];[c]trim=0:0.5,setpts=PTS-STARTPTS[k];[r][k]xfade=transition=fade:duration=0.46:offset=9.6,split[p][q];`
    + `[p]trim=1.6,setpts=PTS-STARTPTS[p1];[q]trim=0:1.6,setpts=PTS-STARTPTS[q1];[p1][q1]concat=n=2:v=1,scale=${b}:${h}:flags=lanczos,`
    + `perspective=x0=${lb[0]}:y0=${lb[1]}:x1=${rb[0]}:y1=${rb[1]}:x2=${lo[0]}:y2=${lo[1]}:x3=${ro[0]}:y3=${ro[1]}:interpolation=cubic:sense=destination,lutrgb=r=val*0.94:g=val*0.94:b=val*0.94,setsar=1`;
};
for (const [b, crf] of [[1240, 30], [760, 29]]) ffmpeg("-i", OPNAME, "-filter_complex", `${film(b)},scale=out_color_matrix=bt709:out_range=tv,setsar=1,format=yuv420p[u]`, "-map", "[u]", "-c:v", "libx264", "-preset", "veryslow", "-crf", String(crf), "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-movflags", "+faststart", "-an", uit(`trijntje-${b}.mp4`));

// Het eerste beeld van de lus staat ook in de foto zelf: dan is het scherm nooit leeg.
const eerste = join(tijdelijk, "eerste.png");
ffmpeg("-i", OPNAME, "-filter_complex", `${film(B)}[u]`, "-map", "[u]", "-frames:v", "1", eerste);
const veel = (b, h, wit) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${b}" height="${h}">${wit}</svg>`);
const punten = HOEKEN.map(([x, y]) => `${x - X},${y - Y}`).join(" ");
const scherm = await sharp(eerste).resize(B, H, { fit: "fill" }).ensureAlpha().composite([{ input: veel(B, H, `<polygon points="${punten}" fill="#fff"/>`), blend: "dest-in" }]).png().toBuffer();
const foto = await sharp(STUDIO).composite([{ input: scherm, left: X, top: Y }]).png().toBuffer();
const verloop = (id, x2, y2, stops) => `<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${stops.map(([o, a]) => `<stop offset="${o}" stop-color="#fff" stop-opacity="${a}"/>`).join("")}</linearGradient>`;
const { width: b, height: h } = KADER, vlak = (id) => veel(b, h, `<defs>${id === "x" ? verloop("x", 1, 0, [[0, 0], [0.05, 0.1], [0.1, 0.45], [0.15, 1], [0.87, 1], [0.92, 0.45], [0.96, 0.12], [1, 0]]) : verloop("y", 0, 1, [[0, 0], [0.09, 0.4], [0.17, 1], [0.78, 1], [0.9, 0.4], [1, 0]])}</defs><rect width="${b}" height="${h}" fill="url(#${id})"/>`);
// Het licht op de muur achter de monitor is gedempt: de muur is half doorzichtig en neemt de achtergrond van de pagina aan.
// De monitor zelf en het bureau houden hun eigen helderheid. Omtrekken in de maten van de hele foto.
const MONITOR = "505,1352 530,1336 3066,1455 3092,1478 3120,3000 3096,3024 575,3210 540,3196";
const VOET = "1462,3130 2090,3090 2052,3482 2342,3606 2342,3644 1744,3708 1396,3572 1396,3524 1434,3516";
const muur = veel(b, h, `<defs><filter id="s" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="2.5"/></filter><filter id="z" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="60"/></filter></defs>
<rect width="${b}" height="${h}" fill="#fff" fill-opacity=".42"/><g transform="translate(${-KADER.left} ${-KADER.top})"><polygon points="-200,3680 3400,3330 3900,3420 3900,4800 -200,4800" fill="#fff" fill-opacity=".7" filter="url(#z)"/><g fill="#fff" filter="url(#s)"><polygon points="${MONITOR}"/><polygon points="${VOET}"/></g></g>`);
const af = await sharp(await sharp(foto).extract(KADER).ensureAlpha().png().toBuffer()).composite([{ input: vlak("x"), blend: "dest-in" }, { input: vlak("y"), blend: "dest-in" }, { input: muur, blend: "dest-in" }]).png().toBuffer();
for (const w of [800, 1400, 2200]) await sharp(af).resize(w).webp({ quality: 80, alphaQuality: 85 }).toFile(uit(`trijntje-${w}.webp`));
rmSync(tijdelijk, { recursive: true, force: true });
