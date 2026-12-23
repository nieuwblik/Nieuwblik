import type { ReactNode } from "react";
import { Link } from "@/lib/router-compat";
import type { KernWaarde, Project } from "@/data/projects";

/** Hostnaam zonder www, voor de link naar de live site. */
function host(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

/** Een waarde, als interne link als er een pagina bij hoort. */
const Waarde = ({ waarde }: { waarde: string | KernWaarde }) => {
  if (typeof waarde === "string") return <>{waarde}</>;
  return waarde.naar ? <Link to={waarde.naar}>{waarde.label}</Link> : <>{waarde.label}</>;
};

/**
 * De kernfeiten van een case op één rij: branche, plaats, diensten, jaar en de live site. Branche en plaats linken naar de
 * bijpassende branche- en stadspagina. De klant zelf staat er als kop boven. Zonder kernfeiten in de data verschijnt het blok niet.
 */
export default function CaseKernfeiten({ project }: { project: Project }) {
  const k = project.kernfeiten;
  if (!k) return null;

  const rijen: [string, ReactNode][] = [
    ["Branche", <Waarde waarde={k.branche} />],
    ...(k.plaats ? [["Plaats", <Waarde waarde={k.plaats} />] as [string, ReactNode]] : []),
    [
      "Diensten",
      k.diensten.map((d, i) => (
        <span key={typeof d === "string" ? d : d.label}>
          {i > 0 && ", "}
          <Waarde waarde={d} />
        </span>
      )),
    ],
    ...(project.detail?.year ? [["Opgeleverd in", project.detail.year] as [string, ReactNode]] : []),
    [
      "Live website",
      <a href={project.url} target="_blank" rel="noopener noreferrer">
        {host(project.url)}
      </a>,
    ],
  ];

  return (
    <>
      <h2 className="sr-only">Kernfeiten</h2>
      <dl className="hp-kernfeiten">
        {rijen.map(([label, inhoud]) => (
          <div key={label} data-breed={label === "Diensten" || label === "Live website" ? "" : undefined}>
            <dt>{label}</dt>
            <dd>{inhoud}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
