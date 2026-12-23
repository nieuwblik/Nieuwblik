import type { ReactNode } from "react";
import { BeeldBlok, BlokKop, BlokLijst, BlokTekst, fotoVoor } from "@/components/dienst/BeeldBlok";
import { LichteSectie } from "@/components/nieuw/Sectie";

interface BenefitListProps {
  h2: string;
  /** Optionele zin onder de kop. */
  intro?: string;
  items: { h3: string; text: string }[];
  /** Extra blok onder de lijst. */
  children?: ReactNode;
  /** Welke casefoto (volgorde per pagina) en aan welke kant. */
  beeld?: number;
  links?: boolean;
}

/**
 * "Waarom Nieuwblik" op de stads-, branche- en regiopagina's: een casefoto met ernaast de kop en de punten. De foto verschilt
 * per pagina (gekozen op de kop), zodat niet elke pagina met dezelfde case begint.
 */
const BenefitList = ({ h2, intro, items, children, beeld = 0, links = true }: BenefitListProps) => {
  const foto = fotoVoor(beeld, h2);
  const inhoud = (
    <>
      <BlokKop>{h2}</BlokKop>
      {intro && (
        <BlokTekst>
          <p>{intro}</p>
        </BlokTekst>
      )}
      <BlokLijst items={items} />
      {children}
    </>
  );
  if (!foto) return <LichteSectie>{inhoud}</LichteSectie>;
  return (
    <BeeldBlok foto={foto.foto} alt={foto.alt} slug={foto.slug} naam={foto.naam} links={links}>
      {inhoud}
    </BeeldBlok>
  );
};

export default BenefitList;
