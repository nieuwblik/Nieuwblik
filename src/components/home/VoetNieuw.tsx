import Footer from "@/components/Footer";
import Woordmerk from "@/components/home/Woordmerk";
import "@/components/home/home.css";

/** De footer van de rebrand: het logo over de volle breedte, daaronder de kolommen en onderin een zachte groene gloed. */
const VoetNieuw = () => (
  <div className="hn-voet">
    <div className="hn-voet__gloed" aria-hidden="true" />
    <div className="container">
      <Woordmerk />
    </div>
    <Footer cta={false} />
  </div>
);

export default VoetNieuw;
