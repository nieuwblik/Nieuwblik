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
import { BlokKop, BlokLijst } from "@/components/dienst/BeeldBlok";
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
    description:
      "We starten met een vrijblijvend gesprek. We leren jouw bedrijf, doelen en publiek kennen. Geen standaard formuliertje, gewoon een echt gesprek.",
  },
  {
    title: "Strategie & concept",
    description:
      "Op basis van jouw verhaal werken we een strategie en visueel concept uit. Design dat niet alleen mooi is, maar ook een doel dient.",
  },
  {
    title: "Design & development",
    description:
      "Jouw website wordt pixel-perfect gebouwd. Snel, toegankelijk en geoptimaliseerd voor zoekmachines. Jij houdt controle via regelmatige updates.",
  },
  {
    title: "Lanceren & doorgroeien",
    description:
      "Na de lancering staan we achter je. We monitoren, optimaliseren en helpen je verder groeien. Het werk stopt niet bij oplevering.",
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
  description:
    "Leer meer over Nieuwblik, jouw webdesign bureau in Enkhuizen. Ontmoet Justin en Job, het duo achter de websites die opvallen én converteren.",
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
 *
 * Aanwijzen: de foto zoomt rustig iets in en de naam schuift onderin omhoog uit een
 * masker; bij weggaan gaat het terug. Alleen op apparaten met hover: op een
 * touchscherm staat de naam er gewoon, anders zou je hem nooit zien.
 */
const PORTRETVLAK = "hsl(150 12% 93%)";
const UITLOOP = "ease-[cubic-bezier(0.22,1,0.36,1)]";

const Portret = ({
  src,
  srcSet,
  alt,
  naam,
}: {
  src: string;
  srcSet: string;
  alt: string;
  naam: string;
}) => (
  <figure
    className="group relative isolate overflow-hidden rounded-2xl"
    style={{ background: PORTRETVLAK }}
  >
    <img
      src={src}
      srcSet={srcSet}
      sizes="(min-width: 1024px) 28vw, 45vw"
      width="1200"
      height="1800"
      alt={alt}
      loading="lazy"
      decoding="async"
      className={`block aspect-[2/3] h-auto w-full object-cover object-top mix-blend-multiply transition-[scale] duration-[1100ms] ${UITLOOP} group-hover:scale-[1.045] motion-reduce:transition-none motion-reduce:group-hover:scale-100`}
    />
    <figcaption className="absolute inset-x-0 bottom-0 overflow-hidden px-4 pb-4 pt-2 sm:px-6 sm:pb-5">
      <span
        className={`block text-lg font-semibold leading-tight sw-ink sm:text-xl [@media(hover:hover)]:translate-y-[120%] [@media(hover:hover)]:opacity-0 transition-[translate,opacity] duration-500 ${UITLOOP} group-hover:translate-y-0 group-hover:opacity-100 group-hover:delay-150 motion-reduce:transition-none`}
      >
        {naam}
      </span>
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
              <Link to="/website-laten-maken-enkhuizen" className="stille-link">
                ontwerpers en developers uit Enkhuizen
              </Link>{" "}
              die geloven dat een goede website het verschil maakt tussen
              opgemerkt worden of onzichtbaar blijven.
            </>
          }
          knoppen={
            <>
              <AnimatedButton to="/contact" className="h-12 w-full sm:w-auto">
                Samenwerken
              </AnimatedButton>
              <AnimatedButton
                to="/portfolio"
                variant="outline"
                className="h-12 w-full sm:w-auto"
              >
                Ons werk
              </AnimatedButton>
            </>
          }
        />

        {/* Het team: kop en openingszin links boven, daaronder de twee portretten naast
            elkaar en de rest van het verhaal, dat onderaan uitlijnt met de foto's. */}
        <section className="bg-background py-20 md:py-28">
          <div className="container mx-auto px-4 sm:px-6">
            {/* De openingszin in de stijl van de inleiding onder de homepagehero; het
                tweede deel zachter, zodat de eerste helft de zin draagt. */}
            <div className="max-w-[46rem]">
              <BlokKop>Justin & Job</BlokKop>
              {/* Marge op een omhulsel: .pf-inleiding zet zelf margin: 0 buiten de Tailwind-lagen. */}
              <div className="mt-6 md:mt-8">
                <p className="pf-inleiding">
                  Nieuwblik is geboren uit een simpele maar krachtige
                  overtuiging:{" "}
                  <span style={{ color: "hsl(var(--sw-ink) / 0.45)" }}>
                    elk bedrijf verdient een digitale aanwezigheid die hun
                    unieke verhaal vertelt en klanten inspireert tot actie.
                  </span>
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-12 md:mt-16 lg:grid-cols-12 lg:gap-16">
              <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:col-span-7">
                <Portret
                  src={justinFoto}
                  srcSet={justinSet}
                  alt="Justin Slok, oprichter van Nieuwblik"
                  naam="Justin"
                />
                <Portret
                  src={jobFoto}
                  srcSet={jobSet}
                  alt="Job van Nieuwblik"
                  naam="Job"
                />
              </div>

              {/* Onderaan uitgelijnd met de foto's. */}
              <div className="flex flex-col justify-end lg:col-span-5">
                <div
                  className="max-w-[36rem] space-y-5 text-lg font-light leading-relaxed"
                  style={{ color: "hsl(var(--sw-ink) / 0.65)" }}
                >
                  <p>
                    Wat begon als een passie voor design, groeide uit tot een
                    missie om bedrijven te helpen succesvol te zijn online. We
                    zagen te vaak dat mooie websites en sterke merken het
                    verschil maken tussen groeien en stilstaan.
                  </p>
                  <p>
                    Vandaag de dag zijn we trots op de relaties die we hebben
                    opgebouwd en de successen die we hebben gerealiseerd. Elke
                    tevreden klant, elk goed lopend project, dat is waar we het
                    voor doen.
                  </p>
                </div>
                <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:[&>*]:shrink-0">
                  <AnimatedButton
                    to="/contact"
                    className="h-12 w-full sm:w-auto"
                  >
                    Kennismaken
                  </AnimatedButton>
                  <AnimatedButton
                    to="/contact"
                    variant="outline"
                    className="h-12 w-full sm:w-auto"
                  >
                    Contact
                  </AnimatedButton>
                </div>
              </div>
            </div>

            {/* Kerncijfers tussen twee haarlijnen, zoals op de analysepagina. */}
            <dl
              className="mt-20 grid grid-cols-2 border-y lg:mt-28 lg:grid-cols-4"
              style={{ borderColor: RAND }}
            >
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col-reverse items-center px-3 py-10 text-center lg:py-14"
                >
                  <dt
                    className="mt-3 text-sm leading-snug md:text-base"
                    style={{ color: INKT_75 }}
                  >
                    {stat.label}
                  </dt>
                  <dd
                    className="text-[2rem] font-normal leading-none sw-ink md:text-5xl"
                    style={{ letterSpacing: "-0.03em" }}
                  >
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
