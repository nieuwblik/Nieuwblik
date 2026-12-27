import { createFileRoute } from "@tanstack/react-router";

import Index from "@/pages/Index";
import { buildHead } from "@/lib/seo";
import { companyInfo } from "@/config/company";

export const Route = createFileRoute("/_public/")({
  // Alleen wat de vier artikelkaarten tonen. Importeert de sectie blogPosts zelf,
  // dan komt de volledige tekst van alle artikelen mee naar de homepage.
  loader: async () => {
    const { blogPosts } = await import("@/data/blogPosts");
    return {
      artikelen: blogPosts
        .slice(0, 4)
        .map(({ slug, title, excerpt, date, readingTime, image }) => ({
          slug,
          title,
          excerpt,
          date,
          readingTime,
          image,
        })),
    };
  },
  head: () => {
    return buildHead({
      title: "Webdesign Bureau Enkhuizen | Websites & Webshops - Nieuwblik",
      description: companyInfo.description,
      // Met slash: dat is de URL die de homepage echt serveert en die in de sitemap staat.
      canonical: `${companyInfo.url}/`,
      // De eigen voorbeeldafbeelding van de site: Justin en Job met de nieuwe stijl.
      ogImage: `${companyInfo.url}/og-image-v2.jpg`,
      ogImageWidth: 1200,
      ogImageHeight: 630,
    });
  },
  component: Index,
});
