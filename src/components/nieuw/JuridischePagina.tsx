import type { ReactNode } from "react";
import { companyInfo } from "@/config/company";
import SEOHead from "@/components/SEOHead";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import "@/components/nieuw/juridisch.css";

interface JuridischePaginaProps {
  /** De kop: het deel voor het lichte vlak (mag leeg zijn) en het woord erin. */
  titel?: string;
  woord: string;
  pad: string;
  seo: { title: string; description: string; keywords: string };
  secties: { title: string; content: ReactNode }[];
}

/** Privacy, cookies en algemene voorwaarden: een korte donkere kop, daaronder de tekst met links een inhoudsopgave die meeloopt. */
const JuridischePagina = ({ titel, woord, pad, seo, secties }: JuridischePaginaProps) => (
  <PaginaNieuw>
    <SEOHead {...seo} canonicalUrl={`${companyInfo.url}${pad}`} includeOrganizationSchema={false} />
    <PaginaKop className="hp-kop--juridisch" titel={titel} woord={woord} golf={false} />
    <section className="hn-sectie hp-licht hp-juridisch">
      <div className="container">
        <nav aria-label="Inhoud">
          <ol>
            {secties.map((s, i) => (
              <li key={s.title}>
                <a href={`#artikel-${i + 1}`}>{s.title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div>
          {secties.map((s, i) => (
            <section key={s.title} id={`artikel-${i + 1}`}>
              <h2>{s.title}</h2>
              {s.content}
            </section>
          ))}
        </div>
      </div>
    </section>
  </PaginaNieuw>
);

export default JuridischePagina;
