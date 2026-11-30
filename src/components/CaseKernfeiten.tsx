import { ArrowUpRight } from "lucide-react";
import { Link } from "@/lib/router-compat";
import type { KernWaarde, Project } from "@/data/projects";

const RAND = "hsl(var(--sw-rule) / 0.14)";
const LABEL = "hsl(var(--sw-ink) / 0.6)";

/** Hostnaam zonder www, voor de link naar de live site. */
function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Een waarde, als interne link als er een pagina bij hoort. */
function Waarde({ waarde }: { waarde: string | KernWaarde }) {
  if (typeof waarde === "string") return <>{waarde}</>;
  if (!waarde.naar) return <>{waarde.label}</>;
  return (
    <Link
      to={waarde.naar}
      className="underline decoration-[hsl(var(--sw-rule)/0.35)] underline-offset-4 transition-colors hover:text-[hsl(var(--sw-green))] hover:decoration-current"
    >
      {waarde.label}
    </Link>
  );
}

/**
 * Vast blok met de kernfeiten van een case: klant, branche, plaats, diensten, jaar en
 * de live site. Branche en plaats linken naar de bijpassende branche- en stadspagina.
 * Zonder kernfeiten in de data verschijnt het blok niet.
 */
export default function CaseKernfeiten({ project }: { project: Project }) {
  const k = project.kernfeiten;
  if (!k) return null;

  const rijen: { label: string; inhoud: React.ReactNode }[] = [
    { label: "Klant", inhoud: project.title },
    { label: "Branche", inhoud: <Waarde waarde={k.branche} /> },
    ...(k.plaats
      ? [{ label: "Plaats", inhoud: <Waarde waarde={k.plaats} /> }]
      : []),
    {
      label: "Diensten",
      inhoud: k.diensten.map((d, i) => (
        <span key={typeof d === "string" ? d : d.label}>
          {i > 0 && ", "}
          <Waarde waarde={d} />
        </span>
      )),
    },
    ...(project.detail?.year
      ? [{ label: "Opgeleverd in", inhoud: project.detail.year }]
      : []),
    {
      label: "Live website",
      inhoud: (
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 underline decoration-[hsl(var(--sw-rule)/0.35)] underline-offset-4 transition-colors hover:text-[hsl(var(--sw-green))] hover:decoration-current"
        >
          {host(project.url)}
          <ArrowUpRight
            className="h-4 w-4 text-[hsl(var(--sw-ink))] transition-colors group-hover:text-[hsl(var(--sw-green))]"
            aria-hidden="true"
          />
        </a>
      ),
    },
  ];

  return (
    <section aria-labelledby="kernfeiten-kop" className="pb-20 md:pb-28">
      <div className="container mx-auto px-6">
        <h2
          id="kernfeiten-kop"
          className="text-2xl md:text-3xl font-display leading-tight"
        >
          Kernfeiten
        </h2>
        <dl
          className="mt-8 grid grid-cols-1 border-t sm:grid-cols-2 lg:grid-cols-3"
          style={{ borderColor: RAND }}
        >
          {rijen.map((rij) => (
            <div
              key={rij.label}
              className="border-b py-5 sm:pr-8"
              style={{ borderColor: RAND }}
            >
              <dt className="text-sm" style={{ color: LABEL }}>
                {rij.label}
              </dt>
              <dd className="mt-1.5 text-lg leading-snug text-[hsl(var(--sw-ink))]">
                {rij.inhoud}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
