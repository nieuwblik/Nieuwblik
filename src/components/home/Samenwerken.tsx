import { useDarkNavSection } from "@/components/TabNav";
import { companyInfo } from "@/config/company";
import Golf, { maak } from "@/components/home/Golf";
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
const GOLF_BREED = maak(
  [[520, 560], [566, 478], [650, 422], [805, 376], [970, 300], [1153, 208], [1427, 128], [1690, 88], [1900, 72]],
  [[690, 570], [745, 500], [860, 448], [1006, 380], [1125, 318], [1249, 262], [1440, 218], [1690, 190], [1900, 180]],
  { vlak: [1812, 500], vlekken: [[640, 470, 200], [890, 380, 230, true], [1250, 220, 240], [1640, 135, 270, true]] },
);
/** Smalle laptop: de knoppen staan dicht naast Job, dus hier klimt de golf steiler, achter zijn rug. */
const GOLF_MIDDEN = maak(
  [[440, 560], [482, 474], [560, 410], [660, 356], [775, 246], [890, 142], [1080, 84], [1290, 56], [1520, 42]],
  [[600, 570], [650, 495], [715, 420], [775, 325], [835, 232], [940, 188], [1100, 162], [1300, 148], [1520, 140]],
  { vlak: [1440, 490], vlekken: [[540, 450, 170], [700, 350, 180, true], [950, 160, 200], [1290, 100, 230, true]] },
);
/** Smal: Job vult bijna de hele breedte; de golf is links onder en rechts boven zijn schouder te zien. */
const GOLF_SMAL = maak(
  [[-34, 385], [-8, 318], [60, 262], [170, 196], [285, 108], [430, 36]],
  [[50, 395], [80, 340], [150, 296], [240, 222], [325, 158], [430, 112]],
  { vlak: [390, 340], vlekken: [[20, 310, 90, true], [190, 230, 100], [350, 100, 100, true]] },
);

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
