import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import SEOHead from "@/components/SEOHead";
import { AnimatedButton } from "@/components/ui/animated-button";
import justinImage from "@/assets/home/justin-bedankt.webp";
import "@/components/nieuw/analyse.css";

const ThankYou = () => (
  <PaginaNieuw>
    <SEOHead
      title="Bedankt voor je Aanvraag | Nieuwblik Enkhuizen"
      description="Bedankt voor je projectaanvraag! We nemen binnen 24 uur contact met je op. Nieuwblik webdesign bureau Enkhuizen."
      keywords="bedankt, aanvraag verstuurd, Nieuwblik Enkhuizen, website project"
      noIndex={true}
      includeOrganizationSchema={false}
    />
    <PaginaKop
      className="hp-kop--bedankt"
      titel="Bedankt! We gaan er zo snel mogelijk naar"
      woord="kijken!"
      intro="We hebben je project briefing ontvangen en nemen binnen 24 uur contact met je op."
      golf
      beeld={<img src={justinImage} alt="Justin Slok" width="960" height="838" loading="eager" className="hp-bedankt" />}
    >
      <div className="hn-acties">
        <AnimatedButton to="/portfolio">Bekijk Portfolio</AnimatedButton>
        <AnimatedButton to="/" variant="outline">
          Terug naar Home
        </AnimatedButton>
      </div>
    </PaginaKop>
  </PaginaNieuw>
);

export default ThankYou;
