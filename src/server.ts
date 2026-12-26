import "./lib/error-capture";

import { consumeLastCapturedError } from "./lib/error-capture";
import { renderErrorPage } from "./lib/error-page";
import { findRedirect } from "./config/redirects";
import { SITE_URL } from "./config/site";

type ServerEntry = {
  fetch: (
    request: Request,
    env: unknown,
    ctx: unknown,
  ) => Promise<Response> | Response;
};

let serverEntryPromise: Promise<ServerEntry> | undefined;

async function getServerEntry(): Promise<ServerEntry> {
  if (!serverEntryPromise) {
    serverEntryPromise = import("@tanstack/react-start/server-entry").then(
      (m) => (m.default ?? m) as ServerEntry,
    );
  }
  return serverEntryPromise;
}

// h3 swallows in-handler throws into a normal 500 Response with body
// {"unhandled":true,"message":"HTTPError"} — try/catch alone never fires for those.
async function normalizeCatastrophicSsrResponse(
  response: Response,
): Promise<Response> {
  if (response.status < 500) return response;
  const contentType = response.headers.get("content-type") ?? "";
  if (!contentType.includes("application/json")) return response;

  const body = await response.clone().text();
  if (!isH3SwallowedErrorBody(body)) return response;

  console.error(
    consumeLastCapturedError() ?? new Error(`h3 swallowed SSR error: ${body}`),
  );
  return new Response(renderErrorPage(), {
    status: 500,
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}

function isH3SwallowedErrorBody(body: string): boolean {
  try {
    const payload = JSON.parse(body) as {
      unhandled?: unknown;
      message?: unknown;
    };
    return payload.unhandled === true && payload.message === "HTTPError";
  } catch {
    return false;
  }
}

/**
 * Het portaal mag niet in een frame van een andere site staan: anders kan een
 * vreemde pagina het onzichtbaar laden en een ingelogde admin op "Versturen"
 * of "Verwijderen" laten klikken (clickjacking). Alleen de eigen site en de
 * Lovable-editor (die de preview in een frame toont) mogen het insluiten.
 * Geen X-Frame-Options: die kent geen lijst, en frame-ancestors gaat voor.
 */
const PORTAAL_FRAMES =
  "frame-ancestors 'self' https://lovable.dev https://*.lovable.dev";

/**
 * Publieke pagina's op het echte domein: niet insluitbaar door andere sites,
 * geen camera/microfoon/locatie, en een CSP die alleen rapporteert (blokkeert
 * niets) zodat we eerst zien wat er zou breken. Alleen op nieuwblik.com, zodat
 * de Lovable-preview (in een frame) blijft werken.
 */
const PUBLIEK_CSP_RAPPORT = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://static.cloudflareinsights.com https://challenges.cloudflare.com https://bzrcdn.openai.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://i.ytimg.com https://storage.googleapis.com https://pub-db1d62b400114ea6902679b432e6b4c7.r2.dev https://www.googletagmanager.com https://*.google-analytics.com https://bzr.openai.com",
  "connect-src 'self' https://rkpfgiaxumwdidpfkqpp.supabase.co wss://rkpfgiaxumwdidpfkqpp.supabase.co https://*.google-analytics.com https://www.googletagmanager.com https://cloudflareinsights.com https://bzr.openai.com https://bzrcdn.openai.com",
  "frame-src 'self' https://challenges.cloudflare.com https://www.youtube.com https://www.youtube-nocookie.com",
  "frame-ancestors 'self'",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ");

function beschermPortaal(request: Request, response: Response): Response {
  const url = new URL(request.url);
  const pad = url.pathname;
  if (!/^\/admin(\/|$)/.test(pad)) {
    // De linkpagina voor social hoort niet in zoekmachines.
    const linkpagina = pad === "/links";
    const echtDomein = /(^|\.)nieuwblik\.com$/.test(url.hostname);
    if (!echtDomein && !linkpagina) return response;
    const headers = new Headers(response.headers);
    if (linkpagina) headers.set("X-Robots-Tag", "noindex, nofollow");
    if (!echtDomein) return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
    headers.set("Content-Security-Policy", "frame-ancestors 'self'; object-src 'none'; base-uri 'self'");
    headers.set("Content-Security-Policy-Report-Only", PUBLIEK_CSP_RAPPORT);
    headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
    return new Response(response.body, {
      status: response.status,
      statusText: response.statusText,
      headers,
    });
  }
  const headers = new Headers(response.headers);
  headers.set("Content-Security-Policy", PORTAAL_FRAMES);
  headers.set("X-Robots-Tag", "noindex, nofollow");
  headers.set("Cache-Control", "no-store");
  headers.set("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  return new Response(response.body, {
    status: response.status,
    statusText: response.statusText,
    headers,
  });
}

// ------------------------------------------------------------------ randcache
// Elke pagina wordt bij elk bezoek opnieuw op de server gerenderd; dat kostte live
// 0,2 tot 1,5 seconde voor de eerste byte. De publieke pagina's zijn voor iedereen gelijk
// (geen gegevens per bezoeker op de server), dus bewaren we de HTML in de Cloudflare-cache
// van het datacenter. Een bewaarde pagina gaat meteen terug; is hij ouder dan VERS_SECONDEN,
// dan volgt op de achtergrond een nieuwe render (stale-while-revalidate). De sleutel bevat
// de build, zodat na publiceren nooit HTML met oude bestandsnamen wordt geserveerd.
// Buiten Cloudflare (dev, Node) bestaat caches.default niet en gebeurt er niets.
declare const __NIEUWBLIK_BOUW__: string | undefined;
const BOUW =
  typeof __NIEUWBLIK_BOUW__ === "string" ? __NIEUWBLIK_BOUW__ : "onbekend";
const VERS_SECONDEN = 300;
const BEWAAR_SECONDEN = 24 * 60 * 60;
/** Volgparameters veranderen de pagina niet; die tellen niet mee in de sleutel. */
const VOLGPARAMETERS =
  /^(utm_\w+|gclid|gbraid|wbraid|gad_source|gad_campaignid|fbclid|msclkid|_gl)$/;
const NIET_BEWAREN = /^\/(admin|api|afmelden|bedankt|_|cdn-cgi)(\/|-|$)/;

type Wachter = { waitUntil?: (p: Promise<unknown>) => void };
type RandCache = {
  match(r: Request): Promise<Response | undefined>;
  put(r: Request, a: Response): Promise<void>;
};

function randcache(): RandCache | undefined {
  return (globalThis as { caches?: { default?: RandCache } }).caches?.default;
}

/** De cachesleutel, of null als dit verzoek niet uit de cache mag komen. */
function cacheSleutel(request: Request): Request | null {
  if (request.method !== "GET" || request.headers.has("authorization"))
    return null;
  const url = new URL(request.url);
  if (NIET_BEWAREN.test(url.pathname)) return null;
  for (const naam of url.searchParams.keys())
    if (!VOLGPARAMETERS.test(naam)) return null;
  return new Request(`${url.origin}${url.pathname}?bouw=${BOUW}`, {
    method: "GET",
  });
}

function magBewaren(response: Response): boolean {
  return (
    response.status === 200 &&
    (response.headers.get("content-type") ?? "").includes("text/html") &&
    !response.headers.has("set-cookie")
  );
}

/** Kopie voor de cache: met tijdstempel, en houdbaar voor de Cloudflare-cache. */
function voorCache(response: Response): Response {
  const headers = new Headers(response.headers);
  headers.set("x-randcache-tijd", String(Date.now()));
  headers.set("x-randcache-cc", response.headers.get("cache-control") ?? "");
  headers.set("cache-control", `public, max-age=${BEWAAR_SECONDEN}`);
  return new Response(response.body, { status: response.status, headers });
}

/** Wat de bezoeker krijgt: de oorspronkelijke cache-control terug (de browser blijft verversen). */
function uitCache(response: Response, status: "HIT" | "STALE"): Response {
  const headers = new Headers(response.headers);
  headers.set(
    "cache-control",
    headers.get("x-randcache-cc") || "no-cache, must-revalidate, max-age=0",
  );
  headers.delete("x-randcache-cc");
  headers.delete("x-randcache-tijd");
  headers.set("x-randcache", status);
  return new Response(response.body, { status: response.status, headers });
}

export default {
  async fetch(request: Request, env: unknown, ctx: unknown) {
    const cache = randcache();
    const sleutel = cache ? cacheSleutel(request) : null;
    if (!cache || !sleutel) return verwerk(request, env, ctx);

    const wachter = ctx as Wachter | undefined;
    const ververs = async () => {
      const vers = await verwerk(request, env, ctx);
      if (magBewaren(vers)) await cache.put(sleutel, voorCache(vers.clone()));
      return vers;
    };

    try {
      const bewaard = await cache.match(sleutel);
      if (bewaard) {
        const leeftijd =
          (Date.now() - Number(bewaard.headers.get("x-randcache-tijd") ?? 0)) /
          1000;
        if (leeftijd <= VERS_SECONDEN) return uitCache(bewaard, "HIT");
        if (wachter?.waitUntil) {
          wachter.waitUntil(ververs().catch(() => undefined));
          return uitCache(bewaard, "STALE");
        }
      }
    } catch {
      // Cache niet beschikbaar: gewoon renderen.
    }

    const vers = await verwerk(request, env, ctx);
    if (magBewaren(vers)) {
      const opslaan = cache
        .put(sleutel, voorCache(vers.clone()))
        .catch(() => undefined);
      if (wachter?.waitUntil) wachter.waitUntil(opslaan);
      else await opslaan;
      const headers = new Headers(vers.headers);
      headers.set("x-randcache", "MISS");
      return new Response(vers.body, {
        status: vers.status,
        statusText: vers.statusText,
        headers,
      });
    }
    return vers;
  },
};

async function verwerk(
  request: Request,
  env: unknown,
  ctx: unknown,
): Promise<Response> {
  {
    // Permanente redirects vóór de router: zo krijgt een oud of opgeheven pad
    // een echte 301 in plaats van een gerenderde pagina.
    if (request.method === "GET" || request.method === "HEAD") {
      const url = new URL(request.url);
      // Interne bestanden nooit uitleveren.
      if (url.pathname === "/package.json") {
        return new Response("Not Found", { status: 404, headers: { "content-type": "text/plain" } });
      }
      const doel = findRedirect(url.pathname);
      if (doel) {
        return new Response(null, {
          status: 301,
          headers: { location: `${SITE_URL}${doel}${url.search}` },
        });
      }
      // Trailing slash: zelf een 301 naar het pad zonder, anders doet de
      // router het met een tijdelijke 307.
      if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
        const zonder = url.pathname.replace(/\/+$/, "");
        return new Response(null, {
          status: 301,
          headers: { location: `${SITE_URL}${zonder}${url.search}` },
        });
      }
    }

    try {
      const handler = await getServerEntry();
      const response = await handler.fetch(request, env, ctx);
      return beschermPortaal(
        request,
        await normalizeCatastrophicSsrResponse(response),
      );
    } catch (error) {
      console.error(error);
      return new Response(renderErrorPage(), {
        status: 500,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
  }
}
