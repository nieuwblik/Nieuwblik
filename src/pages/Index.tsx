import { faqPage } from "@/lib/structured-data";
import { algemeneFaqParen } from "@/data/algemeneFaq";
import Footer from "@/components/Footer";
import HomeNieuw from "@/components/home/HomeNieuw";
import SEOHead from "@/components/SEOHead";
import { companyInfo } from "@/config/company";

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
        <Footer cta={false} />
      </div>
    </div>
  );
};
export default Index;
