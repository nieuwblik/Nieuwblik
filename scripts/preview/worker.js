/**
 * Worker voor preview.nieuwblik.com: serveert de pagina's in de nieuwe stijl en de 404 (/404) uit de rebrand-branch.
 * Alleen pagina's en onbekende adressen komen hier; bestaande bestanden levert Cloudflare
 * rechtstreeks, met noindex uit _headers (zie bouw.mjs). Het CSP laat niets naar buiten: geen
 * Google, geen Supabase, dus een test kan nooit als echte aanvraag of bezoek meetellen.
 */
const ECHT = "https://nieuwblik.com";
const CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  "font-src 'self' data:",
  "img-src 'self' data: blob: https://i.ytimg.com https://storage.googleapis.com https://pub-db1d62b400114ea6902679b432e6b4c7.r2.dev",
  "media-src 'self' blob: https://pub-db1d62b400114ea6902679b432e6b4c7.r2.dev",
  "connect-src 'self'",
  "worker-src 'self' blob:",
  "frame-src https://www.youtube.com https://www.youtube-nocookie.com",
  "frame-ancestors 'self'",
  "form-action 'none'",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ");

const metKoppen = (antwoord, extra = {}) => {
  const uit = new Response(antwoord.body, antwoord);
  for (const [k, v] of Object.entries({ "X-Robots-Tag": "noindex, nofollow", "X-Content-Type-Options": "nosniff", "Referrer-Policy": "strict-origin-when-cross-origin", ...extra })) uit.headers.set(k, v);
  return uit;
};

/**
 * Safari op de iPhone vraagt een video in stukken op en speelt hem niet als de server altijd het hele bestand stuurt. De
 * echte site kan dat; de opslag achter deze Worker niet, dus knippen we hier zelf.
 */
const inDelen = async (request, bestand) => {
  const vraag = /^bytes=(\d*)-(\d*)$/.exec(request.headers.get("Range") ?? "");
  const kop = new Headers(bestand.headers);
  kop.set("Accept-Ranges", "bytes");
  if (!vraag || (!vraag[1] && !vraag[2])) return new Response(bestand.body, { headers: kop });
  const alles = await bestand.arrayBuffer(), lang = alles.byteLength;
  const van = vraag[1] ? Number(vraag[1]) : Math.max(0, lang - Number(vraag[2]));
  const tot = vraag[1] && vraag[2] ? Math.min(Number(vraag[2]), lang - 1) : lang - 1;
  if (van > tot) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${lang}` } });
  kop.set("Content-Range", `bytes ${van}-${tot}/${lang}`);
  kop.set("Content-Length", String(tot - van + 1));
  return new Response(alles.slice(van, tot + 1), { status: 206, headers: kop });
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (request.method !== "GET" && request.method !== "HEAD") return metKoppen(new Response("Niet beschikbaar op de preview", { status: 405, headers: { Allow: "GET, HEAD" } }));
    // Crawlen mag: alleen dan ziet Google de noindex.
    if (url.pathname === "/robots.txt") return metKoppen(new Response("User-agent: *\nAllow: /\n", { headers: { "Content-Type": "text/plain; charset=utf-8" } }));

    // Een adres zonder extensie is een pagina; bouw.mjs zet elke omgebouwde pagina klaar als <adres>.html.
    const isPagina = !/\.[a-z0-9]+$/i.test(url.pathname) && !url.pathname.startsWith("/api/");
    const html = isPagina && (await env.ASSETS.fetch(new Request(new URL(url.pathname === "/" ? "/index.html" : `${url.pathname.replace(/\/+$/, "")}.html`, url), request)));
    if (html && html.status !== 404) {
      return metKoppen(url.pathname === "/404" ? new Response(html.body, { status: 404, headers: html.headers }) : html, { "Content-Security-Policy": CSP, "Cache-Control": "no-cache" });
    }
    if (isPagina) return metKoppen(new Response(null, { status: 302, headers: { Location: ECHT + url.pathname + url.search } }));
    const bestand = await env.ASSETS.fetch(request);
    if (bestand.ok && url.pathname.endsWith(".mp4")) return metKoppen(await inDelen(request, bestand), { "Cache-Control": "public, max-age=31536000, immutable" });
    if (bestand.status !== 404) {
      return metKoppen(bestand, url.pathname.startsWith("/assets/") ? { "Cache-Control": "public, max-age=31536000, immutable" } : {});
    }
    // Een pagina die hier (nog) niet staat gaat hierboven naar de echte site. Ontbrekende bestanden blijven 404.
    return metKoppen(bestand, { "Cache-Control": "no-store" });
  },
};
