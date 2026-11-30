const RAND = "hsl(var(--sw-rule) / 0.14)";

interface KlantQuoteProps {
  /** Letterlijk overgenomen tekst, zonder aanpassingen. */
  tekst: string;
  naam: string;
  /** Waar de quote vandaan komt. */
  bron?: string;
}

/**
 * Herbruikbaar quoteblok voor een echte klantreview. De tekst blijft letterlijk
 * zoals de klant hem schreef; zonder review in de data verschijnt het blok niet.
 */
export default function KlantQuote({
  tekst,
  naam,
  bron = "Google-review",
}: KlantQuoteProps) {
  return (
    <section className="border-t py-20 md:py-28" style={{ borderColor: RAND }}>
      <div className="container mx-auto px-6">
        <figure className="max-w-4xl">
          <blockquote className="text-2xl md:text-3xl font-display leading-snug text-[hsl(var(--sw-ink))]">
            <p>“{tekst}”</p>
          </blockquote>
          <figcaption className="mt-8 text-base">
            <span className="font-medium text-[hsl(var(--sw-ink))]">
              {naam}
            </span>
            <span style={{ color: "hsl(var(--sw-ink) / 0.6)" }}>, {bron}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
