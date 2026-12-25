import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import { toast } from "sonner";
import { meetAanvraag } from "@/lib/consent";
import "@/components/nieuw/contact.css";

type ProjectType = "website" | "webshop" | "refresh" | "anders";
type BudgetRange = "990-2000" | "2000-4000" | "meer-dan-4000" | "weet-niet";

interface FormData {
  projectType: ProjectType | null;
  description: string;
  extraServices: string[];
  budget: BudgetRange | null;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  notes: string;
}

const projectOptions = [
  { value: "website" as ProjectType, label: "Website" },
  { value: "webshop" as ProjectType, label: "Webshop" },
  { value: "refresh" as ProjectType, label: "Bestaande website opfrissen" },
  { value: "anders" as ProjectType, label: "Anders" },
];

/** `uitleg` staat klein onder de keuze en gaat tussen haakjes mee in de mail. */
const extraServiceOptions: { value: string; label: string; uitleg?: string }[] = [
  { value: "seo", label: "Vindbaar in zoekmachines", uitleg: "Google, Bing, Yahoo, DuckDuckGo en overige" },
  { value: "ai", label: "Vindbaar in AI-modellen", uitleg: "ChatGPT, Gemini, Claude, Perplexity, Copilot en Le Chat" },
  { value: "logo", label: "Logo laten ontwerpen" },
  { value: "social", label: "Social media marketing" },
];

const budgetOptions = [
  { value: "990-2000" as BudgetRange, label: "€990 - €2.000" },
  { value: "2000-4000" as BudgetRange, label: "€2.000 - €4.000" },
  { value: "meer-dan-4000" as BudgetRange, label: "Meer dan €4.000" },
  { value: "weet-niet" as BudgetRange, label: "Weet ik nog niet" },
];

const VELDEN = [
  { id: "fullName", label: "Naam *", type: "text", verplicht: true, voorbeeld: "Jan de Vries", vul: "name", toetsen: "text" },
  { id: "email", label: "E-mailadres *", type: "email", verplicht: true, voorbeeld: "jan@voorbeeld.nl", vul: "email", toetsen: "email" },
  { id: "phone", label: "Telefoonnummer", type: "tel", verplicht: false, voorbeeld: "Optioneel", vul: "tel", toetsen: "tel" },
] as const;

const STAPPEN = 5;

/**
 * Het projectformulier stelt één vraag per keer: wat, budget, extra's, een korte wens en als laatste de gegevens.
 * Een tik op een antwoord gaat meteen door; met het toetsenbord kies je met de pijltjes en ga je verder met Enter.
 * De keuzes zijn gewone keuzerondjes en vinkjes in de vorm van een vlak, dus ze werken ook met een schermlezer.
 */
const ContactForm = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  // Bij het wisselen van vraag gaat de focus mee; niet bij het laden.
  const boven = useRef<HTMLParagraphElement>(null);
  const vraag = useRef<HTMLFormElement>(null);
  const gewisseld = useRef(false);
  const straks = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(straks.current), []);
  useEffect(() => {
    if (!gewisseld.current) return;
    // Met muis en toetsenbord staat de cursor meteen in het antwoord. Op een aanraakscherm niet:
    // daar zou het toetsenbord ongevraagd over de vraag schuiven.
    const fijn = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const veld = fijn ? vraag.current?.querySelector<HTMLElement>("input:checked") ?? vraag.current?.querySelector<HTMLElement>("input") : null;
    (veld ?? boven.current)?.focus({ preventScroll: true });
    const top = boven.current?.getBoundingClientRect().top ?? 0;
    if (top < 90) boven.current?.scrollIntoView({ block: "start" });
  }, [step]);

  const [formData, setFormData] = useState<FormData>({
    projectType: null,
    description: "",
    extraServices: [],
    budget: null,
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    notes: "",
  });

  const naar = (n: number) => {
    clearTimeout(straks.current);
    gewisseld.current = true;
    setStep(Math.min(STAPPEN, Math.max(1, n)));
  };

  /** Een tik of klik op een antwoord gaat door. Kiezen met de pijltjes (detail 0) niet: dan loop je eerst de antwoorden langs. */
  const tikDoor = (e: React.MouseEvent<HTMLInputElement>, n: number) => {
    if (e.detail === 0) return;
    clearTimeout(straks.current);
    straks.current = setTimeout(() => naar(n), 220);
  };

  const handleExtraServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      extraServices: prev.extraServices.includes(service)
        ? prev.extraServices.filter(s => s !== service)
        : [...prev.extraServices, service]
    }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const magVerder =
    step === 1 ? formData.projectType !== null : step === 2 ? formData.budget !== null : true;

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (step < STAPPEN) {
      if (magVerder) naar(step + 1);
      return;
    }
    // Zonder soort project of budget is de aanvraag niet compleet; dat kan alleen als iemand een vraag oversloeg.
    if (formData.projectType === null) return naar(1);
    if (formData.budget === null) return naar(2);
    setIsSubmitting(true);

    const projectTypeLabel = projectOptions.find(p => p.value === formData.projectType)?.label || "";
    const budgetLabel = budgetOptions.find(b => b.value === formData.budget)?.label || "";
    const extraServicesLabels = formData.extraServices
      .map(s => extraServiceOptions.find(e => e.value === s))
      .map(o => o && (o.uitleg ? `${o.label} (${o.uitleg})` : o.label))
      .filter(Boolean)
      .join(", ");

    const fullNotes = `
Type project: ${projectTypeLabel}
Budget: ${budgetLabel}
${formData.description ? `Korte beschrijving: ${formData.description}` : ""}
${extraServicesLabels ? `Extra diensten: ${extraServicesLabels}` : ""}
${formData.notes ? `Aanvullende opmerkingen: ${formData.notes}` : ""}
    `.trim();

    const data = {
      fullName: formData.fullName,
      companyName: formData.companyName,
      email: formData.email,
      phone: formData.phone,
      notes: fullNotes,
    };

    try {
      // Supabase pas in de browser laden: de client is een CommonJS-bundel en
      // mag niet in de servergraaf terechtkomen (SSR-fout "exports is not defined").
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: data,
      });

      if (error) {
        throw error;
      }
      meetAanvraag("contact");

      // canvas-confetti is CommonJS en breekt server-rendering zodra hij
      // bovenaan staat. Hier opgehaald: dit draait alleen na een
      // geslaagde verzending, dus altijd in de browser.
      const { default: confetti } = await import("canvas-confetti");
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#16a34a', '#22c55e', '#4ade80', '#86efac', '#bbf7d0']
      });

      toast.success("Bedankt! We nemen binnen 24 uur contact met je op.");
      
      setTimeout(() => {
        navigate("/bedankt");
      }, 1500);
    } catch {
      toast.error("Er is iets misgegaan. Probeer het opnieuw of neem direct contact op via justin@nieuwblik.com");
    } finally {
      setIsSubmitting(false);
    }
  };

  const gekozenType = projectOptions.find((p) => p.value === formData.projectType)?.label;
  const gekozenBudget = budgetOptions.find((b) => b.value === formData.budget)?.label;
  const extra = formData.extraServices.length;
  // Bij een vraag die je mag overslaan zegt de knop dat ook, zolang er niets is ingevuld.
  const leeg = (step === 3 && extra === 0) || (step === 4 && formData.description.trim() === "");

  return (
    <div className="hp-form">
      <p ref={boven} tabIndex={-1} className="hp-form__stap">
        <span>
          Vraag {step} van {STAPPEN}
        </span>
        <span>Klaar in 30 seconden</span>
      </p>
      <div className="hp-form__balk" aria-hidden="true">
        <span style={{ transform: `scaleX(${step / STAPPEN})` }} />
      </div>

      <form key={step} ref={vraag} className="hp-form__deel" onSubmit={handleSubmit}>
        {step === 1 && (
          <fieldset>
            <legend className="hp-form__vraag">Wat zoek je?</legend>
            <div className="hp-form__keuzes">
              {projectOptions.map((o) => (
                <label key={o.value}>
                  <input
                    type="radio"
                    name="projectType"
                    value={o.value}
                    checked={formData.projectType === o.value}
                    onChange={() => setFormData((prev) => ({ ...prev, projectType: o.value }))}
                    onClick={(e) => tikDoor(e, 2)}
                  />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 2 && (
          <fieldset>
            <legend className="hp-form__vraag">Welk budget past bij je?</legend>
            <div className="hp-form__keuzes">
              {budgetOptions.map((b) => (
                <label key={b.value}>
                  <input
                    type="radio"
                    name="budget"
                    value={b.value}
                    checked={formData.budget === b.value}
                    onChange={() => setFormData((prev) => ({ ...prev, budget: b.value }))}
                    onClick={(e) => tikDoor(e, 3)}
                  />
                  <span>{b.label}</span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 3 && (
          <fieldset>
            <legend className="hp-form__vraag">Wil je er iets extra's bij?</legend>
            <p className="hp-form__hulp hp-form__hulp--boven">Kies wat je wilt, of sla deze vraag over.</p>
            <div className="hp-form__keuzes">
              {extraServiceOptions.map((s) => (
                <label key={s.value}>
                  <input type="checkbox" checked={formData.extraServices.includes(s.value)} onChange={() => handleExtraServiceToggle(s.value)} />
                  <span>
                    {s.label}
                    {s.uitleg && <small>{s.uitleg}</small>}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        )}

        {step === 4 && (
          <div>
            <label htmlFor="description" className="hp-form__vraag">
              Waar mogen we extra op letten?
            </label>
            <input
              id="description"
              name="description"
              type="text"
              value={formData.description}
              onChange={handleInputChange}
              maxLength={200}
              enterKeyHint="next"
              aria-describedby="description-hulp"
              placeholder="Bijv. Een moderne website die vertrouwen uitstraalt"
            />
            <p id="description-hulp" className="hp-form__hulp">
              Eén zin is genoeg. Je mag deze vraag ook overslaan.
            </p>
          </div>
        )}

        {step === 5 && (
          <>
            <fieldset>
              <legend className="hp-form__vraag">Waar mogen we je bereiken?</legend>
              {gekozenType && gekozenBudget && (
                <p className="hp-form__keuze">
                  Je koos: {gekozenType}, {gekozenBudget.toLowerCase()}
                  {extra > 0 && ` + ${extra} ${extra === 1 ? "extra" : "extra's"}`}
                </p>
              )}
              <div className="hp-form__velden">
                {VELDEN.map((v) => (
                  <div key={v.id}>
                    <label htmlFor={v.id}>{v.label}</label>
                    <input
                      id={v.id}
                      name={v.id}
                      type={v.type}
                      inputMode={v.toetsen}
                      required={v.verplicht}
                      autoComplete={v.vul}
                      value={formData[v.id]}
                      onChange={handleInputChange}
                      placeholder={v.voorbeeld}
                    />
                  </div>
                ))}
              </div>
            </fieldset>
            <details className="hp-form__meer">
              <summary>Optioneel: iets toevoegen</summary>
              <div>
                <label htmlFor="companyName">Bedrijfsnaam</label>
                <input id="companyName" name="companyName" type="text" autoComplete="organization" value={formData.companyName} onChange={handleInputChange} placeholder="Naam van je bedrijf" />
              </div>
              <div>
                <label htmlFor="notes">Opmerkingen</label>
                <textarea id="notes" name="notes" maxLength={1000} rows={3} value={formData.notes} onChange={handleInputChange} placeholder="Vertel ons meer over je project..." />
              </div>
            </details>
          </>
        )}

        <div className="hp-form__knoppen">
          {step < STAPPEN ? (
            <button type="submit" className="hn-cta" disabled={!magVerder}>
              <span>{leeg ? "Overslaan" : "Volgende"}</span>
            </button>
          ) : (
            <button type="submit" className="hn-cta" disabled={isSubmitting}>
              <span>{isSubmitting ? "Verzenden..." : "Verstuur aanvraag"}</span>
            </button>
          )}
          {step > 1 && (
            <button type="button" className="hp-form__terug" onClick={() => naar(step - 1)}>
              Terug
            </button>
          )}
        </div>
        {step === STAPPEN && <p className="hp-form__hulp">Vrijblijvend. Je krijgt binnen 24 uur een persoonlijke reactie.</p>}
      </form>
    </div>
  );
};

export default ContactForm;
