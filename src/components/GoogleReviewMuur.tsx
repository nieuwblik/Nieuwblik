import { useDarkNavSection } from "@/components/TabNav";
import Reviews from "@/components/home/Reviews";

/** De reviewmuur van de homepage, met een eigen kop per pagina. */
const GoogleReviewMuur = ({ kop = "Wat onze klanten zeggen" }: { kop?: string }) => {
  const ref = useDarkNavSection<HTMLElement>();
  return (
    <section ref={ref} className="hn-sectie hn-bewijs">
      <Reviews kop={kop} />
    </section>
  );
};

export default GoogleReviewMuur;
