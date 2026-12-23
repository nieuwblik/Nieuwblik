import { ArrowRight } from "lucide-react";
import type { Project } from "@/data/projects";
import { Link } from "@/lib/router-compat";

/** Een case als beeld met naam, branche en jaar; de stijl is die van het werk op de homepage (.hn-case in home.css). */
const CaseKaart = ({ project, voorrang, sizes, kop: Kop = "h2" }: { project: Project; voorrang?: boolean; sizes: string; kop?: "h2" | "h3" }) => (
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
    <Kop>{project.title}</Kop>
    <span className="hn-case__wat">
      {project.kernfeiten?.branche.label ?? project.category}
      {project.detail?.year && (
        <>
          <span className="hp-case-kaart__punt"> · </span>
          <span className="hp-case-kaart__jaar">{project.detail.year}</span>
        </>
      )}
    </span>
  </Link>
);

export default CaseKaart;
