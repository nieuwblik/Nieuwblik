import { Link } from "@/lib/router-compat";
import { blogPosts, type BlogPost } from "@/data/blogPosts";
import Pijl from "@/components/home/Pijl";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import "@/components/nieuw/blog.css";

/*
 * Drie verwante artikelen onder een blogpost. Zonder dit blok waren de meeste
 * artikelen alleen via /blog bereikbaar: weinig interne links, dus minder
 * gewicht in Google. Keuze op overlap in zoekwoorden en titel; bij gelijke
 * score het artikel met de dichtstbijzijnde datum.
 */

const STOPWOORDEN = new Set([
  "de",
  "het",
  "een",
  "en",
  "van",
  "voor",
  "met",
  "je",
  "jouw",
  "in",
  "op",
  "te",
  "is",
  "wat",
  "hoe",
  "naar",
  "bij",
  "die",
  "dat",
  "nieuwblik",
  "website",
  "websites",
]);

const woorden = (p: BlogPost) =>
  new Set(
    `${p.seoKeywords ?? ""} ${p.title.nl}`
      .toLowerCase()
      .split(/[^a-z0-9à-ÿ]+/)
      .filter((w) => w.length > 2 && !STOPWOORDEN.has(w)),
  );

const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("nl-NL", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

function kiesGerelateerd(slug: string, aantal = 3): BlogPost[] {
  const huidig = blogPosts.find((p) => p.slug === slug);
  if (!huidig) return [];
  const eigen = woorden(huidig);
  const tijd = new Date(huidig.date).getTime();
  return blogPosts
    .filter((p) => p.slug !== slug)
    .map((p) => {
      let overlap = 0;
      woorden(p).forEach((w) => eigen.has(w) && overlap++);
      return {
        p,
        overlap,
        afstand: Math.abs(new Date(p.date).getTime() - tijd),
      };
    })
    .sort((a, b) => b.overlap - a.overlap || a.afstand - b.afstand)
    .slice(0, aantal)
    .map((x) => x.p);
}

export default function GerelateerdeArtikelen({ slug }: { slug: string }) {
  const posts = kiesGerelateerd(slug);
  if (!posts.length) return null;
  return (
    <LichteSectie>
      <SectieKop titel="Meer artikelen" />
      <ul className="nb-verder">
        {posts.map((post) => (
          <li key={post.slug}>
            <Link to={`/blog/${post.slug}`}>
              <h3>{post.title.nl}</h3>
              <span className="nb-meta">
                <time dateTime={post.date}>{fmtDate(post.date)}</time>
                <span>{post.readingTime} min</span>
              </span>
              <Pijl />
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/blog" className="nb-terug">
        <Pijl />
        Terug naar Blog
      </Link>
    </LichteSectie>
  );
}
