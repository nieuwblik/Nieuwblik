import Samenwerken from "@/components/home/Samenwerken";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import Plaatsen from "@/components/nieuw/Plaatsen";
import SEOHead from "@/components/SEOHead";
import { AnimatedButton } from "@/components/ui/animated-button";
import { DienstHero, GroenPaneel, Sectie, SectieKop } from "@/components/dienst/DienstBlokken";
import { BeeldSectie, BlokTekst } from "@/components/dienst/BeeldBlok";
import { getLocalRegions, getMajorRegions } from "@/data/regions";
import { companyInfo } from "@/config/company";

const Werkgebied = () => {
  const localRegions = getLocalRegions();
  const majorRegions = getMajorRegions();

  return (
    <PaginaNieuw>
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

      <BeeldSectie keuze="laptop:esveld-installatie" kop="Onze directe omgeving">
        <BlokTekst>
          <p>
            In West-Friesland en omgeving kennen we de lokale markt als geen ander. Snelle service, persoonlijk contact
            en altijd dichtbij.
          </p>
        </BlokTekst>
        <Plaatsen items={localRegions.map((r) => ({ naam: r.name, noot: r.province, to: `/werkgebied/${r.slug}` }))} />
      </BeeldSectie>

      <Sectie>
        <SectieKop
          titel="Ook actief in grote steden"
          intro="Landelijke service zonder landelijke prijzen. We werken met plezier voor bedrijven in heel Nederland."
        />
        <Plaatsen items={majorRegions.map((r) => ({ naam: r.name, noot: r.province, to: `/website-laten-maken-${r.slug}` }))} />
      </Sectie>

      <BeeldSectie keuze="feigro-dakwerken" links={false} kop="Staat jouw plaats er niet bij?">
        <BlokTekst>
          <p>
            Geen probleem! We werken voor bedrijven door heel Nederland. Neem vrijblijvend contact op en ontdek wat we
            voor jou kunnen betekenen.
          </p>
        </BlokTekst>
        <dl className="hr-contact">
          <div>
            <dt className="hp-zacht">Bel ons direct</dt>
            <dd>
              <a href={`tel:${companyInfo.phone.replace(/\s/g, "")}`}>{companyInfo.phone}</a>
            </dd>
          </div>
          <div>
            <dt className="hp-zacht">Stuur een mail</dt>
            <dd>
              <a href={`mailto:${companyInfo.email}`}>{companyInfo.email}</a>
            </dd>
          </div>
        </dl>
        <AnimatedButton to="/contact">Neem contact op</AnimatedButton>
      </BeeldSectie>

      <GroenPaneel
        titel="Klaar om je digitale aanwezigheid te versterken?"
        tekst="Waar je ook gevestigd bent in Nederland, we staan voor je klaar met expertise, persoonlijke service en resultaatgerichte websites."
        knop={{ label: "Neem contact op", to: "/contact" }}
      />

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default Werkgebied;
