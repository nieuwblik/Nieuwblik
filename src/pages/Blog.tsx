import { SITE_URL } from "@/config/site";
import { useState } from "react";
import Breadcrumb from "@/components/Breadcrumb";
import SEOHead from "@/components/SEOHead";
import { splitsKop } from "@/components/LandingHero";
import Pijl from "@/components/home/Pijl";
import Samenwerken from "@/components/home/Samenwerken";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Link } from "@/lib/router-compat";
import { blogPosts } from "@/data/blogPosts";
import { blogCategories, type BlogCategory } from "@/data/blogCategories";
import "@/components/nieuw/portfolio.css";
import "@/components/nieuw/blog.css";

const ALLES = "Alle artikelen";

const Blog = () => {
  const [category, setCategory] = useState<BlogCategory | typeof ALLES>(ALLES);
  const visiblePosts = category === ALLES ? blogPosts : blogPosts.filter((post) => post.category === category);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Nieuwblik Blog",
    description: "Waardevolle artikelen over webdesign, SEO, conversie optimalisatie en digitale marketing.",
    url: `${SITE_URL}/blog`,
  };

  return (
    <PaginaNieuw>
      <SEOHead
        title="Blog | SEO & Webdesign Tips - Nieuwblik Enkhuizen"
        description="Lees onze blog over SEO, webdesign en online zichtbaarheid. Praktische tips van ons webdesign bureau in West-Friesland. Verbeter je website vandaag."
        keywords="webdesign blog, SEO tips Enkhuizen, conversie optimalisatie, online zichtbaarheid, webdesign West-Friesland, website tips"
        canonicalUrl={`${SITE_URL}/blog`}
        structuredData={structuredData}
        breadcrumbs={[
          { name: "Home", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` }
        ]}
      />

      <PaginaKop
        {...splitsKop("Inzichten voor digitale groei")}
        intro="Waardevolle tips, strategieën en inzichten om jouw digitale aanwezigheid naar een hoger niveau te tillen."
      >
        <Breadcrumb items={[{ label: "Blog", path: "/blog" }]} />
      </PaginaKop>

      <LichteSectie className="nb-overzicht">
        <div className="hp-filter" role="group" aria-label="Blogcategorieën">
          {([ALLES, ...blogCategories] as const).map((label) => (
            <button key={label} type="button" aria-pressed={category === label} onClick={() => setCategory(label)}>
              {label}{" "}
              <span className="nb-aantal">
                {label === ALLES ? blogPosts.length : blogPosts.filter((post) => post.category === label).length}
              </span>
            </button>
          ))}
        </div>
        <p className="sr-only" role="status" aria-live="polite">{visiblePosts.length} artikelen in {category.toLowerCase()}</p>

        {/* Het nieuwste artikel staat groot bovenaan; na het kiezen van een categorie is alles even groot. */}
        <ul key={category} className="nb-raster" data-uitgelicht={category === ALLES ? "" : undefined}>
          {visiblePosts.map((post, index) => (
            <li key={post.slug}>
              <Link to={`/blog/${post.slug}`} className="nb-kaart">
                {post.image && (
                  <img
                    src={post.image}
                    alt={post.imageAlt ?? post.title.nl}
                    width={post.imageWidth}
                    height={post.imageHeight}
                    loading={index < 3 ? "eager" : "lazy"}
                    decoding="async"
                  />
                )}
                <div className="nb-kaart__tekst">
                  <h2>{post.title.nl}</h2>
                  <p className="nb-meta">
                    <span>{post.category}</span>
                    <time dateTime={post.date}>
                      {new Date(post.date).toLocaleDateString("nl-NL", { year: "numeric", month: "short", day: "numeric" })}
                    </time>
                    <span>{post.readingTime} min</span>
                  </p>
                  <p className="hp-zacht">{post.excerpt.nl}</p>
                  <p className="nb-meer">
                    Lees meer
                    <Pijl />
                  </p>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="hl-paneel nb-oproep">
          <SectieKop
            titel="Klaar om je digitale aanwezigheid te transformeren?"
            intro="Ontdek hoe we jouw website kunnen optimaliseren voor meer conversies, betere rankings en meetbare groei."
            actie={<AnimatedButton to="/contact">Start je project vandaag</AnimatedButton>}
          />
        </div>
      </LichteSectie>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default Blog;
