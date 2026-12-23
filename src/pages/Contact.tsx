import { SITE_URL } from "@/config/site";
import { companyInfo } from "@/config/company";
import { googleReviews } from "@/data/googleReviews";
import { Link } from "@/lib/router-compat";
import SEOHead from "@/components/SEOHead";
import ContactForm from "@/components/ContactForm";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { useDarkNavSection } from "@/components/TabNav";
import "@/components/nieuw/contact.css";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "name": "Contact - Nieuwblik",
  "description": "Neem contact op met Nieuwblik voor jouw digitale project. Wij staan klaar om je te helpen!",
  "url": `${SITE_URL}/contact`
};

/** Eén korte review die over het contact zelf gaat. */
const REVIEW = googleReviews.find((r) => r.naam === "Nancy van Ham");

const Contact = () => {
  const onder = useDarkNavSection<HTMLElement>();
  return (
    <PaginaNieuw>
      <SEOHead
        title="Contact | Nieuwblik, webdesign in Enkhuizen"
        description="Neem contact op met Nieuwblik in Enkhuizen. Website of webshop laten maken? Bel, WhatsApp of vul het formulier in. Reactie binnen 24 uur gegarandeerd."
        keywords="contact webdesign Enkhuizen, offerte website, website laten maken West-Friesland, webdesign bureau contact"
        canonicalUrl={`${SITE_URL}/contact`}
        structuredData={structuredData}
        breadcrumbs={[
          { name: "Home", url: SITE_URL },
          { name: "Contact", url: `${SITE_URL}/contact` }
        ]}
      />

      <PaginaKop
        className="hp-kop--contact"
        titel="Vertel ons wat je wilt"
        woord="laten maken."
        intro="Wij nemen binnen 24 uur contact op voor een persoonlijk gesprek."
        beeld={
          <div className="hp-formvak">
            <h2 className="sr-only">Project briefing formulier</h2>
            <ContactForm />
          </div>
        }
      >
        <div className="hp-direct">
          <h2>Liever direct contact?</h2>
          <p>Geen zin in een formulier? Bel of app ons direct voor een persoonlijk gesprek.</p>
          <div className="hn-acties">
            <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="hn-cta">
              <span>Stuur een appje</span>
            </a>
            <a href={`tel:${companyInfo.phone.replace(/\s/g, "")}`} className="hn-cta hn-cta--lijn">
              <span>Bel {companyInfo.phone}</span>
            </a>
          </div>
          <p className="hp-direct__tijd">Beschikbaar ma-vr van 7:30 tot 18:00 uur</p>
        </div>
      </PaginaKop>

      <section ref={onder} className="hn-sectie hp-onder">
        <div className="container">
          {REVIEW && (
            <figure>
              <blockquote>
                <p>"{REVIEW.tekst}"</p>
              </blockquote>
              <figcaption>{REVIEW.naam}, Google-review</figcaption>
            </figure>
          )}
          <p>
            Weet je nog niet precies wat je nodig hebt?{" "}
            <Link to="/projectbriefing" className="hp-link">
              Maak gratis je projectbriefing
            </Link>{" "}
            en zie direct welke diensten en prijzen bij jou passen.
          </p>
        </div>
      </section>
    </PaginaNieuw>
  );
};

export default Contact;
