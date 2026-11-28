import { REVIEWS } from "@/config/business";
import { faqPage } from "@/lib/structured-data";
import { algemeneFaqParen } from "@/data/algemeneFaq";
import { SITE_URL } from "@/config/site";
import { lazy, Suspense } from "react";
import { Link } from "@/lib/router-compat";
import Footer from "@/components/Footer";
import FAQSection from "@/components/FAQSection";
import SEOHead from "@/components/SEOHead";
import LandingHero from "@/components/LandingHero";
import { AnimatedButton } from "@/components/ui/animated-button";
import { Sectie, SectieKop, Stappen } from "@/components/dienst/DienstBlokken";
import { BlokKop, BlokLijst, BlokTekst } from "@/components/dienst/BeeldBlok";
import { companyInfo } from "@/config/company";
import justinFoto from "@/assets/team/justin.webp?w=800&format=webp";
import justinSet from "@/assets/team/justin.webp?w=400;600;800;1200&format=webp&as=srcset";
import jobFoto from "@/assets/team/job.webp?w=800&format=webp";
import jobSet from "@/assets/team/job.webp?w=400;600;800;1200&format=webp&as=srcset";

const GoogleReviewMuur = lazy(() => import("@/components/GoogleReviewMuur"));

const RAND = "hsl(var(--sw-rule) / 0.14)";
const INKT_75 = "hsl(var(--sw-ink) / 0.75)";

const stats = [
  { value: "80+", label: "Projecten opgeleverd" },
  { value: REVIEWS.scoreLabel, label: "Gemiddelde beoordeling" },
  { value: "2023", label: "Opgericht" },
  { value: "100%", label: "Maatwerk" },
];

const steps = [
  {
    title: "Kennismaken",
    description: "We starten met een vrijblijvend gesprek. We leren jouw bedrijf, doelen en publiek kennen. Geen standaard formuliertje, gewoon een echt gesprek.",
  },
  {
    title: "Strategie & concept",
    description: "Op basis van jouw verhaal werken we een strategie en visueel concept uit. Design dat niet alleen mooi is, maar ook een doel dient.",
  },
  {
    title: "Design & development",
    description: "Jouw website wordt pixel-perfect gebouwd. Snel, toegankelijk en geoptimaliseerd voor zoekmachines. Jij houdt controle via regelmatige updates.",
  },
  {
    title: "Lanceren & doorgroeien",
    description: "Na de lancering staan we achter je. We monitoren, optimaliseren en helpen je verder groeien. Het werk stopt niet bij oplevering.",
  },
];

const values = [
  {
    h3: "Eerlijk & transparant",
    text: "Geen verrassingen op de rekening, geen vage beloftes. Je weet altijd waar je aan toe bent, van offerte tot oplevering.",
  },
  {
    h3: "Resultaatgericht",
    text: "Mooi design is een middel, niet het doel. Elk keuze die we maken is gericht op meer bezoekers, meer leads en meer omzet voor jou.",
  },
  {
    h3: "Lokaal & persoonlijk",
    text: "We zijn een klein bureau uit Enkhuizen. Geen accountmanager die je doorverbindt, je praat altijd direct met de mensen die je website bouwen.",
  },
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "Over Ons - Nieuwblik",
  description: "Leer meer over Nieuwblik, jouw webdesign bureau in Enkhuizen. Ontmoet Justin en Job, het duo achter de websites die opvallen én converteren.",
  url: `${SITE_URL}/over-ons`,
  mainEntity: {
    "@type": "Organization",
    name: "Nieuwblik",
    founder: { "@type": "Person", name: "Justin Slok" },
  },
};

/**
 * Portret uit de fotoshoot. De witte studioachtergrond valt met multiply weg in een
 * licht groengrijs vlak, zodat beide foto's precies dezelfde ondergrond hebben. Geen
 * kaart of schaduw, wel dezelfde ronding als de andere beelden op de site.
 */
const PORTRETVLAK = "hsl(150 12% 93%)";

const Portret = ({
  src,
  srcSet,
  alt,
  naam,
  className = "",
  children,
}: {
  src: string;
  srcSet: string;
  alt: string;
  naam: string;
  className?: string;
  children?: React.ReactNode;
}) => (
  <figure className={className}>
    <div className="isolate overflow-hidden rounded-2xl" style={{ background: PORTRETVLAK }}>
      <img
        src={src}
        srcSet={srcSet}
        sizes="(min-width: 1024px) 22vw, 45vw"
        width="1200"
        height="1800"
        alt={alt}
        loading="lazy"
        decoding="async"
        className="block aspect-[2/3] h-auto w-full object-cover object-top mix-blend-multiply"
      />
    </div>
    <figcaption className="mt-4 flex items-baseline justify-between gap-3">
      <span className="text-lg font-semibold sw-ink">{naam}</span>
      {children}
    </figcaption>
  </figure>
);

const About = () => {
  return (
    <div className="min-h-screen bg-background">
      <SEOHead
        title="Over Nieuwblik | Webdesign uit Enkhuizen"
        description="Maak kennis met Nieuwblik, jouw webdesign bureau uit Enkhuizen. Passie voor websites, webshops en SEO in West-Friesland. Persoonlijke aanpak, meetbaar resultaat."
        keywords="over ons, webdesign bureau Enkhuizen, digitale agency West-Friesland, nieuwblik team, website laten maken Enkhuizen"
        canonicalUrl={`${SITE_URL}/over-ons`}
        structuredData={[structuredData, faqPage(algemeneFaqParen())]}
        breadcrumbs={[
          { name: "Home", url: SITE_URL },
          { name: "Over ons", url: `${SITE_URL}/over-ons` },
        ]}
      />

      <main>
        {/* Dezelfde hero als de stads- en dienstpagina's: kop in het groene verloop,
            Justin en Job rechts en de balk met reviews en diensten eronder. */}
        <LandingHero
          h1="Het bureau achter jouw digitale groei"
          subtitle={
            <>
              Wij zijn Justin en Job, twee gedreven{" "}
              <Link to="/website-laten-maken-enkhuizen" className="stille-link">ontwerpers en developers uit Enkhuizen</Link>{" "}
              die geloven dat een goede website het verschil maakt tussen opgemerkt worden of onzichtbaar blijven.
            </>
          }
          knoppen={
            <>
              <AnimatedButton to="/contact" className="h-12 w-full sm:w-auto">
                Samenwerken
              </AnimatedButton>
              <AnimatedButton to="/portfolio" variant="outline" className="h-12 w-full sm:w-auto">
                Ons werk
              </AnimatedButton>
            </>
          }
        />

        {/* Het team: twee portretten, licht verspringend, met het verhaal ernaast. */}
        <section className="bg-background py-20 md:py-28">
          <div className="container mx-auto px-4 sm:px-6">
            <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-16">
              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-6">
                <Portret src={justinFoto} srcSet={justinSet} alt="Justin Slok, oprichter van Nieuwblik" naam="Justin">
                  <a
                    href={companyInfo.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm transition-colors hover:text-[hsl(var(--sw-green))]"
                    style={{ color: "hsl(var(--sw-ink) / 0.62)" }}
                  >
                    LinkedIn
                  </a>
                </Portret>
                <Portret src={jobFoto} srcSet={jobSet} alt="Job van Nieuwblik" naam="Job" className="mt-12 sm:mt-20" />
              </div>

              <div className="max-lg:order-first lg:col-span-6 lg:pt-6">
                <BlokKop>Justin & Job</BlokKop>
                <p className="mt-6 text-xl font-light leading-relaxed sw-ink md:text-2xl md:leading-snug">
                  Nieuwblik is geboren uit een simpele maar krachtige overtuiging: elk bedrijf verdient een digitale aanwezigheid die hun unieke verhaal vertelt en klanten inspireert tot actie.
                </p>
                <BlokTekst>
                  <p>
                    Wat begon als een passie voor design, groeide uit tot een missie om bedrijven te helpen succesvol te zijn online. We zagen te vaak dat mooie websites en sterke merken het verschil maken tussen groeien en stilstaan.
                  </p>
                  <p>
                    Vandaag de dag zijn we trots op de relaties die we hebben opgebouwd en de successen die we hebben gerealiseerd. Elke tevreden klant, elk goed lopend project, dat is waar we het voor doen.
                  </p>
                </BlokTekst>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:[&>*]:shrink-0">
                  <AnimatedButton to="/contact" className="h-12 w-full sm:w-auto">
                    Kennismaken
                  </AnimatedButton>
                  <AnimatedButton to="/contact" variant="outline" className="h-12 w-full sm:w-auto">
                    Contact
                  </AnimatedButton>
                </div>
              </div>
            </div>

            {/* Kerncijfers tussen twee haarlijnen, zoals op de analysepagina. */}
            <dl className="mt-20 grid grid-cols-2 border-y lg:mt-28 lg:grid-cols-4" style={{ borderColor: RAND }}>
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col-reverse items-center px-3 py-10 text-center lg:py-14">
                  <dt className="mt-3 text-sm leading-snug md:text-base" style={{ color: INKT_75 }}>
                    {stat.label}
                  </dt>
                  <dd className="text-[2rem] font-normal leading-none sw-ink md:text-5xl" style={{ letterSpacing: "-0.03em" }}>
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Werkwijze: dezelfde strook als de stappen op de dienstpagina's. */}
        <Sectie papier>
          <SectieKop
            titel="Van eerste gesprek tot live website"
            intro="Een duidelijk proces zonder verrassingen. Jij weet altijd wat er wanneer gebeurt."
          />
          <Stappen items={steps} />
        </Sectie>

        {/* Waarden: statementkop links, de punten met haarlijnen rechts. */}
        <section className="bg-background py-20 md:py-28">
          <div className="container mx-auto grid grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <BlokKop>Waar we voor staan</BlokKop>
            </div>
            <div className="lg:col-span-7 lg:-mt-8">
              <BlokLijst items={values} />
            </div>
          </div>
        </section>

        <Suspense fallback={<div className="min-h-[100svh]" />}>
          <GoogleReviewMuur
            kop="Wat klanten zeggen"
            intro="Niet wij, maar onze klanten vertellen het beste wie we zijn."
          />
        </Suspense>

        <FAQSection />
      </main>

      <Footer />
    </div>
  );
};

export default About;
