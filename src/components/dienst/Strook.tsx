import type { ReactNode } from "react";
import { Kolommen } from "@/components/nieuw/Sectie";

export interface StrookItem {
  titel: string;
  /** Korte regel in het groen onder de tekst (optioneel). */
  sub?: ReactNode | undefined;
  tekst: ReactNode;
}

/** Een rij punten, elk onder een haarlijn. */
export const Strook = ({ items }: { items: StrookItem[] }) => <Kolommen items={items} />;
