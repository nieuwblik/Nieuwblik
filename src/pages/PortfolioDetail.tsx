import { kruimelSchema } from "@/lib/kruimels";
import { useEffect, type ReactNode } from "react";
import { SITE_URL } from "@/config/site";
import { useParams, Link, useNavigate } from "@/lib/router-compat";
import puurMobiel2Img from "@/assets/recente-projecten/puurinharmonie-mobiel2.webp";
import CaseKernfeiten from "@/components/CaseKernfeiten";
import CaseMockup from "@/components/CaseMockup";
import CaseTelefoon from "@/components/CaseTelefoon";
import CaseToestel from "@/components/CaseToestel";
import CaseVoorNa from "@/components/CaseVoorNa";
import SEOHead from "@/components/SEOHead";
import Samenwerken from "@/components/home/Samenwerken";
import CaseKaart from "@/components/nieuw/CaseKaart";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { useDarkNavSection } from "@/components/TabNav";
import { caseMockups, caseTelefoons, caseVoorNa } from "@/data/caseMockups";
import { projects, type Project } from "@/data/projects";
import { toestellen } from "@/data/toestellen";
import { caseAfbeelding, caseBeschrijving } from "@/lib/caseMeta";
import "@/components/nieuw/portfolio.css";
import "@/components/nieuw/case.css";

/** Zet de eerste keer dat project.stadLink.tekst voorkomt om in een stille link. */
function metStadLink(tekst: string, project: Project): ReactNode {
  const link = project.stadLink;
  const plek = link ? tekst.indexOf(link.tekst) : -1;
  if (!link || plek < 0) return tekst;
  return (
    <>
      {tekst.slice(0, plek)}
      <Link to={link.naar} className="stille-link">{link.tekst}</Link>
      {tekst.slice(plek + link.tekst.length)}
    </>
  );
}

/** Een donkere strook; het menu erboven wordt dan licht. */
const Donker = ({ className, children }: { className: string; children: ReactNode }) => {
  const ref = useDarkNavSection<HTMLElement>();
  return (
    <section ref={ref} className={`hn-sectie ${className}`}>
      <div className="container">{children}</div>
    </section>
  );
};

/**
 * Een case, voor elk project in dezelfde vaste opzet: de site beeldvullend in een toestel, de naam met de kernfeiten, de telefoonfoto
 * naast het hele verhaal, de review van de klant en de volgende case.
 */
const PortfolioDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const nummer = projects.findIndex((p) => p.slug === slug);
  const project = projects[nummer];

  useEffect(() => {
    if (project) return undefined;
    const timeout = setTimeout(() => navigate("/portfolio"), 3000);
    return () => clearTimeout(timeout);
  }, [project, navigate]);

  if (!project) {
    return (
      <PaginaNieuw>
        <PaginaKop titel="Project niet" woord="gevonden." intro="Je wordt teruggestuurd naar de portfolio." />
      </PaginaNieuw>
    );
  }

  const { detail, review, credits, alts } = project;
  const kruimels = [
    { label: "Portfolio", path: "/portfolio" },
    { label: project.title, path: `/portfolio/${project.slug}` },
  ];
  const mockup = caseMockups[project.slug];
  const toestel = mockup?.toestel && mockup.toestel !== "monitor" ? toestellen[mockup.toestel] : undefined;
  const telefoon = caseTelefoons[project.slug];
  const voorNa = caseVoorNa[project.slug];
  const volgende = projects[(nummer + 1) % projects.length]!;
  // Het laatste woord van de naam komt in het lichte vlak: "Taxi" + "Drechterland".
  const woorden = project.title.split(" ");
  const woord = woorden.pop()!;

  return (
    <PaginaNieuw className="hp-case">
      <SEOHead
        title={`${project.title} | Portfolio - Nieuwblik`}
        description={caseBeschrijving(project)}
        keywords={project.tags?.join(", ")}
        canonicalUrl={`${SITE_URL}/portfolio/${project.slug}`}
        ogImage={caseAfbeelding(project)}
        structuredData={{
          "@context": "https://schema.org",
          "@type": "CreativeWork",
          name: project.title,
          description: project.description,
          image: project.image,
          url: `${SITE_URL}/portfolio/${project.slug}`,
          creator: { "@type": "Organization", name: "Nieuwblik", url: SITE_URL },
          ...(project.detail?.year ? { dateCreated: project.detail.year } : {}),
        }}
        breadcrumbs={kruimelSchema(kruimels)}
      />

      {mockup && toestel && (
        <CaseToestel toestel={toestel} scherm={mockup} alt={alts?.hero ?? `Website van ${project.title} op een ${["tablet", "laptop"].includes(toestel.naam) ? toestel.naam : "monitor"}`} />
      )}
      {mockup && !toestel && <CaseMockup scherm={mockup} alt={alts?.hero ?? `Website van ${project.title} op een monitor`} />}

      <PaginaKop
        className={`hp-kop--case${mockup ? "" : " hp-kop--bovenaan"}`}
        titel={woorden.join(" ")}
        woord={woord}
        intro={project.description}
        kruimels={kruimels}
        beeld={<CaseKernfeiten project={project} />}
      >
        <div className="hn-acties">
          <Link to="/contact" className="hn-cta">
            <span>Dit wil ik ook</span>
          </Link>
          <a href={project.url} target="_blank" rel="noopener noreferrer" className="hn-cta hn-cta--lijn">
            <span>Bekijk live website</span>
          </a>
        </div>
      </PaginaKop>

      <section className="hp-licht hp-case__verhaal">
        {telefoon ? (
          <CaseTelefoon foto={telefoon} alt={alts?.telefoon ?? `Mobiele website van ${project.title} op een iPhone`} />
        ) : (
          <img className="hp-case__beeld" src={project.image} srcSet={project.imageSet} sizes="(min-width: 1024px) 50vw, 100vw" width={1600} height={1000} alt={project.title} loading="lazy" decoding="async" />
        )}
        <div className="hp-case__tekst">
          <h2 className="hn-kop">Over {project.title}</h2>
          {detail?.details.split("\n\n").map((alinea) => <p key={alinea}>{metStadLink(alinea, project)}</p>)}
          {detail?.secties?.map((s) => (
            <div key={s.kop}>
              <h3>{s.kop}</h3>
              <p>{s.tekst}</p>
            </div>
          ))}
          {detail?.link && (
            <p>
              {detail.link.intro}{" "}
              <Link to={detail.link.naar} className="hp-link">
                {detail.link.label}
              </Link>
            </p>
          )}
        </div>
      </section>

      {detail && (
        <section className="hp-licht hp-case__doel">
          <div className="container">
            <div>
              <h2>Het doel</h2>
              <p>{metStadLink(detail.goal, project)}</p>
            </div>
            <div>
              <h2>Het idee</h2>
              <p>{detail.idea}</p>
            </div>
          </div>
        </section>
      )}

      {/* Voor en na: de oude en de nieuwe site in één scherm, met een schuif ertussen. */}
      {voorNa && <CaseVoorNa toestel={toestellen[voorNa.toestel]} beelden={voorNa} alt={`De oude en de nieuwe website van ${project.title}`} />}

      {project.slug === "puur-in-harmonie" && (
        <Donker className="hp-case__techniek">
          <div>
            <h2 className="hn-kop">Schone code voor een puur merk: de techniek achter Puur in Harmonie</h2>
            <p>
              Net als de visie van het merk, is deze opzet vrij van onnodige toevoegingen: een webshop met Stripe-betalingen op een React-architectuur zonder plugins, overdraagbaar via GitHub.
            </p>
            <p>Clean Code, Webshop via Stripe</p>
          </div>
          <img src={puurMobiel2Img} alt={alts?.extra ?? `${project.title} - mobiele weergave`} loading="lazy" decoding="async" />
        </Donker>
      )}

      {review && (
        <Donker className="hp-case__quote">
          <figure>
            <blockquote>
              <p>“{review.tekst}”</p>
            </blockquote>
            <figcaption>{review.naam}, Google-review</figcaption>
          </figure>
        </Donker>
      )}

      {credits && (
        <Donker className="hp-case__dank">
          <h2 className="hn-kop">
            {credits.intro} {credits.name}
          </h2>
          <p>
            Een waardevolle samenwerkingspartner die heeft bijgedragen aan de realisatie van dit project.{" "}
            <a href={credits.url} target="_blank" rel="noopener noreferrer" className="hp-link">
              {credits.company}
            </a>
          </p>
        </Donker>
      )}

      <section className="hn-sectie hp-licht hp-volgende">
        <div className="container">
          <CaseKaart project={volgende} sizes="(max-width: 899px) 92vw, 50vw" />
          <Link to="/portfolio" className="hn-cta">
            <span>Alle projecten bekijken</span>
          </Link>
        </div>
      </section>

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default PortfolioDetail;
