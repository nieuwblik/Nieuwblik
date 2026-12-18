import Footer from "@/components/Footer";
import "@/components/home/home.css";
import voet960 from "@/assets/home/voet-960.webp";
import voet1600 from "@/assets/home/voet-1600.webp";
import voet2560 from "@/assets/home/voet-2560.webp";

/** De footer van de rebrand: de gewone footer op antraciet met de leisteenfoto erachter. */
const VoetNieuw = () => (
  <div className="hn-voet">
    <img className="hn-voet__foto" src={voet1600} srcSet={`${voet960} 960w, ${voet1600} 1600w, ${voet2560} 2560w`} sizes="(max-width: 1023px) 240vw, 100vw" width={2560} height={1433} alt="" loading="lazy" decoding="async" />
    <Footer cta={false} />
  </div>
);

export default VoetNieuw;
