import { faqPage } from "@/lib/structured-data";
import { algemeneFaqParen } from "@/data/algemeneFaq";
import Footer from "@/components/Footer";
import HomeNieuw from "@/components/home/HomeNieuw";
import SEOHead from "@/components/SEOHead";
import { companyInfo } from "@/config/company";
import voet960 from "@/assets/home/voet-960.webp";
import voet1600 from "@/assets/home/voet-1600.webp";
import voet2560 from "@/assets/home/voet-2560.webp";

const Index = () => {
  // Zelfde vragen als de zichtbare FAQ (src/data/algemeneFaq.ts).
  const faqJsonLd = faqPage(algemeneFaqParen());

  return (
    <div className="min-h-screen bg-[#1d1f20]">
      <SEOHead
        title="Webdesign Bureau Enkhuizen | Websites & Webshops - Nieuwblik"
        description={companyInfo.description}
        canonicalUrl={`${companyInfo.url}/`}
        includeOrganizationSchema={true}
        includeLocalBusinessSchema={true}
        structuredData={faqJsonLd}
      />
      <HomeNieuw />
      <div className="hn-voet">
        <img className="hn-voet__foto" src={voet1600} srcSet={`${voet960} 960w, ${voet1600} 1600w, ${voet2560} 2560w`} sizes="(max-width: 1023px) 240vw, 100vw" width={2560} height={1433} alt="" loading="lazy" decoding="async" />
        <Footer cta={false} />
      </div>
    </div>
  );
};
export default Index;
