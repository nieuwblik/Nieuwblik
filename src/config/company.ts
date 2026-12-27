import { SITE_URL } from "./site";
import { PRIJZEN } from "./business";

// Centralized company information for Nieuwblik
// Used across Footer, legal pages, and structured data

export const companyInfo = {
  name: "Nieuwblik",
  legalName: "Nieuwblik",
  url: SITE_URL,
  
  // Address
  address: {
    street: "De Trompet 18H",
    postalCode: "1601 MK",
    city: "Enkhuizen",
    country: "NL",
    countryName: "Nederland",
    full: "De Trompet 18H, 1601 MK Enkhuizen",
    // Het Google Bedrijfsprofiel zelf (met routeknop en reviews), niet alleen het gebouw.
    googleMapsUrl: "https://www.google.com/maps?cid=3817182585058649266"
  },
  
  // Legal identifiers
  kvk: "99229781",
  btw: "NL005377205B80",
  
  // Contact
  email: "info@nieuwblik.com",
  phone: "+31 6 46253607",
  whatsapp: "https://wa.me/31646253607",
  
  // Social
  social: {
    linkedin: "https://www.linkedin.com/in/justin-slok-b8a3011b2/",
  },
  
  // Founders
  founders: ["Justin Slok", "Job"],
  foundingDate: "2023",
  
  // Description
  description: `Webdesign bureau in Enkhuizen. Websites en webshops op maat die snel laden en vindbaar zijn in Google én ChatGPT. Persoonlijk contact, vanaf €${PRIJZEN.starter}.`,
  slogan: "Digitale groei begint hier",
};

// Organization JSON-LD structured data
export const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${companyInfo.url}/#organization`,
  name: companyInfo.name,
  legalName: companyInfo.legalName,
  url: companyInfo.url,
  logo: `${companyInfo.url}/logo.png`,
  image: `${companyInfo.url}/og-image-v2.jpg`,
  description: companyInfo.description,
  slogan: companyInfo.slogan,
  foundingDate: companyInfo.foundingDate,
  address: {
    "@type": "PostalAddress",
    streetAddress: companyInfo.address.street,
    postalCode: companyInfo.address.postalCode,
    addressLocality: companyInfo.address.city,
    addressCountry: companyInfo.address.country,
  },
  contactPoint: {
    "@type": "ContactPoint",
    telephone: companyInfo.phone,
    email: companyInfo.email,
    contactType: "customer service",
    availableLanguage: ["Dutch", "English"],
  },
  // Het Google Bedrijfsprofiel erbij: zo koppelt Google site en profiel.
  sameAs: [
    companyInfo.social.linkedin,
    companyInfo.address.googleMapsUrl,
  ],
  // Dutch business identifiers
  taxID: companyInfo.btw,
  // KVK number in identifier
  identifier: {
    "@type": "PropertyValue",
    name: "KVK",
    value: companyInfo.kvk,
  },
};

// WebSite JSON-LD for sitelinks search box
export const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${companyInfo.url}/#website`,
  url: companyInfo.url,
  name: companyInfo.name,
  description: companyInfo.description,
  publisher: {
    "@id": `${companyInfo.url}/#organization`,
  },
  inLanguage: "nl-NL",
};

// LocalBusiness JSON-LD for local SEO
export const localBusinessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": `${companyInfo.url}/#localbusiness`,
  name: companyInfo.name,
  url: companyInfo.url,
  image: `${companyInfo.url}/og-image-v2.jpg`,
  description: companyInfo.description,
  telephone: companyInfo.phone,
  email: companyInfo.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: companyInfo.address.street,
    postalCode: companyInfo.address.postalCode,
    addressLocality: companyInfo.address.city,
    addressCountry: companyInfo.address.country,
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 52.7039,
    longitude: 5.2931,
  },
  areaServed: [
    { "@type": "Country", name: "Nederland" },
    { "@type": "AdministrativeArea", name: "West-Friesland" },
    { "@type": "City", name: "Enkhuizen" },
    { "@type": "City", name: "Hoorn" },
    { "@type": "City", name: "Medemblik" },
    { "@type": "City", name: "Bovenkarspel" },
    { "@type": "City", name: "Hoogkarspel" },
    { "@type": "City", name: "Andijk" },
    { "@type": "City", name: "Amsterdam" },
    { "@type": "City", name: "Alkmaar" },
  ],
  priceRange: "€€",
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:30",
      closes: "18:00",
    },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Diensten Nieuwblik",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Website op maat laten maken",
          url: `${companyInfo.url}/diensten/website-op-maat`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Webshop laten maken",
          url: `${companyInfo.url}/diensten/webshops`,
        },
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Lokale SEO Enkhuizen & West-Friesland",
          url: `${companyInfo.url}/seo-enkhuizen`,
        },
      },
    ],
  },
  // Het Google Bedrijfsprofiel erbij: zo koppelt Google site en profiel.
  sameAs: [
    companyInfo.social.linkedin,
    companyInfo.address.googleMapsUrl,
  ],
  hasMap: companyInfo.address.googleMapsUrl,
};

