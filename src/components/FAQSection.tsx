import type { ReactNode } from "react";
import Vragen from "@/components/home/Vragen";
import { LichteSectie } from "@/components/nieuw/Sectie";
import { ALGEMENE_FAQ } from "@/data/algemeneFaq";

/** De vragen als eigen sectie: de lijst en het vaste antwoordvak van de homepage. Zonder vragen de algemene. */
const FAQSection = ({
  vragen = ALGEMENE_FAQ,
  kop = "Veelgestelde vragen",
  actie,
}: {
  vragen?: { question: string; answer: string }[];
  kop?: string;
  /** Onder de lijst, bijvoorbeeld een knop. */
  actie?: ReactNode;
}) => (
  <LichteSectie>
    <Vragen vragen={vragen} kop={kop} actie={actie} />
  </LichteSectie>
);

export default FAQSection;
