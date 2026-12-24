import type { ReactNode } from "react";
import CaseGrid from "@/components/CaseGrid";
import Vragen from "@/components/home/Vragen";
import { DonkereSectie, LichteSectie, Rijen, SectieKop } from "@/components/nieuw/Sectie";
import { AnimatedButton } from "@/components/ui/animated-button";
import type { Project } from "@/data/projects";
import "@/components/nieuw/diensten.css";

/* Secties die de dienstpagina's in services/ delen. */

/** De werkwijze: de kop links, de stappen rechts, op een donker vlak. */
export const Werkwijze = ({ titel, intro, stappen }: { titel: ReactNode; intro: string; stappen: { title: string; description: string }[] }) => (
  <DonkereSectie>
    <div className="hl-duo">
      <SectieKop titel={titel} intro={intro} />
      <Rijen items={stappen.map((s) => ({ titel: s.title, tekst: s.description }))} genummerd />
    </div>
  </DonkereSectie>
);

/** Vier recente cases naast elkaar, met de knop naar het portfolio. */
export const VierCases = ({ titel, intro, cases }: { titel: string; intro?: string; cases: Project[] }) => (
  <LichteSectie className="dv-vier">
    <SectieKop titel={titel} {...(intro && { intro })} actie={<AnimatedButton to="/portfolio">Bekijk alle projecten</AnimatedButton>} />
    <CaseGrid projects={cases} />
  </LichteSectie>
);

/** De vragen met een korte zin onder de kop en de knop naar de analyse onder de lijst. */
export const VragenMetIntro = ({
  vragen,
  kop = "Veelgestelde vragen",
  intro = "Duidelijke, eerlijke antwoorden zodat je precies weet waar je aan toe bent. Geen verrassingen, alleen resultaat.",
}: {
  vragen: { question: string; answer: string }[];
  kop?: string;
  intro?: string;
}) => (
  <LichteSectie className="dv-vragen">
    <Vragen
      kop={kop}
      vragen={vragen}
      actie={
        <>
          <p className="dv-vragen__intro hp-zacht">{intro}</p>
          <AnimatedButton to="/gratis-website-analyse">Gratis website-analyse</AnimatedButton>
        </>
      }
    />
  </LichteSectie>
);
