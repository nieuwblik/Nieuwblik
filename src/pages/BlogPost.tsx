import { SITE_URL } from "@/config/site";
import { Fragment, memo, useEffect, useId, useMemo, useRef, useState, type JSX, type MouseEvent } from "react";
import { createPortal, flushSync } from "react-dom";
import DOMPurify from "dompurify";
import { Plus } from "lucide-react";
import { useParams, Navigate } from "@/lib/router-compat";
import GerelateerdeArtikelen from "@/components/GerelateerdeArtikelen";
import Breadcrumb from "@/components/Breadcrumb";
import SEOHead from "@/components/SEOHead";
import { splitsKop } from "@/components/LandingHero";
import Samenwerken from "@/components/home/Samenwerken";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie } from "@/components/nieuw/Sectie";
import { AnimatedButton } from "@/components/ui/animated-button";
import { blogPosts } from "@/data/blogPosts";
import { blogTitel } from "@/lib/blogTitel";
import { laatstGewijzigd } from "@/lib/lastmod";
import justinImg from "@/assets/justin-slok.webp";
import "@/components/nieuw/blog.css";

interface TocItem {
  id: string;
  text: string;
  level: number;
}

/**
 * Anker-id voor een kop. Accenten eerst terug naar de gewone letter, anders
 * werd "Eén ding niet doen" tot "e-n-ding-niet-doen", en geen losse streepjes
 * aan begin of eind ("geldt-het-voor-jou-").
 */
const koppelId = (text: string) =>
  text
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");

/**
 * Knipt de tekst van een artikel in blokken: om te beginnen de codeblokken (daar kunnen lege regels in staan), daarna is elke
 * lege regel een nieuw blok.
 */
const knipBlokken = (content: string) =>
  content.split(/^```[^\n]*\n([\s\S]*?)^```[ \t]*$/m).flatMap((deel, i) =>
    i % 2 === 1
      ? [{ code: true, tekst: deel.trimEnd() }]
      : deel
          .trim()
          .split("\n\n")
          .filter(Boolean)
          .map((tekst) => ({ code: false, tekst })),
  );

/** De koppen van een artikel voor de inhoudsopgave, met hetzelfde anker als de kop zelf. */
const leesKoppen = (content: string): TocItem[] =>
  knipBlokken(content).flatMap(({ code, tekst }) => {
    const kop = code ? null : tekst.match(/^(##|###) ([\s\S]*)$/);
    return kop ? [{ id: koppelId(kop[2]!), text: kop[2]!.split("\n")[0]!.trim(), level: kop[1]!.length }] : [];
  });

/** Vloeiend naar een kop; wie minder beweging wil, springt er direct heen. */
const naarKop = (id: string) => {
  const rustig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.getElementById(id)?.scrollIntoView({ behavior: rustig ? "instant" : "smooth" });
};

/** Breed: blijft links naast de tekst staan. Smal: een uitklapbare regel boven het artikel. */
const Inhoudsopgave = ({ items }: { items: TocItem[] }) => {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [actief, setActief] = useState("");
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const volg = () => {
      let huidig = "";
      document.querySelectorAll(".nb-tekst :is(h2, h3)[id]").forEach((kop) => {
        if (kop.getBoundingClientRect().top <= 120) huidig = kop.id;
      });
      setActief(huidig);
    };
    window.addEventListener("scroll", volg, { passive: true });
    volg();
    return () => window.removeEventListener("scroll", volg);
  }, [items]);

  // Een lange inhoudsopgave schuift zelf mee, zodat de huidige kop in beeld blijft.
  useEffect(() => {
    const vak = nav.current;
    const link = vak?.querySelector<HTMLElement>("[aria-current]");
    if (!vak || !link || vak.scrollHeight <= vak.clientHeight) return;
    vak.scrollTop = link.offsetTop - vak.clientHeight / 2;
  }, [actief]);

  const klik = (e: MouseEvent, doel: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    // Eerst dicht, dan pas scrollen: anders verschuift de kop nog terwijl de pagina ernaartoe loopt.
    flushSync(() => setOpen(false));
    naarKop(doel);
  };

  return (
    <nav ref={nav} className="nb-inhoud" aria-labelledby={`${id}kop`} data-open={open ? "" : undefined}>
      <h2 id={`${id}kop`}>Inhoudsopgave</h2>
      <button type="button" aria-expanded={open} aria-controls={`${id}lijst`} aria-labelledby={`${id}kop`} onClick={() => setOpen(!open)}>
        <Plus aria-hidden="true" />
      </button>
      <ul id={`${id}lijst`}>
        {items.map((item, i) => (
          <li key={i} data-niveau={item.level}>
            <a href={`#${item.id}`} aria-current={actief === item.id ? "true" : undefined} onClick={(e) => klik(e, item.id)}>
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

/** Dunne leesbalk bovenaan het scherm. In een portal, zodat geen getransformeerde voorouder position: fixed verlegt. */
const Leesbalk = () => {
  const balk = useRef<HTMLDivElement>(null);
  // Portals pas na hydration renderen: de server rendert ze niet, en een
  // verschil tijdens de eerste client-render geeft een hydration-mismatch.
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const volg = () => {
      const hoogte = document.documentElement.scrollHeight - window.innerHeight;
      if (balk.current) balk.current.style.transform = `scaleX(${hoogte > 0 ? Math.min(window.scrollY / hoogte, 1) : 0})`;
    };
    window.addEventListener("scroll", volg, { passive: true });
    volg();
    return () => window.removeEventListener("scroll", volg);
  }, [mounted]);

  return mounted ? createPortal(<div ref={balk} className="nb-leesbalk" aria-hidden="true" />, document.body) : null;
};

// [tekst](/pad "stil"): een interne link die eruitziet als gewone tekst.
const leesLink = (doel: string) => {
  const stil = / "stil"$/.test(doel);
  return { href: stil ? doel.replace(/ "stil"$/, "") : doel, className: stil ? "stille-link" : undefined };
};

const formatInlineMarkdown = (text: string): (string | JSX.Element)[] => {
  // Process markdown: **bold**, *italic*, [links](url)
  const regex = /(\*\*(.+?)\*\*)|(\*(.+?)\*)|(\[([^\]]+)\]\(([^)]+)\))/g;
  const parts: (string | JSX.Element)[] = [];
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    if (match[1]) {
      // **bold**
      parts.push(<strong key={match.index}>{match[2]}</strong>);
    } else if (match[3]) {
      // *italic*
      parts.push(<em key={match.index}>{match[4]}</em>);
    } else if (match[5]) {
      // [link](url)
      const { href, className } = leesLink(match[7] ?? "");
      // Interne links en ankers in hetzelfde tabblad; alleen externe bronnen
      // openen apart.
      const isAnchor = href.startsWith('#') || href.startsWith('/');
      parts.push(
        <a
          key={match.index}
          href={href}
          {...(!isAnchor ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className={className}
        >
          {match[6]}
        </a>
      );
    }
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts.length > 0 ? parts : [text];
};

/** Tekst van een alinea: alleen links; het vet is er dan al uit. */
const formatParagraphText = (text: string) => {
  const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
  const parts: (string | JSX.Element)[] = [];
  let lastIndex = 0;
  let match;

  while ((match = linkRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const { href, className } = leesLink(match[2] ?? "");
    parts.push(
      <a
        key={match.index}
        href={href}
        {...(/^[/#]/.test(href) ? {} : { target: "_blank", rel: "noopener noreferrer" })}
        className={className}
      >
        {match[1]}
      </a>
    );
    lastIndex = match.index + match[0].length;
  }
  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
};

const vet = (tekst: string) => tekst.split("**").map((deel, i) => (i % 2 === 1 ? <strong key={i}>{deel}</strong> : deel));

/** Eén blok uit de artikeltekst naar HTML. */
const formatBlok = (section: string, index: number): JSX.Element => {
  // Main title (H1)
  if (section.startsWith("# ")) return <h1 key={index}>{section.replace("# ", "")}</h1>;

  // H2 with anchor
  if (section.startsWith("## ")) {
    const text = section.replace("## ", "");
    return <h2 key={index} id={koppelId(text)}>{text}</h2>;
  }

  // H3 with anchor. In een paar artikelen staat de tekst direct onder de kop, zonder lege regel. Die hoort bij de kop (en bij
  // het anker), maar krijgt hier wel de maat van gewone tekst.
  if (section.startsWith("### ")) {
    const text = section.replace("### ", "");
    const [kop = "", ...rest] = text.split("\n");
    return (
      <h3 key={index} id={koppelId(text)}>
        {kop}
        {rest.length > 0 && (
          <>
            {" "}
            <span className="nb-onderkop">{formatInlineMarkdown(rest.join("\n"))}</span>
          </>
        )}
      </h3>
    );
  }

  // Blockquote, ook over meer regels
  if (section.startsWith("> ")) {
    return <blockquote key={index}>{formatInlineMarkdown(section.replace(/^> ?/gm, ""))}</blockquote>;
  }

  // Markdown table
  if (section.includes("|") && section.includes("---")) {
    const lines = section.split("\n").filter((line) => line.trim());
    if (lines.length >= 2) {
      const cellen = (line: string) => line.split("|").map((c) => c.trim()).filter((c) => c);
      const headers = cellen(lines[0] ?? "");
      return (
        <div key={index} className="nb-tabel" data-kolommen={headers.length}>
          <table>
            <thead>
              <tr>
                {headers.map((header, i) => (
                  <th key={i} scope="col">{header.replace(/\*\*/g, "")}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {lines.slice(2).map((line, i) => (
                <tr key={i}>
                  {cellen(line).map((cell, j) => (
                    <td key={j}>{formatInlineMarkdown(cell)}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    }
  }

  // Numbered list
  if (section.match(/^\d+\.\s/m)) {
    return (
      <ol key={index}>
        {section
          .split("\n")
          .filter((line) => line.match(/^\d+\.\s/))
          .map((item, i) => (
            <li key={i}>{vet(item.replace(/^\d+\.\s/, ""))}</li>
          ))}
      </ol>
    );
  }

  // Unordered list. Regels die zonder lege regel boven de punten staan ("**Kenmerken:**") worden een alinea; die vielen eerder weg.
  if (section.includes("\n- ") || section.startsWith("- ")) {
    const regels = section.split("\n").filter((line) => line.trim());
    const eerste = regels.findIndex((line) => line.startsWith("- "));
    const boven = regels.slice(0, eerste);
    return (
      <Fragment key={index}>
        {boven.length > 0 && <p className="nb-boven-lijst">{formatInlineMarkdown(boven.join("\n"))}</p>}
        <ul>
          {regels
            .slice(eerste)
            .filter((line) => line.startsWith("- "))
            .map((item, i) => (
              <li key={i}>{formatInlineMarkdown(item.replace("- ", ""))}</li>
            ))}
        </ul>
      </Fragment>
    );
  }

  // Inline code
  if (section.startsWith("`") && section.endsWith("`")) {
    return (
      <pre key={index}>
        <code>{section.replace(/`/g, "").trim()}</code>
      </pre>
    );
  }

  // Emoji bullets
  if (section.match(/^[❌✅]/m)) {
    return (
      <ul key={index} className="nb-tekens">
        {section.split("\n").map((line, i) => (
          <li key={i}>
            <span>{line.charAt(0)}</span>
            <span>{vet(line.slice(2))}</span>
          </li>
        ))}
      </ul>
    );
  }

  // HTML content (sanitized in de browser). Op de server heeft DOMPurify
  // geen window en bestaat sanitize niet; de bloginhoud komt uit onze
  // eigen repo (src/data/blogPosts.ts), dus server-side is de bron al
  // vertrouwd. De browser sanitised alsnog bij hydration.
  if (section.includes('<div') || section.includes('<a')) {
    const sanitized = typeof window === "undefined"
      ? section
      : DOMPurify.sanitize(section, {
          ALLOWED_TAGS: ['div', 'a', 'svg', 'path', 'g', 'defs', 'clipPath', 'rect'],
          ALLOWED_ATTR: ['href', 'target', 'rel', 'style', 'class', 'width', 'height', 'viewBox', 'fill', 'xmlns', 'd', 'clip-path', 'id'],
        });
    return (
      <div
        key={index}
        dangerouslySetInnerHTML={{ __html: sanitized }}
        className="nb-html"
      />
    );
  }

  // Horizontal rule
  if (section === "---") return <hr key={index} />;

  // Markdown image: ![alt](src)
  const imageMatch = section.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
  if (imageMatch) {
    return (
      <figure key={index}>
        <img src={imageMatch[2]} alt={imageMatch[1]} loading="lazy" decoding="async" />
        {imageMatch[1] && <figcaption>{imageMatch[1]}</figcaption>}
      </figure>
    );
  }

  // Regular paragraph with bold and link support
  return (
    <p key={index}>
      {section.split("**").map((part, i) =>
        i % 2 === 1 ? <strong key={i}>{formatParagraphText(part)}</strong> : <span key={i}>{formatParagraphText(part)}</span>,
      )}
    </p>
  );
};

const ArtikelTekst = memo(({ content }: { content: string }) => (
  <>
    {knipBlokken(content).map(({ code, tekst }, i) =>
      code ? (
        <pre key={i}>
          <code>{tekst}</code>
        </pre>
      ) : (
        formatBlok(tekst, i)
      ),
    )}
  </>
));
ArtikelTekst.displayName = "ArtikelTekst";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = blogPosts.find(p => p.slug === slug);
  const koppen = useMemo(() => leesKoppen(post?.content.nl ?? ""), [post]);

  const structuredData = post ? {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.seoTitle || post.title.nl,
    "description": post.excerpt.nl,
    // Absoluut: een relatief pad als /assets/x.webp wordt door Google niet
    // als afbeelding van het artikel herkend.
    "image": post.image
      ? (post.image.startsWith('http') ? post.image : `${SITE_URL}${post.image}`)
      : `${SITE_URL}/og-image.webp`,
    "inLanguage": "nl-NL",
    ...(post.seoKeywords ? { "keywords": post.seoKeywords } : {}),
    "datePublished": post.date,
    // Zelfde bron als de lastmod in de sitemap.
    "dateModified": laatstGewijzigd(`/blog/${post.slug}`, post.date),
    "author": {
      "@type": "Person",
      "name": "Justin Slok",
      "url": `${SITE_URL}/over-ons`
    },
    "publisher": {
      "@type": "Organization",
      "name": "Nieuwblik",
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_URL}/logo.png`
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${SITE_URL}/blog/${slug}`
    }
  } : null;

  if (!post) {
    return <Navigate to="/blog" replace />;
  }

  const overMerk = slug === "brand-storytelling-van-pixel-tot-voordeur";

  return (
    <PaginaNieuw>
      <SEOHead
        title={blogTitel(post)}
        description={post.excerpt.nl}
        keywords={post.seoKeywords || "webdesign, SEO, conversie, digitale marketing, website optimalisatie"}
        canonicalUrl={`${SITE_URL}/blog/${slug}`}
        ogImage={post.image ? (typeof post.image === 'string' && post.image.startsWith('http') ? post.image : `${SITE_URL}${post.image}`) : `${SITE_URL}/og-image.webp`}
        ogType="article"
        articlePublishedTime={post.date}
        articleModifiedTime={laatstGewijzigd(`/blog/${post.slug}`, post.date)}
        articleAuthor="Justin Slok"
        {...(structuredData ? { structuredData } : {})}
        breadcrumbs={[
          { name: "Home", url: SITE_URL },
          { name: "Blog", url: `${SITE_URL}/blog` },
          { name: post.title.nl, url: `${SITE_URL}/blog/${slug}` }
        ]}
      />

      <PaginaKop {...splitsKop(post.title.nl)} intro={post.excerpt.nl} className="hl-hero hl-hero--lang nb-kop">
        <p className="nb-meta">
          <span>{post.category}</span>
          <time dateTime={post.date}>
            {new Date(post.date).toLocaleDateString("nl-NL", { year: "numeric", month: "long", day: "numeric" })}
          </time>
          <span>{post.readingTime} min leestijd</span>
        </p>
        <Breadcrumb
          items={[
            { label: "Blog", path: "/blog" },
            { label: post.title.nl, path: `/blog/${slug}` },
          ]}
        />
      </PaginaKop>

      <Leesbalk />

      <LichteSectie className="nb-artikel">
        <div className="nb-kolommen">
          <Inhoudsopgave key={post.slug} items={koppen} />

          <article>
            {post.image && !post.omslagStaatInTekst && (
              <img
                src={post.image}
                alt={post.imageAlt ?? post.title.nl}
                width={post.imageWidth}
                height={post.imageHeight}
                className="nb-omslag"
                loading="eager"
              />
            )}

            <div className="nb-tekst">
              <ArtikelTekst content={post.content.nl} />
            </div>

            <div className="hl-paneel nb-tussen">
              <h3>{overMerk ? "Klaar om jouw merk tastbaar te maken?" : "Klaar om jouw website naar het volgende level te tillen?"}</h3>
              <p className="hp-zacht">
                {overMerk
                  ? "Van je eerste pixel tot aan de voordeur - wij helpen je een consistente merkbeleving te creëren die indruk maakt."
                  : "Ontdek hoe we jouw online aanwezigheid transformeren met een website die écht resultaat oplevert."}
              </p>
              <AnimatedButton to="/contact">Start je Project Vandaag</AnimatedButton>
            </div>

            <div className="nb-samenvatting">
              <p>
                <strong>Samenvatting</strong>
              </p>
              <p className="hp-zacht">{post.excerpt.nl}</p>
            </div>

            <div className="nb-auteur">
              <img src={justinImg} alt="Justin Slok - Oprichter Nieuwblik" loading="lazy" decoding="async" width="64" height="64" />
              <div>
                <p>
                  <strong>Justin Slok</strong>
                </p>
                <p className="hp-zacht">Nieuwblik.com</p>
              </div>
            </div>
          </article>

          <aside className="nb-contact">
            <div className="nb-auteur">
              <img src={justinImg} alt="Justin Slok - Nieuwblik" loading="lazy" width="64" height="64" />
              <div>
                <h3>Geïnspireerd?</h3>
                <p className="hp-zacht">Justin Slok</p>
              </div>
            </div>
            <p className="hp-zacht">
              {overMerk
                ? "Heb je ideeën gekregen voor je branding? Laten we samen een merkbeleving creëren die van pixel tot voordeur consistent is."
                : "Heb je ideeën gekregen voor je eigen project? Laten we samen iets moois bouwen dat jouw merk laat schitteren."}
            </p>
            <div className="nb-contact__knoppen">
              <AnimatedButton to="/contact">Start je project</AnimatedButton>
              <AnimatedButton href="https://wa.me/31646253607" variant="outline">WhatsApp</AnimatedButton>
              <AnimatedButton href="tel:+31646253607" variant="outline">+31 6 46 25 36 07</AnimatedButton>
            </div>
          </aside>
        </div>
      </LichteSectie>

      <GerelateerdeArtikelen slug={post.slug} />

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default BlogPost;
