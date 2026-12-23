import { PAKKETTEN, LEVERTIJD } from "@/config/business";
import { Link } from "@/lib/router-compat";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import Vinkjes from "@/components/nieuw/Vinkjes";
import { AnimatedButton } from "@/components/ui/animated-button";
import "@/components/nieuw/prijzen.css";

interface Aanbod {
  naam: string;
  voorWie: string;
  prijs: number | null;
  periode: string;
  knop: string;
  gekozen?: boolean;
  punten: string[];
}

const AANBOD: Aanbod[] = [
  {
    naam: PAKKETTEN.starter.naam,
    voorWie: "Voor zzp en kleine ondernemers",
    prijs: PAKKETTEN.starter.prijs,
    periode: "per website",
    knop: "Vraag offerte aan",
    punten: [
      "1 tot 5 pagina's",
      "Volledig responsive design",
      "Basis SEO en snelheidsoptimalisatie",
      "Contactformulier en Google Maps",
      `Live binnen ${LEVERTIJD.starter}`,
    ],
  },
  {
    naam: PAKKETTEN.professional.naam,
    voorWie: "Onze meest gekozen oplossing",
    prijs: PAKKETTEN.professional.prijs,
    periode: "per website",
    knop: "Vraag offerte aan",
    gekozen: true,
    punten: ["Tot 10 pagina's op maat", "Uitgebreide SEO en blogfunctie", "Koppelingen met externe tools"],
  },
  {
    naam: PAKKETTEN.opMaat.naam,
    voorWie: "Webshops en complexe projecten",
    prijs: null,
    periode: "op aanvraag",
    knop: "Plan een gesprek",
    punten: [
      "Onbeperkt pagina's en functies",
      "Op aanvraag een CMS om zelf te beheren",
      "Webshop met betaalkoppelingen",
      "Maatwerk integraties en API's",
      "Persoonlijke strategie en advies",
    ],
  },
];

/**
 * De pakketten op /prijzen. Naast elkaar delen ze hun rijen (subgrid in prijzen.css): naam, prijs, inhoud en knop beginnen overal
 * op dezelfde hoogte, zodat je ze in één blik vergelijkt.
 */
const PricingPackages = () => (
  <LichteSectie>
    <SectieKop
      titel="Pakketten die passen bij jouw groei"
      intro="Vaste vanaf-prijzen, geen verrassingen achteraf. Kies wat past en wij doen de rest."
    />
    <div className="pr-pakketten pr-pakketten--punten">
      <div className="hl-pakketten">
        {AANBOD.map((p) => (
          <article key={p.naam} aria-label={p.naam} className={`hl-pakket${p.gekozen ? " hl-paneel" : ""}`}>
            <div className="pr-kop">
              <p className="pr-naam">
                <strong>{p.naam}</strong>
                {p.gekozen && <span className="pr-gekozen">Meest gekozen</span>}
              </p>
              <p className="hp-zacht">{p.voorWie}</p>
            </div>
            <div className="pr-prijs">
              {p.prijs !== null && (
                <p className="pr-oud">
                  <s className="hp-zacht">€{Math.round(p.prijs / 0.75 / 10) * 10}</s> <span>25% korting</span>
                </p>
              )}
              <p className="hl-pakket__prijs">
                {p.prijs !== null ? (
                  <>
                    <span className="hp-zacht">vanaf</span> <strong>€{p.prijs}</strong>
                  </>
                ) : (
                  <strong className="pr-aanvraag">Op aanvraag</strong>
                )}
              </p>
              {p.periode !== "op aanvraag" && <p className="hp-zacht">{p.periode}</p>}
            </div>
            <Vinkjes items={p.punten} />
            <div className="hl-pakket__onder">
              <AnimatedButton to="/contact" variant={p.gekozen ? "solid" : "outline"}>
                {p.knop}
              </AnimatedButton>
            </div>
          </article>
        ))}
      </div>
    </div>
    <div className="hl-tekst hp-zacht pr-onder">
      <p>Alle prijzen exclusief btw · Hosting en domein optioneel</p>
      <p>
        Wil je weten wat de prijs van een website bepaalt? Lees <Link to="/wat-kost-een-website">wat een website kost in 2026</Link>.
      </p>
    </div>
  </LichteSectie>
);

export default PricingPackages;
