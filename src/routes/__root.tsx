import { LEVERTIJD } from "@/config/business";
import { PREVIEW } from "@/config/preview";
import { isNieuwePagina } from "@/config/rebrand";
import { SITE_URL } from "@/config/site";
import type { QueryClient } from "@tanstack/react-query";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  ClientOnly,
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  useRouter,
} from "@tanstack/react-router";
import type { ErrorComponentProps } from "@tanstack/react-router";
import { lazy, Suspense, useEffect, type ReactNode } from "react";

import ScrollToTop from "@/components/ScrollToTop";
import NotFound from "@/pages/NotFound";
import { reportLovableError } from "@/lib/lovable-error-reporting";
import appCss from "../styles.css?url";

// Meldingen verschijnen pas na een actie; ze hoeven niet in de hoofdbundel.
const Sonner = lazy(() => import("@/components/ui/sonner").then((m) => ({ default: m.Toaster })));

// Webfonts: @font-face staat in styles.css met font-display: optional. De
// latin-bestanden (de tekens die we echt gebruiken) worden hieronder vooraf
// geladen, zodat ze er bij de eerste weergave al zijn. Zijn ze dat op een
// trage verbinding toch niet, dan blijft de pagina bij de metriek-gelijke
// fallback in plaats van halverwege van lettertype te wisselen.
import cabinLatin from "../assets/fonts/cabin-latin.woff2?url";
import epilogueLatin from "../assets/fonts/epilogue-latin.woff2?url";

// Google Analytics, uitgesteld tot de browser niets te doen heeft.
//
// Uitgebreide Consent Mode: het script laadt voor iedereen, maar Consent Mode
// staat standaard op geweigerd. Zonder toestemming plaatst Google geen cookies en
// stuurt het alleen anonieme pings zonder identificatie, zodat Google Ads kan
// schatten hoeveel conversies het mist. Pas na "Accepteren" gaat de toestemming
// om (window.laadGoogle); de keuze staat in localStorage (zie src/lib/consent.ts).
// ads_data_redaction haalt advertentiegegevens uit de pings zolang ad_storage
// geweigerd is; url_passthrough geeft de klik-id via de URL door als er geen
// cookie mag zijn. De router voert dit script bij een routewissel opnieuw uit,
// vandaar de vlaggen: een tweede "default" mag een gegeven toestemming niet
// terugdraaien en het script laadt maar één keer.
//
// Niet in het portaal: daar zou het externe script op dezelfde origin draaien
// als de inlogsessie, en elke portaal-URL (met klant-id's) naar Google gaan.
// Binnenkomen op /admin laadt het dus niet; wie vanaf de site doorklikt naar
// het portaal, wordt daar niet gemeten (AdminBridge zet de ga-disable-vlag).
// Op /afmelden gaat de URL zonder het persoonlijke token mee.
const GA_SCRIPT = `
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
if (!window.gaStandaardGezet) {
  window.gaStandaardGezet = true;
  gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: 'denied' });
  gtag('set', 'ads_data_redaction', true);
  gtag('set', 'url_passthrough', true);
}
function laadScript() {
  if (window.gaLoaded) return;
  if (/^\\/admin(\\/|$)/.test(location.pathname)) return;
  window.gaLoaded = true;
  gtag('js', new Date());
  gtag('config', 'G-88JYD2S9FS', /^\\/afmelden/.test(location.pathname)
    ? { send_page_view: true, page_location: location.origin + location.pathname }
    : { send_page_view: true });
  var script = document.createElement('script');
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-88JYD2S9FS';
  script.async = true;
  document.head.appendChild(script);
}
// ChatGPT-advertenties (OpenAI Measurement Pixel): alleen na toestemming.
function laadOpenAI() {
  if (window.oaiqLoaded) return;
  if (/^\\/admin(\\/|$)/.test(location.pathname)) return;
  window.oaiqLoaded = true;
  if (!window.oaiq) {
    var q = function () { q.q.push(arguments); };
    q.q = [];
    window.oaiq = q;
  }
  window.oaiq('consent', true);
  window.oaiq('init', { pixelId: '1RRBVicTKHzrGxnuQMRe8B' });
  var js = document.createElement('script');
  js.async = true;
  js.src = 'https://bzrcdn.openai.com/sdk/oaiq.min.js';
  document.head.appendChild(js);
}
function geefToestemming() {
  laadOpenAI();
  gtag('consent', 'update', { ad_storage: 'granted', ad_user_data: 'granted', ad_personalization: 'granted', analytics_storage: 'granted' });
  laadScript();
}
window.laadGoogle = geefToestemming;
window.laadGoogleScript = laadScript;
function heeftToestemming() {
  try { return localStorage.getItem('cookieConsent') === 'accepted'; } catch (e) { return false; }
}
function start() {
  if (heeftToestemming()) geefToestemming();
  else laadScript();
}
function whenIdle() {
  if ('requestIdleCallback' in window) requestIdleCallback(start, { timeout: 5000 });
  else setTimeout(start, 2000);
}
if (!window.gaLoaded) {
  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle, { once: true });
}
`;

// Cloudflare Web Analytics: zonder cookies, dus geen toestemming nodig. Net als
// Google Analytics niet bij binnenkomen op het portaal, om dezelfde reden. De
// vlag voorkomt dat een routewissel het script een tweede keer toevoegt. Alleen op
// het echte domein: de token hoort bij nieuwblik.com, elders (localhost, de
// Lovable-preview) weigert Cloudflare de metingen met een CORS-fout.
const CF_SCRIPT = `
if (!window.cfBeaconGeladen && /(^|\\.)nieuwblik\\.com$/.test(location.hostname) && !/^\\/admin(\\/|$)/.test(location.pathname)) {
  window.cfBeaconGeladen = true;
  var cf = document.createElement('script');
  cf.type = 'module';
  cf.src = 'https://static.cloudflareinsights.com/beacon.min.js';
  cf.setAttribute('data-cf-beacon', '{"token": "7183c88752b946fab8effca02260338a"}');
  document.head.appendChild(cf);
}
`;

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1.0, minimum-scale=1.0" },
      { name: "theme-color", content: "#0f4c3a" },
      // Anders maakt Safari op de iPhone van het KvK-nummer een telefoonlink. Onze eigen nummers zijn gewone tel:-links.
      { name: "format-detection", content: "telephone=no" },
      { title: "Webdesign Bureau Enkhuizen | Websites & Webshops - Nieuwblik" },
      {
        name: "description",
        content:
          `Webdesign bureau in Enkhuizen, West-Friesland. Snelle websites en webshops op maat met SEO. Verbeter je online zichtbaarheid. Live in ${LEVERTIJD.standaard}!`,
      },
      { name: "author", content: "Nieuwblik" },
      {
        name: "robots",
        content: PREVIEW
          ? "noindex, nofollow"
          : "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1",
      },
      { name: "googlebot", content: PREVIEW ? "noindex, nofollow" : "index, follow" },
      { name: "google-site-verification", content: "rEXgT_nkNkrPYHa_iXNnG8zHse4wBfAq2BgJJ81JKMM" },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Nieuwblik" },
      { property: "og:locale", content: "nl_NL" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@justin_slok" },
      { name: "twitter:creator", content: "@justin_slok" },
    ],
    links: [
      { rel: "preload", href: epilogueLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "preload", href: cabinLatin, as: "font", type: "font/woff2", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: appCss },
      // Favicon uit de merkset (wit op groen verloop). ?v=2 omdat afbeeldingen een
      // jaar gecachet worden: zonder nieuw adres blijven browsers het oude icoon tonen.
      // Bewust geen site.webmanifest: dan zou die van het portaal (src/admin/pwa.ts) niet meer gelden.
      { rel: "icon", href: "/favicon.ico?v=2", sizes: "16x16 32x32 48x48" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg?v=2" },
      { rel: "icon", type: "image/png", sizes: "48x48", href: "/favicon-48x48.png?v=2" },
      { rel: "icon", type: "image/png", sizes: "32x32", href: "/favicon-32x32.png?v=2" },
      { rel: "apple-touch-icon", sizes: "180x180", href: "/apple-touch-icon.png?v=2" },
      { rel: "dns-prefetch", href: "https://www.googletagmanager.com" },
      { rel: "dns-prefetch", href: "https://i.ytimg.com" },
    ],
    scripts: PREVIEW
      ? []
      : [
          { children: GA_SCRIPT },
          { children: CF_SCRIPT },
        ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="nl" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  useEffect(() => {
    // ported from main.tsx — web-vitals-logging alleen in development
    if (import.meta.env.DEV) {
      void import("@/utils/performanceMonitor").then((m) => m.logWebVitals());
    }
    // ported from main.tsx — eigen (hand-geschreven) service worker, alleen
    // in productie. public/sw.js is bewust ongewijzigd gelaten.
    if (import.meta.env.PROD && !PREVIEW && "serviceWorker" in navigator) {
      const register = () => {
        navigator.serviceWorker.register("/sw.js").catch(() => {
          // no-op: SW is een extraatje; de site werkt ook zonder
        });
      };
      if (document.readyState === "complete") register();
      else window.addEventListener("load", register, { once: true });
    }
  }, []);

  // Preview: alleen de omgebouwde pagina's staan hier, de rest opent op de echte site.
  useEffect(() => {
    if (!PREVIEW) return;
    const opKlik = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a") : null;
      if (!link?.href) return;
      const url = new URL(link.href);
      if (url.origin !== location.origin || url.pathname === "/404" || isNieuwePagina(url.pathname)) return;
      e.preventDefault();
      e.stopPropagation();
      window.open(SITE_URL + url.pathname + url.search + url.hash, e.ctrlKey || e.metaKey || link.target === "_blank" ? "_blank" : "_self");
    };
    document.addEventListener("click", opKlik, true);
    return () => document.removeEventListener("click", opKlik, true);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <ClientOnly fallback={null}>
        <Suspense fallback={null}>
          <Sonner />
        </Suspense>
      </ClientOnly>
      <ScrollToTop />
      <Outlet />
    </QueryClientProvider>
  );
}

function NotFoundComponent() {
  return <NotFound />;
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  const router = useRouter();

  useEffect(() => {
    console.error(error);
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-6">
      <div className="max-w-md text-center">
        <h1 className="text-2xl font-bold text-foreground mb-3">
          Deze pagina kon niet laden
        </h1>
        <p className="text-muted-foreground mb-8">
          Er ging iets mis bij het laden van deze pagina. Probeer het opnieuw of
          ga terug naar de homepage.
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              void router.invalidate();
              reset();
            }}
            className="inline-flex items-center rounded-md bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Probeer opnieuw
          </button>
          <a
            href="/"
            className="inline-flex items-center rounded-md border border-border px-5 py-2.5 text-sm font-medium text-foreground hover:bg-muted"
          >
            Naar home
          </a>
        </div>
      </div>
    </div>
  );
}
