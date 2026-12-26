import { Link } from "@tanstack/react-router";

import ContactKlikMeting from "@/components/ContactKlikMeting";
import GoogleScore from "@/components/nieuw/GoogleScore";
import { WhatsAppIcoon } from "@/components/ZwevendeKnoppen";
import Pijl from "@/components/home/Pijl";
import Woordmerk from "@/components/home/Woordmerk";
import { companyInfo } from "@/config/company";
import duo750 from "@/assets/home/links-duo-750.webp";
import duo1500 from "@/assets/home/links-duo-1500.webp";
import "@/components/home/home.css";
import "@/components/nieuw/links.css";

/** Het bericht staat al klaar in WhatsApp: scheelt typen, en we zien meteen waar iemand vandaan komt. */
const APPJE = `${companyInfo.whatsapp}?text=${encodeURIComponent("Hoi Justin en Job, ik kom via Instagram en heb een vraag over een website.")}`;

/** De eerste link is de groene knop. */
const LINKS = [
  { titel: "Gratis website-analyse", naar: "/gratis-website-analyse" },
  { titel: "WhatsApp", naar: APPJE },
  { titel: "Portfolio", naar: "/portfolio" },
  { titel: "Prijzen", naar: "/prijzen" },
  { titel: "Over ons", naar: "/over-ons" },
  { titel: "Naar de website", naar: "/" },
];

/** De linkpagina voor Instagram en andere profielen: de foto loopt onderaan uit in de achtergrond, daaronder de links. */
const Links = () => (
  <div className="hn hk">
    <ContactKlikMeting />
    <main className="hk-kolom">
      <img className="hk-foto" src={duo750} srcSet={`${duo750} 750w, ${duo1500} 1500w`} sizes="(min-width: 560px) 32rem, 88vw" width={1500} height={1320} alt="Job denkt na en Justin wijst lachend naar je" fetchPriority="high" />
      <div className="hk-inhoud">
        <h1>
          <Woordmerk className="hk-merk" />
        </h1>
        <p>Websites, webshops &amp; branding voor ondernemers in heel Nederland.</p>
        <GoogleScore />
        <nav aria-label="Links">
          <ul>
            {LINKS.map(({ titel, naar }) => (
              <li key={titel}>
                {naar.startsWith("http") ? (
                  <a href={naar} target="_blank" rel="noopener noreferrer" className="hn-cta hk-link">
                    <span>{titel}</span>
                    <WhatsAppIcoon />
                    <Pijl />
                  </a>
                ) : (
                  <Link to={naar} className="hn-cta hk-link">
                    <span>{titel}</span>
                    <Pijl />
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </main>
  </div>
);

export default Links;
