import { Link } from "@/lib/router-compat";
import { ArrowUpRight } from "lucide-react";
import Footer from "@/components/Footer";
import SEOHead from "@/components/SEOHead";
import { AnimatedButton } from "@/components/ui/animated-button";
import { DienstHero, GroenPaneel, Sectie, SectieKop } from "@/components/dienst/DienstBlokken";
import { BeeldBlok, BlokKop, BlokTekst, fotoVoor } from "@/components/dienst/BeeldBlok";
import { getLocalRegions, getMajorRegions, type Region } from "@/data/regions";
import { companyInfo } from "@/config/company";

const RAND = "hsl(var(--sw-rule) / 0.14)";

/**
 * Plaatsen als rijen met haarlijnen in plaats van kaartjes: de naam groot, de
 * provincie klein ernaast en een pijl die bij aanwijzen meeschuift.
 */
const Plaatsen = ({ items, pad, kolommen }: { items: Region[]; pad: (r: Region) => string; kolommen: string }) => (
  <ul className={`grid border-t ${kolommen}`} style={{ borderColor: RAND }}>
    {items.map((region) => (
      <li key={region.id} className="border-b" style={{ borderColor: RAND }}>
        <Link
          to={pad(region)}
          className="group flex items-center justify-between gap-4 py-5 pr-1 transition-colors md:py-6"
        >
          <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="text-xl font-medium tracking-tight sw-ink transition-colors group-hover:text-[hsl(var(--sw-green))] md:text-2xl">
              {region.name}
            </span>
            <span className="text-sm" style={{ color: "hsl(var(--sw-ink) / 0.55)" }}>
              {region.province}
            </span>
          </span>
          <ArrowUpRight
            className="h-5 w-5 shrink-0 transition-[translate,color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[hsl(var(--sw-green))]"
            style={{ color: "hsl(var(--sw-ink) / 0.4)" }}
            strokeWidth={1.75}
            aria-hidden="true"
          />
        </Link>
      </li>
    ))}
  </ul>
);

const Werkgebied = () => {
  const localRegions = getLocalRegions();
  const majorRegions = getMajorRegions();
  const omgevingFoto = fotoVoor(0, "", ["laptop:esveld-installatie"]);
  const contactFoto = fotoVoor(0, "", ["feigro-dakwerken"]);

  return (
    <>
      <SEOHead
        title="Ons Werkgebied | Webdesign door heel Nederland - Nieuwblik"
        description="Nieuwblik is actief in heel Nederland. Van Enkhuizen tot Amsterdam, van kleine dorpen tot grote steden. Bekijk waar wij jouw website kunnen realiseren."
        keywords="webdesign Nederland, website laten maken, werkgebied, lokale webdesigner, West-Friesland"
        canonicalUrl={`${companyInfo.url}/werkgebied`}
        breadcrumbs={[
          { name: "Home", url: companyInfo.url },
          { name: "Werkgebied", url: `${companyInfo.url}/werkgebied` },
        ]}
      />

      <main className="min-h-screen bg-background">
        {/* Dezelfde hero als de stads- en dienstpagina's. */}
        <DienstHero
          kruimels={[{ label: "Werkgebied", path: "/werkgebied" }]}
          titel="Landelijke dekking,"
          accent="lokale service"
          intro={
            <>
              Of je nu in het hart van West-Friesland zit of in een van de grote steden: Nieuwblik staat voor je klaar
              met professionele webdesign diensten. Lokaal gevestigd in Enkhuizen, actief door heel Nederland.
            </>
          }
          knop={{ label: "Start je project", to: "/contact" }}
        />

        {/* De eigen regio naast een casefoto, zoals de tekstblokken op de stadspagina's. */}
        {omgevingFoto ? (
          <BeeldBlok foto={omgevingFoto.foto} alt={omgevingFoto.alt} slug={omgevingFoto.slug} naam={omgevingFoto.naam} links>
            <BlokKop>Onze directe omgeving</BlokKop>
            <BlokTekst>
              <p>
                In West-Friesland en omgeving kennen we de lokale markt als geen ander. Snelle service, persoonlijk contact
                en altijd dichtbij.
              </p>
            </BlokTekst>
            <div className="mt-8">
              <Plaatsen items={localRegions} pad={(r) => `/werkgebied/${r.slug}`} kolommen="grid-cols-1" />
            </div>
          </BeeldBlok>
        ) : (
          <Sectie>
            <SectieKop
              titel="Onze directe omgeving"
              intro="In West-Friesland en omgeving kennen we de lokale markt als geen ander. Snelle service, persoonlijk contact en altijd dichtbij."
            />
            <Plaatsen items={localRegions} pad={(r) => `/werkgebied/${r.slug}`} kolommen="grid-cols-1 md:grid-cols-2 md:gap-x-12" />
          </Sectie>
        )}

        {/* De grote steden als lijst op papier, drie kolommen op desktop. */}
        <Sectie papier>
          <SectieKop
            titel="Ook actief in grote steden"
            intro="Landelijke service zonder landelijke prijzen. We werken met plezier voor bedrijven in heel Nederland."
          />
          <Plaatsen
            items={majorRegions}
            pad={(r) => `/website-laten-maken-${r.slug}`}
            kolommen="grid-cols-1 sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-3 lg:gap-x-14"
          />
        </Sectie>

        {/* Niet in de lijst: direct contact, naast een tweede casefoto (rechts). */}
        {contactFoto && (
          <BeeldBlok foto={contactFoto.foto} alt={contactFoto.alt} slug={contactFoto.slug} naam={contactFoto.naam} links={false}>
            <BlokKop>Staat jouw plaats er niet bij?</BlokKop>
            <BlokTekst>
              <p>
                Geen probleem! We werken voor bedrijven door heel Nederland. Neem vrijblijvend contact op en ontdek wat we
                voor jou kunnen betekenen.
              </p>
            </BlokTekst>
            <dl className="mt-8 border-t" style={{ borderColor: RAND }}>
              {[
                { label: "Bel ons direct", waarde: companyInfo.phone, href: `tel:${companyInfo.phone.replace(/\s/g, "")}` },
                { label: "Stuur een mail", waarde: companyInfo.email, href: `mailto:${companyInfo.email}` },
              ].map((r) => (
                <div key={r.label} className="flex flex-col gap-1 border-b py-5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6" style={{ borderColor: RAND }}>
                  <dt className="text-sm" style={{ color: "hsl(var(--sw-ink) / 0.55)" }}>
                    {r.label}
                  </dt>
                  <dd>
                    <a
                      href={r.href}
                      className="break-all text-lg font-medium sw-ink transition-colors hover:text-[hsl(var(--sw-green))] md:text-xl"
                    >
                      {r.waarde}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="mt-9">
              <AnimatedButton to="/contact" className="h-12 w-full sm:w-auto">
                Neem contact op
              </AnimatedButton>
            </div>
          </BeeldBlok>
        )}

        <GroenPaneel
          titel="Klaar om je digitale aanwezigheid te versterken?"
          tekst="Waar je ook gevestigd bent in Nederland, we staan voor je klaar met expertise, persoonlijke service en resultaatgerichte websites."
          knop={{ label: "Neem contact op", to: "/contact" }}
        />
        <div className="pb-16 md:pb-24" />
      </main>

      <Footer />
    </>
  );
};

export default Werkgebied;
