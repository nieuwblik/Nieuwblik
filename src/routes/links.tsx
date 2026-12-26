import { createFileRoute } from "@tanstack/react-router";

import Links from "@/pages/Links";
import { buildHead } from "@/lib/seo";

/**
 * De linkpagina voor in onze social profielen. Staat bewust buiten _public: geen menu, footer, cookiemelding of zwevende
 * knoppen, alleen de links. Niet voor zoekmachines: noindex hier, X-Robots-Tag in src/server.ts en niet in de sitemap.
 */
export const Route = createFileRoute("/links")({
  head: () =>
    buildHead({
      title: "Nieuwblik | Links",
      description: "Websites, webshops & branding voor ondernemers in heel Nederland.",
      noIndex: true,
    }),
  component: Links,
});
