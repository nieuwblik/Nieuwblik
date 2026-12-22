import type { CSSProperties } from "react";
import Footer from "@/components/Footer";
import { useBinnenkomst } from "@/components/home/useBinnenkomst";
import "@/components/home/home.css";

/** Per baan de hoogte van het licht (in procenten van de footer) en hoe sterk het is: samen één schuine gloed, het felst waar geen tekst staat. */
const BANEN = [[108, 0.35], [94, 0.6], [72, 0.9], [42, 1], [8, 0.95], [-2, 0.5], [-2, 0.3], [4, 0.22], [10, 0.16], [16, 0.1], [22, 0.06], [28, 0.04]] as const;

/**
 * De footer van de rebrand: staande banen met een schuine groene gloed op antraciet. Het licht staat bovenaan op de plek
 * waar de golf van "Wil je ook samenwerken?" de footer uit komt. Bij binnenkomst gaan de banen van links naar rechts aan.
 */
const VoetNieuw = () => {
  const [banen, wacht] = useBinnenkomst<HTMLDivElement>("0px 0px -12% 0px");
  return (
    <div className="hn-voet">
      <div ref={banen} className="hn-voet__banen" data-wacht={wacht ? "" : undefined} aria-hidden="true">
        {BANEN.map(([y, sterk], i) => (
          <i key={i} style={{ "--y": `${y}%`, "--sterk": sterk, "--i": i } as CSSProperties} />
        ))}
      </div>
      <Footer cta={false} />
    </div>
  );
};

export default VoetNieuw;
