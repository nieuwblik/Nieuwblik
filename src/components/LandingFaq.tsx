import FAQSection from "@/components/FAQSection";
import { AnimatedButton } from "@/components/ui/animated-button";

/**
 * Vragen op de stads-, branche- en regiopagina's. De FAQPage-structured data zit in de @graph van de pagina (via SEOHead),
 * niet hier: anders stond hij dubbel.
 */
const LandingFaq = ({ h2, items }: { h2: string; items: { q: string; a: string }[] }) => (
  <FAQSection
    kop={h2}
    vragen={items.map((it) => ({ question: it.q, answer: it.a }))}
    actie={<AnimatedButton to="/gratis-website-analyse">Gratis website-analyse</AnimatedButton>}
  />
);

export default LandingFaq;
