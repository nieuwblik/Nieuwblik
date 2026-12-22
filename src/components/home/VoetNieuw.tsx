import Footer from "@/components/Footer";
import "@/components/home/home.css";

/** De footer van de rebrand: een lijn, daaronder de N met de kolommen en onderin een zachte groene gloed. */
const VoetNieuw = () => (
  <div className="hn-voet">
    <div className="hn-voet__gloed" aria-hidden="true" />
    <Footer cta={false} />
  </div>
);

export default VoetNieuw;
