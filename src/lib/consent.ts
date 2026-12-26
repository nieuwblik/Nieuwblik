/**
 * De cookiekeuze van de bezoeker. Google Analytics en Google Ads laden alleen na
 * "Accepteren". Zonder keuze of na "Weigeren" gaat er niets naar Google. Het script
 * zelf staat in routes/__root.tsx (GA_SCRIPT) en leest dezelfde sleutel, zodat een
 * eerdere keuze ook bij het eerste laden geldt.
 */
const SLEUTEL = "cookieConsent";
const GA_ID = "G-88JYD2S9FS";

/** Vraagt de cookiemelding om weer open te gaan, vanaf de cookiepagina. */
export const OPEN_COOKIEKEUZE = "nieuwblik:cookiekeuze";

type GoogleVenster = Window & {
  laadGoogle?: () => void;
  gtag?: (...args: unknown[]) => void;
  oaiq?: (...args: unknown[]) => void;
} & Record<string, unknown>;

const venster = () => window as unknown as GoogleVenster;

export function leesCookiekeuze(): string | null {
  try {
    return window.localStorage.getItem(SLEUTEL);
  } catch {
    return null;
  }
}

function bewaar(keuze: "accepted" | "declined") {
  try {
    window.localStorage.setItem(SLEUTEL, keuze);
  } catch {
    // Opslag geblokkeerd: de keuze geldt dan alleen voor dit bezoek.
  }
}

export function accepteerCookies() {
  bewaar("accepted");
  venster()[`ga-disable-${GA_ID}`] = false;
  venster().laadGoogle?.();
}

/**
 * Ook voor wie eerder accepteerde: Analytics stopt meteen met meten (het script kan
 * op deze pagina al geladen zijn) en de Analytics-cookies gaan weg, op het
 * hoofddomein waar ze zijn gezet.
 */
export function weigerCookies() {
  bewaar("declined");
  venster().oaiq?.("consent", false);
  venster().gtag?.("consent", "update", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
  });
  venster()[`ga-disable-${GA_ID}`] = true;
  const domein = window.location.hostname.replace(/^www\./, "");
  for (const cookie of document.cookie.split(";")) {
    const naam = cookie.split("=")[0]?.trim();
    if (!naam || !/^(_ga|_gid|_gat|_gcl)/.test(naam)) continue;
    document.cookie = `${naam}=; Max-Age=0; path=/`;
    document.cookie = `${naam}=; Max-Age=0; path=/; domain=.${domein}`;
  }
}

/**
 * Een aanvraag als conversie. Alleen gemeten met toestemming.
 */
export function meetAanvraag(formulier: string) {
  stuurMeting("generate_lead", { formulier });
  // ChatGPT-advertenties: alleen geladen na toestemming, anders bestaat oaiq niet.
  venster().oaiq?.("measure", "lead_created", { type: "customer_action" });
  if (formulier === "website-analyse") {
    venster().oaiq?.("measure", "custom", { type: "custom" }, { custom_event_name: "websitescanvoltooid" });
  }
}

export type ContactMethode = "telefoon" | "whatsapp" | "email";

/**
 * Een klik op bellen, WhatsApp of e-mail. Apart van generate_lead: een klik is
 * nog geen aanvraag, dus in Google Ads hoort dit een secundaire conversie te zijn.
 */
export function meetContactKlik(methode: ContactMethode, plek: string) {
  stuurMeting("contact_klik", { methode, plek });
}

function stuurMeting(naam: string, gegevens: Record<string, string>) {
  // Niet in de wachtrij zetten: die zou bij een latere toestemming alsnog verstuurd worden.
  if (leesCookiekeuze() !== "accepted") return;
  // Wie snel is, was er eerder dan het uitgestelde script: eerst laden, dan
  // staat de toestemming in de wachtrij vóór deze meting.
  venster().laadGoogle?.();
  venster().gtag?.("event", naam, gegevens);
}

/** Welke contactroute een link is, of null als het geen contactlink is. */
export function contactMethode(href: string): ContactMethode | null {
  if (/^tel:/i.test(href)) return "telefoon";
  if (/^mailto:/i.test(href)) return "email";
  if (/^https?:\/\/(wa\.me|api\.whatsapp\.com|(www\.)?whatsapp\.com)\//i.test(href)) return "whatsapp";
  return null;
}
