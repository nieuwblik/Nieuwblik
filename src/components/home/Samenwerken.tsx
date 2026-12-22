import { useDarkNavSection } from "@/components/TabNav";
import { companyInfo } from "@/config/company";
import Golf, { boog } from "@/components/home/Golf";
import { useBinnenkomst } from "@/components/home/useBinnenkomst";
import job550 from "@/assets/home/job-samen-550.webp";
import job1100 from "@/assets/home/job-samen-1100.webp";

/**
 * De afsluiter, naar de laatste slide van de gepinde Instagram-post: Job in het midden, links de vraag in dezelfde stijl als
 * de hero (het woord in het lichte vlak) en rechts de twee manieren om contact te zoeken. Compact, zodat de knoppen
 * meteen in beeld zijn.
 * Job staat op de bovenkant van de footer.
 *
 * Bij binnenkomst schuift eerst Job omhoog; daarna trekt de groene golf uit de hero achter hem langs van links naar rechts.
 * De server levert de eindstand; zonder JavaScript of met minder beweging blijft die staan.
 */
/** De golf komt links van Job uit de footer omhoog, gaat achter hem langs en loopt boven de knoppen naar rechts uit. */
const GOLF_BREED = boog([1812, 500], [[575, 600], [790, 400], [1130, 140], [1900, 118]], [92, 112], [[0.14, 210, true], [0.45, 270], [0.66, 270], [0.8, 270], [0.95, 300, true]]);
/** Smalle laptop: de knoppen staan dicht naast Job, dus hier klimt de golf steiler, achter zijn rug. */
const GOLF_MIDDEN = boog([1440, 490], [[440, 600], [600, 370], [735, 48], [1520, 70]], [76, 96], [[0.14, 180, true], [0.45, 220], [0.66, 230], [0.8, 230], [0.95, 260, true]]);
/** Smal: Job vult bijna de hele breedte; de golf is links onder en rechts boven zijn schouder te zien. */
const GOLF_SMAL = boog([390, 340], [[-30, 370], [110, 270], [230, 130], [430, 70]], [74, 82], [[0.12, 100, true], [0.5, 120], [0.92, 110, true]]);

const Samenwerken = () => {
  const sectie = useDarkNavSection<HTMLElement>();
  const [beeld, wachtJob] = useBinnenkomst<HTMLDivElement>("0px 0px -30% 0px");
  // De vraag staat op brede schermen vlak boven de footer en moet dus eerder meedoen dan Job.
  const [vraag, wachtVraag] = useBinnenkomst<HTMLHeadingElement>("0px 0px -8% 0px");

  return (
    <section ref={sectie} className="hn-sectie hn-samen">
      <Golf vorm={GOLF_BREED} wacht={wachtJob} na={0.65} className="hn-samen__golf hn-samen__golf--breed" />
      <Golf vorm={GOLF_MIDDEN} wacht={wachtJob} na={0.65} className="hn-samen__golf hn-samen__golf--midden" />
      <div className="container">
        <div ref={beeld} className="hn-samen__beeld" data-wacht={wachtJob ? "" : undefined}>
          <Golf vorm={GOLF_SMAL} wacht={wachtJob} na={0.65} className="hn-samen__golf hn-samen__golf--smal" />
          <img src={job550} srcSet={`${job550} 550w, ${job1100} 1100w`} sizes="(min-width: 1180px) 22rem, (min-width: 440px) 20rem, 72vw" width={1100} height={1330} alt="Job van Nieuwblik, met zijn armen over elkaar en een glimlach" loading="lazy" decoding="async" />
        </div>
        <div className="hn-samen__vraag">
          <h2 ref={vraag} data-wacht={wachtVraag ? "" : undefined}>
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
