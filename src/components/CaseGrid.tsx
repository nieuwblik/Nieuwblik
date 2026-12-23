import CaseKaart from "@/components/nieuw/CaseKaart";
import type { Project } from "@/data/projects";
import "@/components/nieuw/portfolio.css";

/** Het caseraster van de portfoliopagina, voor de stads-, branche-, dienst- en regiopagina's. Alleen beeld, naam en branche. */
const CaseGrid = ({ projects }: { projects: Project[] }) => (
  <div className="hp-werk">
    <ul className="hn-cases">
      {projects.map((project) => (
        <li key={project.slug}>
          <CaseKaart project={project} kop="h3" sizes="(max-width: 999px) 46vw, 30vw" />
        </li>
      ))}
    </ul>
  </div>
);

export default CaseGrid;
