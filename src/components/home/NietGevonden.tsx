import { Link } from "@/lib/router-compat";
import { useDarkNavSection } from "@/components/TabNav";
import Code404 from "@/components/home/Code404";
import Scan from "@/components/home/Scan";
import VoetNieuw from "@/components/home/VoetNieuw";
import justin from "@/assets/home/scan-justin.webp";
import job from "@/assets/home/scan-job.webp";

/**
 * De 404-pagina: de cijfers als broncode (Code404), met Justin links en Job rechts als 3D-scan in
 * de beginstand van een figuur waar nog niemand iets mee heeft gedaan. De beelden zijn gerenderd
 * uit echte 3D-modellen (bronnen: D:\Nieuwblik\Foto's Nieuwblik\AI-fotoshoot\*-3d.glb).
 */
const NietGevonden = () => {
  const donker = useDarkNavSection<HTMLDivElement>();
  return (
    <>
      <div ref={donker} className="hn ng">
        <div className="ng-raster">
          <Code404 className="ng-code" />
          <div className="ng-figuur ng-figuur--justin">
            <Scan src={justin} width={513} height={1108} alt="3D-scan van Justin, met zijn armen half omlaag" beurt={0} />
          </div>
          <div className="ng-figuur ng-figuur--job">
            <Scan src={job} width={524} height={1106} alt="3D-scan van Job, met zijn armen half omlaag" beurt={1} />
          </div>
          <div className="ng-tekst">
            <h1 className="hn-kop">
              <span className="sr-only">404: </span>Pagina niet gevonden
            </h1>
            <p>Oeps! De pagina die je zoekt bestaat niet of is verplaatst. Geen zorgen, we helpen je graag op weg.</p>
            <div className="hn-acties">
              <Link to="/" className="hn-cta">
                <span>Terug naar Home</span>
              </Link>
              <Link to="/contact" className="hn-cta hn-cta--lijn">
                <span>Neem Contact Op</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <VoetNieuw />
    </>
  );
};

export default NietGevonden;
