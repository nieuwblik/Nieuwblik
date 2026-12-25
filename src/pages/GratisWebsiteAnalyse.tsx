import { memo, useCallback, useEffect, useRef, useState, type RefObject } from "react";

import AnalyseOnderdelen from "@/components/AnalyseOnderdelen";
import AnalyseWerkwijze from "@/components/AnalyseWerkwijze";
import Breadcrumb from "@/components/Breadcrumb";
import CaseGrid from "@/components/CaseGrid";
import FAQSection from "@/components/FAQSection";
import GoogleReviewMuur from "@/components/GoogleReviewMuur";
import SEOHead from "@/components/SEOHead";
import Samenwerken from "@/components/home/Samenwerken";
import GoogleScore from "@/components/nieuw/GoogleScore";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie, SectieKop } from "@/components/nieuw/Sectie";
import { AnimatedButton } from "@/components/ui/animated-button";
import { companyInfo } from "@/config/company";
import { SITE_URL } from "@/config/site";
import { projects } from "@/data/projects";
import { useGereed } from "@/lib/useGereed";
import { useNavigate } from "@/lib/router-compat";
import "@/components/nieuw/contact.css";
import "@/components/nieuw/analyse.css";

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  website: string;
  /** Lokveld: onzichtbaar voor mensen, spambots vullen het in. */
  kenmerk: string;
}

type Fouten = Partial<Record<keyof FormState, string>>;

const vragen = [
  {
    question: "Is het echt gratis?",
    answer: "Ja. De analyse kost niets en je zit nergens aan vast.",
  },
  {
    question: "Wat krijg ik precies?",
    answer:
      "Je krijgt per mail een PDF met de uitwerking van je vindbaarheid, mobiele weergave, design en teksten, met concrete verbeterpunten.",
  },
  {
    question: "Wanneer heb ik de analyse?",
    answer: "Binnen 1 werkdag na je aanvraag.",
  },
  {
    question: "Moet ik daarna iets afnemen?",
    answer:
      "Nee. Je mag de punten zelf oppakken of door iemand anders laten doen. Wil je hulp van ons, dan krijg je eerst een vaste prijs.",
  },
  {
    question: "Waarom is het gratis?",
    answer:
      "Zo laten we zien hoe we naar websites kijken. Bevalt dat, dan praten we verder. Zo niet, dan heb je in elk geval bruikbare verbeterpunten.",
  },
];

const CASES = ["feigro-dakwerken", "taxi-drechterland"];
const cases = CASES.flatMap((slug) => projects.filter((p) => p.slug === slug));

/** Dezelfde regel als de serverfunctie, zodat een fout hier al zichtbaar wordt. */
const TELEFOON = /^[0-9+\s\-()]{10,20}$/;
const WEBSITE = /^(https?:\/\/)?[^\s/.]+(\.[^\s/.]+)+(\/\S*)?$/i;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function controleer(data: FormState): Fouten {
  const fouten: Fouten = {};
  if (!WEBSITE.test(data.website.trim())) fouten.website = "Vul het adres van je website in, bijvoorbeeld jouwbedrijf.nl.";
  if (data.fullName.trim().length < 2) fouten.fullName = "Vul je naam in.";
  if (!EMAIL.test(data.email.trim())) fouten.email = "Vul een geldig e-mailadres in.";
  if (data.phone.trim() && !TELEFOON.test(data.phone.trim())) fouten.phone = "Vul een geldig telefoonnummer in, of laat dit veld leeg.";
  return fouten;
}

/** De herkomst uit de advertentielink, zodat je in Aanvragen ziet waar iemand vandaan komt. */
function bronUitUrl(): string {
  const params = new URLSearchParams(window.location.search);
  // gbraid en wbraid: de klik-id's die Google Ads op iPhones gebruikt in plaats van gclid.
  return ["utm_source", "utm_medium", "utm_campaign", "utm_term", "gclid", "gbraid", "wbraid"]
    .flatMap((sleutel) => {
      const waarde = params.get(sleutel);
      return waarde ? [`${sleutel}=${waarde.slice(0, 120)}`] : [];
    })
    .join(", ");
}

const Veld = ({
  id,
  label,
  fout,
  breed = false,
  children,
}: {
  id: string;
  label: string;
  fout?: string | undefined;
  /** Over de volle breedte, ook als het formulier twee kolommen heeft. */
  breed?: boolean;
  children: React.ReactNode;
}) => (
  <div className={breed ? "hp-form__heel" : undefined}>
    <label htmlFor={id}>{label}</label>
    {children}
    {fout && (
      <p id={`${id}-fout`} className="hp-form__fout">
        {fout}
      </p>
    )}
  </div>
);

/**
 * Alles onder de hero. Staat los van de pagina zodat typen in het formulier deze
 * secties niet opnieuw rendert; op een traag toestel voel je dat bij elke toets.
 */
const Onderkant = memo(({ onKnop }: { onKnop: () => void }) => (
  <>
    <AnalyseWerkwijze onKnop={onKnop} />

    <LichteSectie id="onderdelen" className="ha-zinnen">
      <SectieKop titel="We lopen je website door zoals een klant dat doet. Word je gevonden, werkt je site op de telefoon, oogt hij verzorgd en snappen bezoekers meteen wat je doet?" />
      <AnalyseOnderdelen />
    </LichteSectie>

    <LichteSectie className="ha-zinnen">
      <SectieKop titel="Recent werk voor ondernemers in heel Nederland. Van dakdekker tot taxibedrijf: elke site op maat ontworpen, snel en goed vindbaar." />
      <div className="hp-analyse-cases">
        <CaseGrid projects={cases} />
      </div>
    </LichteSectie>

    <GoogleReviewMuur />

    {/* Hier komt het voorbeeldrapport zodra de PDF klaar is. */}

    <FAQSection
      vragen={vragen}
      actie={
        <>
          <p className="ha-vraagtekst hp-zacht">Alles wat je wilt weten voordat je de analyse aanvraagt.</p>
          <AnimatedButton onClick={onKnop}>Ontvang mijn gratis analyse</AnimatedButton>
        </>
      }
    />

    <Samenwerken />
  </>
));

/**
 * Zet de klasse form-in-beeld op <html> zolang het formulier in beeld is. Op de
 * telefoon wijkt de zwevende knop dan, anders dekt hij de privacylink af (zie
 * styles.css). Alleen een klasse en geen state: de pagina hoeft niet opnieuw te renderen.
 */
const useFormInBeeld = (formRef: RefObject<HTMLFormElement | null>) => {
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const html = document.documentElement;
    const waarnemer = new IntersectionObserver(([item]) =>
      html.classList.toggle("form-in-beeld", Boolean(item?.isIntersecting)),
    );
    waarnemer.observe(form);
    return () => {
      waarnemer.disconnect();
      html.classList.remove("form-in-beeld");
    };
  }, [formRef]);
};

const GratisWebsiteAnalyse = () => {
  const navigate = useNavigate();
  const formRef = useRef<HTMLFormElement>(null);
  useFormInBeeld(formRef);
  // Een ref en geen state: een dubbele tik valt binnen dezelfde render.
  const verstuurt = useRef(false);
  const gereed = useGereed();
  const [bezig, setBezig] = useState(false);
  const [fouten, setFouten] = useState<Fouten>({});
  const [verzendFout, setVerzendFout] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormState>({
    fullName: "",
    email: "",
    phone: "",
    website: "",
    kenmerk: "",
  });

  // Wat iemand al typte voordat React de pagina overnam, staat wel in beeld maar nog niet in de state.
  useEffect(() => {
    const form = formRef.current;
    if (!form) return;
    const getypt = Object.fromEntries([...new FormData(form)].filter(([, waarde]) => waarde));
    if (Object.keys(getypt).length) setFormData((prev) => ({ ...prev, ...getypt }));
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setFouten((prev) => ({ ...prev, [name]: undefined }));
  };

  const naarFormulier = useCallback(() => {
    const form = formRef.current;
    if (!form) return;
    form.scrollIntoView({ behavior: "smooth", block: "center" });
    form.querySelector<HTMLInputElement>("#website")?.focus({ preventScroll: true });
  }, []);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (verstuurt.current) return;

    const gevonden = controleer(formData);
    setFouten(gevonden);
    setVerzendFout(null);
    const eerste = Object.keys(gevonden)[0];
    if (eerste) {
      formRef.current?.querySelector<HTMLInputElement>(`#${eerste}`)?.focus();
      return;
    }

    verstuurt.current = true;
    setBezig(true);
    try {
      // Supabase pas in de browser laden: de client is een CommonJS-bundel en
      // mag niet in de servergraaf terechtkomen (SSR-fout "exports is not defined").
      const { supabase } = await import("@/integrations/supabase/client");
      const bron = bronUitUrl();
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone.trim() || undefined,
          notes: [
            "Aanvraag: Gratis website-analyse",
            `Website: ${formData.website.trim()}`,
            bron && `Bron: ${bron}`,
          ]
            .filter(Boolean)
            .join("\n"),
          subject: "Aanvraag website analyse",
          kenmerk: formData.kenmerk,
        },
      });

      if (error) throw error;

      // Alleen de bedankpagina na een echte aanvraag telt als conversie.
      try {
        window.sessionStorage.setItem("analyseVerstuurd", "1");
      } catch {
        // Opslag geblokkeerd: de aanvraag zelf is binnen, alleen de meting vervalt.
      }
      navigate("/bedankt-analyse");
    } catch (fout) {
      const status = (fout as { context?: { status?: number } })?.context?.status;
      setVerzendFout(
        status === 429
          ? "Je hebt het formulier te vaak verstuurd. Stuur ons gerust even een appje."
          : "Versturen lukte niet. Probeer het opnieuw of stuur ons een appje.",
      );
      verstuurt.current = false;
      setBezig(false);
    }
  };

  const url = `${SITE_URL}/gratis-website-analyse`;
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${url}#service`,
        name: "Gratis website-analyse",
        description:
          "Gratis analyse van je website op vindbaarheid, mobiele weergave, design en teksten. Binnen 1 werkdag per mail als PDF.",
        provider: { "@type": "Organization", name: companyInfo.name, url: companyInfo.url },
        areaServed: { "@type": "Country", name: "Nederland" },
      },
      {
        "@type": "FAQPage",
        mainEntity: vragen.map((v) => ({
          "@type": "Question",
          name: v.question,
          acceptedAnswer: { "@type": "Answer", text: v.answer },
        })),
      },
    ],
  };

  return (
    <PaginaNieuw>
      <SEOHead
        title="Gratis website-analyse binnen 1 werkdag | Nieuwblik"
        description="Laat je website gratis nakijken. Binnen 1 werkdag krijg je een PDF met verbeterpunten voor vindbaarheid, mobiel, design en teksten. Vrijblijvend."
        keywords="gratis website analyse, website check, SEO scan, website laten checken"
        canonicalUrl={url}
        structuredData={structuredData}
        breadcrumbs={[
          { name: "Home", url: SITE_URL },
          { name: "Gratis website-analyse", url },
        ]}
      />

      <>
        <PaginaKop
          className="hp-kop--form"
          golf
          titel="Laat je website"
          woord="gratis nakijken"
          intro="Binnen 1 werkdag krijg je per mail een PDF met wat er beter kan aan je vindbaarheid, mobiele weergave, design en teksten."
          beeld={
            <div className="hp-formvak">
              <form ref={formRef} onSubmit={(e) => void handleSubmit(e)} noValidate className="hp-form">
                <h2>Vraag je gratis analyse aan</h2>
                <div className="hp-form__velden">
                  <Veld id="website" label="Je website" fout={fouten.website} breed>
                    <input
                      id="website"
                      name="website"
                      type="text"
                      inputMode="url"
                      autoComplete="url"
                      autoCapitalize="none"
                      autoCorrect="off"
                      spellCheck={false}
                      value={formData.website}
                      onChange={handleChange}
                      aria-invalid={Boolean(fouten.website)}
                      aria-describedby={fouten.website ? "website-fout" : undefined}
                      placeholder="jouwbedrijf.nl"
                    />
                  </Veld>
                  <Veld id="fullName" label="Naam" fout={fouten.fullName}>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      value={formData.fullName}
                      onChange={handleChange}
                      aria-invalid={Boolean(fouten.fullName)}
                      aria-describedby={fouten.fullName ? "fullName-fout" : undefined}
                    />
                  </Veld>
                  <Veld id="email" label="E-mailadres" fout={fouten.email}>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      autoCapitalize="none"
                      value={formData.email}
                      onChange={handleChange}
                      aria-invalid={Boolean(fouten.email)}
                      aria-describedby={fouten.email ? "email-fout" : undefined}
                    />
                  </Veld>
                  <Veld id="phone" label="Telefoonnummer (optioneel)" fout={fouten.phone} breed>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={formData.phone}
                      onChange={handleChange}
                      aria-invalid={Boolean(fouten.phone)}
                      aria-describedby={fouten.phone ? "phone-fout" : undefined}
                    />
                  </Veld>

                </div>

                {/* Lokveld tegen spam: buiten beeld en niet bereikbaar met Tab. */}
                <div className="absolute -left-[9999px] h-px w-px overflow-hidden" aria-hidden="true">
                  <label htmlFor="kenmerk">Laat dit veld leeg</label>
                  <input
                    id="kenmerk"
                    name="kenmerk"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.kenmerk}
                    onChange={handleChange}
                  />
                </div>

                {verzendFout && (
                  <p role="alert" className="hp-form__fout">
                    {verzendFout}{" "}
                    <a href={companyInfo.whatsapp} target="_blank" rel="noopener noreferrer">
                      Naar WhatsApp
                    </a>
                  </p>
                )}

                <div className="hp-form__klaar">
                  <AnimatedButton type={gereed ? "submit" : "button"} disabled={bezig}>
                    {bezig ? "Versturen..." : "Ontvang mijn gratis analyse"}
                  </AnimatedButton>
                </div>
              </form>
            </div>
          }
        >
          <GoogleScore />
          <Breadcrumb items={[{ label: "Gratis website-analyse", path: "/gratis-website-analyse" }]} />
        </PaginaKop>

        <Onderkant onKnop={naarFormulier} />
      </>
    </PaginaNieuw>
  );
};

export default GratisWebsiteAnalyse;
