import CaseGrid from "@/components/CaseGrid";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import { AnimatedButton } from "@/components/ui/animated-button";
import { kiesCases } from "@/lib/cases";

const SLUGS = ["pride-mobility-europe", "quantum-rehab-europe", "esveld-installatie", "bushido-shop", "vv-madjoe", "mhb-techniek"];

/** Portfolioblik op de SEO-stadspagina's, in het raster van de portfoliopagina. */
const SeoPortfolio = ({ stad, slugs = SLUGS, intro }: { stad?: string; slugs?: string[]; intro?: string }) => (
  <LichteSectie>
    <SectieKop
      titel="Een blik op ons werk"
      intro={intro ?? `Dit bouwden we voor ondernemers die net als jij in ${stad} beter gevonden willen worden.`}
      actie={<AnimatedButton to="/portfolio">Bekijk het hele portfolio</AnimatedButton>}
    />
    <CaseGrid projects={kiesCases(slugs, Math.max(6, slugs.length))} />
  </LichteSectie>
);

export default SeoPortfolio;
