import { Link } from "@/lib/router-compat";
import type { Project } from "@/data/projects";

/**
 * Korte vermelding met link voor cases die niet meer in het raster van zes passen.
 * Zonder extra cases verschijnt er niets.
 */
export default function CaseVermelding({ projects, intro = "Ook uit de regio:" }: { projects: Project[]; intro?: string }) {
  if (projects.length === 0) return null;
  return (
    <div className="hl-tekst hl-onder">
      <p className="hp-zacht">
        {intro}{" "}
        {projects.map((p, i) => (
          <span key={p.slug}>
            {i > 0 && (i === projects.length - 1 ? " en " : ", ")}
            <Link to={`/portfolio/${p.slug}`}>{p.title}</Link>
          </span>
        ))}
        .
      </p>
    </div>
  );
}
