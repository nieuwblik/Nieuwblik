import { useEffect, useRef, useState } from "react";
import { useDarkNavSection } from "@/components/TabNav";
import { companyInfo } from "@/config/company";
import Lint from "@/components/home/Lint";
import job550 from "@/assets/home/job-samen-550.webp";
import job1100 from "@/assets/home/job-samen-1100.webp";

/**
 * De afsluiter, naar de laatste slide van de gepinde Instagram-post: Job in het midden, links de vraag in dezelfde stijl als
 * de hero (het woord in het lichte vlak) en rechts de twee manieren om contact te zoeken. Compact, zodat de knoppen
 * meteen in beeld zijn.
 *
 * Bij binnenkomst schuift Job omhoog en gaat het lichte vlak open. De server levert de eindstand; zonder JavaScript of met
 * minder beweging blijft die staan.
 */
const Samenwerken = () => {
  const sectie = useDarkNavSection<HTMLElement>();
  const beeld = useRef<HTMLDivElement>(null);
  const [wacht, setWacht] = useState(false);

  useEffect(() => {
    const el = beeld.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < window.innerHeight) return;
    setWacht(true);
    const kijker = new IntersectionObserver(
      ([e]) => {
        if (!e || (!e.isIntersecting && e.boundingClientRect.top > 0)) return;
        kijker.disconnect();
        setWacht(false);
      },
      { rootMargin: "0px 0px -35% 0px" },
    );
    kijker.observe(el);
    return () => kijker.disconnect();
  }, []);

  return (
    <section ref={sectie} className="hn-sectie hn-samen" data-wacht={wacht ? "" : undefined}>
      <div className="container">
        <div ref={beeld} className="hn-samen__beeld">
          {/* De groene baan uit de hero komt achter Jobs schouders vandaan en loopt in een vlakke boog via de rechterrand de sectie uit, ook op heel brede schermen. Maten in
              die van Job (352 breed): het midden van het vlak is zijn midden, 0 is de bovenkant van de foto. Hij begint
              hoog genoeg om nergens achter de uitloop van zijn shirt te vallen. */}
          <Lint
            className="hn-samen__lint"
            vlak={[2800, 1000]}
            breed={78}
            d="M1430 200C1560 178 1700 150 1900 122S2350 80 2700 66S3200 52 3600 48"
            vlekken={[[1560, 175, 210], [2000, 112, 260, true], [2650, 70, 300], [3300, 52, 320, true]]}
          />
          <img src={job550} srcSet={`${job550} 550w, ${job1100} 1100w`} sizes="(min-width: 1180px) 22rem, (min-width: 640px) 18rem, 56vw" width={1100} height={1334} alt="Job van Nieuwblik, met zijn armen over elkaar en een glimlach" loading="lazy" decoding="async" />
        </div>
        <div className="hn-samen__vraag">
          <h2>
            <span className="hn-samen__klein">Wil je ook</span>{" "}
            <span className="hn-samen__blok">
              <span>samenwerken?</span>
            </span>
          </h2>
          <div>
            <p className="hn-lead">Stuur ons een berichtje, meestal heb je dezelfde dag antwoord.</p>
            <div className="hn-acties">
              <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer" className="hn-cta">
                <span>Stuur een appje</span>
              </a>
              <a href={`tel:${companyInfo.phone.replace(/\s/g, "")}`} className="hn-cta hn-cta--lijn">
                <span>Bel {companyInfo.phone}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Samenwerken;
