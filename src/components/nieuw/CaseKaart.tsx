import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Link } from "@/lib/router-compat";

/** Eén regel over de case: de branche en het jaar. */
export const caseRegel = (p: Project) => [p.kernfeiten?.branche.label ?? p.category, p.detail?.year].filter(Boolean).join(" · ");

/** Een case als beeld met naam, branche en jaar; de stijl is die van het werk op de homepage (.hn-case in home.css). */
const CaseKaart = ({ project, voorrang, sizes }: { project: Project; voorrang?: boolean; sizes: string }) => (
  <Link to={`/portfolio/${project.slug}`} className="hn-case hp-case-kaart">
    <span className="hn-case__beeld">
      <img
        src={project.image}
        srcSet={project.imageSet}
        sizes={sizes}
        width={1600}
        height={1000}
        alt={`${project.title} - website ontworpen door Nieuwblik`}
        loading={voorrang ? "eager" : "lazy"}
        decoding="async"
      />
      <span className="hn-case__pijl">
        <ArrowRight aria-hidden="true" />
      </span>
    </span>
    <h2>{project.title}</h2>
    <span className="hn-case__wat">{caseRegel(project)}</span>
  </Link>
);

export default CaseKaart;
