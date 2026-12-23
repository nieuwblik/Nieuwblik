import { useId, useState } from "react";
import { Check } from "lucide-react";
import { companyInfo } from "@/config/company";
import { HOSTING_PER_MAAND, euroMetCenten, euroTeken } from "@/config/business";
import { EXTRAS, SITE_TYPES, berekenIndicatie, type Extra, type SiteType } from "@/lib/kostenCalculator";
import { AnimatedButton } from "@/components/ui/animated-button";
import "@/components/nieuw/landing.css";
import "@/components/nieuw/prijzen.css";

/**
 * Links de keuzes, rechts de prijsindicatie in een donker vlak. Gewone keuzerondjes en vinkjes, dus de pijltjestoetsen en de
 * spatiebalk werken vanzelf. Kiezen verandert alleen kleur en bedrag, nooit de hoogte.
 */
export default function KostenCalculator() {
  const id = useId();
  const [type, setType] = useState<SiteType>("starter");
  const [extras, setExtras] = useState<Extra[]>([]);
  const { van, tot } = berekenIndicatie(type, extras);

  const toggle = (e: Extra) => setExtras((huidig) => (huidig.includes(e) ? huidig.filter((x) => x !== e) : [...huidig, e]));

  const bericht = [
    "Hoi Nieuwblik, ik heb de kosten calculator ingevuld:",
    `Soort: ${SITE_TYPES[type].label}`,
    extras.length ? `Extra's: ${extras.map((e) => EXTRAS[e].label).join(", ")}` : "Extra's: geen",
    `Indicatie: ${euroTeken(van)} tot ${euroTeken(tot)}`,
    "Kunnen jullie een vaste prijs voor me maken?",
  ].join("\n");
  const whatsapp = `${companyInfo.whatsapp}?text=${encodeURIComponent(bericht)}`;
  const mail = `mailto:${companyInfo.email}?subject=${encodeURIComponent("Prijsindicatie website")}&body=${encodeURIComponent(bericht)}`;

  return (
    <div className="pr-calc">
      <div>
        <h3 id={`${id}soort`}>1. Wat voor site wil je?</h3>
        <div className="pr-soort" role="radiogroup" aria-labelledby={`${id}soort`}>
          {(Object.keys(SITE_TYPES) as SiteType[]).map((t) => (
            <label key={t}>
              <input type="radio" name={`${id}soort`} value={t} checked={type === t} onChange={() => setType(t)} />
              <span>
                <strong>{SITE_TYPES[t].label}</strong> <span>{SITE_TYPES[t].uitleg}</span>
              </span>
            </label>
          ))}
        </div>

        <h3 id={`${id}extra`}>2. Wat heb je nog meer nodig?</h3>
        <div className="pr-extra" role="group" aria-labelledby={`${id}extra`}>
          {(Object.keys(EXTRAS) as Extra[]).map((e) => (
            <label key={e}>
              <input type="checkbox" checked={extras.includes(e)} onChange={() => toggle(e)} />
              <span className="pr-vak">
                <Check strokeWidth={3} aria-hidden="true" />
              </span>
              <span>{EXTRAS[e].label}</span>
            </label>
          ))}
        </div>
      </div>

      <div className="hl-paneel pr-uitkomst" aria-live="polite">
        <p>Jouw prijsindicatie</p>
        <p className="pr-bedrag">
          <strong>{euroTeken(van)}</strong> <span>tot {euroTeken(tot)}</span>
        </p>
        <p className="hp-zacht">
          Eenmalig, excl. btw. Hosting met basisonderhoud is optioneel, vanaf {euroMetCenten(HOSTING_PER_MAAND)} per maand. Na een kort gesprek krijg je een vaste prijs.
        </p>
        <div className="pr-uitkomst__knoppen">
          <AnimatedButton href={whatsapp}>Stuur via WhatsApp</AnimatedButton>
          <a href={mail} className="hn-cta hn-cta--lijn">
            <span>Stuur per e-mail</span>
          </a>
        </div>
      </div>
    </div>
  );
}
