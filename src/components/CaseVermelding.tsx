import { Link } from "@/lib/router-compat";
import type { Project } from "@/data/projects";

/**
 * Korte vermelding met link voor cases die niet meer in het raster van zes passen.
 * Zonder extra cases verschijnt er niets.
 */
export default function CaseVermelding({
  projects,
  intro = "Ook uit de regio:",
}: {
  projects: Project[];
  intro?: string;
}) {
  if (projects.length === 0) return null;
  return (
    <p className="mt-10 text-lg font-light leading-relaxed text-muted-foreground">
      {intro}{" "}
      {projects.map((p, i) => (
        <span key={p.slug}>
          {i > 0 && (i === projects.length - 1 ? " en " : ", ")}
          <Link
            to={`/portfolio/${p.slug}`}
            className="text-[hsl(var(--sw-ink))] underline decoration-[hsl(var(--sw-rule)/0.35)] underline-offset-4 transition-colors hover:text-[hsl(var(--sw-green))]"
          >
            {p.title}
          </Link>
        </span>
      ))}
      .
    </p>
  );
}
