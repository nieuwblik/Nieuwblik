import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "@/lib/router-compat";
import { toast } from "sonner";
import { meetAanvraag } from "@/lib/consent";
import "@/components/nieuw/contact.css";

type ProjectType = "website" | "webshop" | "refresh" | "anders";
type BudgetRange = "990-2000" | "2000-4000" | "meer-dan-4000";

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

const extraServiceOptions = [
  { value: "seo", label: "Vindbaarheid verbeteren (SEO)" },
  { value: "logo", label: "Logo laten ontwerpen" },
  { value: "social", label: "Social media marketing" },
];

const budgetOptions = [
  { value: "990-2000" as BudgetRange, label: "€990 - €2.000" },
  { value: "2000-4000" as BudgetRange, label: "€2.000 - €4.000" },
  { value: "meer-dan-4000" as BudgetRange, label: "Meer dan €4.000" },
];

const VELDEN = [
  { id: "fullName", label: "Volledige naam *", type: "text", verplicht: true, voorbeeld: "Jan de Vries", vul: "name" },
  { id: "companyName", label: "Bedrijfsnaam", type: "text", verplicht: false, voorbeeld: "Uw bedrijf (optioneel)", vul: "organization" },
  { id: "email", label: "E-mailadres *", type: "email", verplicht: true, voorbeeld: "jan@voorbeeld.nl", vul: "email" },
  { id: "phone", label: "Telefoonnummer *", type: "tel", verplicht: true, voorbeeld: "+31 6 12345678", vul: "tel" },
] as const;

/**
 * Het projectformulier in twee stappen: eerst de wensen, dan de gegevens. De keuzes zijn gewone keuzerondjes en vinkjes in
 * de vorm van een vlak, dus ze werken met toetsenbord en schermlezer.
 */
const ContactForm = () => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const navigate = useNavigate();
  // Bij het wisselen van stap gaat de focus naar de bovenkant van het formulier; niet bij het laden.
  const boven = useRef<HTMLParagraphElement>(null);
  const gewisseld = useRef(false);
  useEffect(() => {
    if (!gewisseld.current) return;
    boven.current?.focus({ preventScroll: true });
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

  const handleProjectTypeSelect = (type: ProjectType) => {
    setFormData(prev => ({ ...prev, projectType: type }));
  };

  const handleExtraServiceToggle = (service: string) => {
    setFormData(prev => ({
      ...prev,
      extraServices: prev.extraServices.includes(service)
        ? prev.extraServices.filter(s => s !== service)
        : [...prev.extraServices, service]
    }));
  };

  const handleBudgetSelect = (budget: BudgetRange) => {
    setFormData(prev => ({ ...prev, budget }));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const canProceedToStep2 = formData.projectType !== null && formData.budget !== null;

  const handleNextStep = () => {
    if (canProceedToStep2) {
      gewisseld.current = true;
      setStep(2);
    }
  };

  const handlePrevStep = () => {
    setStep(1);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const projectTypeLabel = projectOptions.find(p => p.value === formData.projectType)?.label || "";
    const budgetLabel = budgetOptions.find(b => b.value === formData.budget)?.label || "";
    const extraServicesLabels = formData.extraServices
      .map(s => extraServiceOptions.find(e => e.value === s)?.label)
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

  return (
    <div className="hp-form">
      <p ref={boven} tabIndex={-1} className="hp-form__stap">
        Stap {step} van 2: <strong>{step === 1 ? "Wensen" : "Gegevens"}</strong>
      </p>
      <div className="hp-form__balk" aria-hidden="true">
        <span style={{ transform: `scaleX(${step / 2})` }} />
      </div>

      {step === 1 ? (
        <div key="1" className="hp-form__deel">
          <fieldset>
            <legend>Wat zoek je? *</legend>
            <div className="hp-form__keuzes hp-form__keuzes--2">
              {projectOptions.map((o) => (
                <label key={o.value}>
                  <input type="radio" name="projectType" value={o.value} checked={formData.projectType === o.value} onChange={() => handleProjectTypeSelect(o.value)} />
                  <span>{o.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <label htmlFor="description">Korte beschrijving</label>
            <input
              id="description"
              name="description"
              type="text"
              value={formData.description}
              onChange={handleInputChange}
              maxLength={200}
              aria-describedby="description-hulp"
              placeholder="Bijv. Een moderne website die vertrouwen uitstraalt"
            />
            <p id="description-hulp" className="hp-form__hulp">
              Vertel ons in 1 zin wat je belangrijk vindt
            </p>
          </div>

          <fieldset>
            <legend>Extra diensten</legend>
            <div className="hp-form__keuzes">
              {extraServiceOptions.map((s) => (
                <label key={s.value}>
                  <input type="checkbox" checked={formData.extraServices.includes(s.value)} onChange={() => handleExtraServiceToggle(s.value)} />
                  <span>{s.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset>
            <legend>Wat is je budget? *</legend>
            <div className="hp-form__keuzes hp-form__keuzes--3">
              {budgetOptions.map((b) => (
                <label key={b.value}>
                  <input type="radio" name="budget" value={b.value} checked={formData.budget === b.value} onChange={() => handleBudgetSelect(b.value)} />
                  <span>{b.label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <button type="button" className="hn-cta" onClick={handleNextStep} disabled={!canProceedToStep2}>
            <span>Volgende stap</span>
          </button>
        </div>
      ) : (
        <form key="2" className="hp-form__deel" onSubmit={handleSubmit}>
          <p className="hp-form__keuze">
            Je selectie: {gekozenType}, {gekozenBudget}
            {extra > 0 && ` + ${extra} extra ${extra === 1 ? "dienst" : "diensten"}`}
          </p>
          <div className="hp-form__velden">
            {VELDEN.map((v) => (
              <div key={v.id}>
                <label htmlFor={v.id}>{v.label}</label>
                <input
                  id={v.id}
                  name={v.id}
                  type={v.type}
                  required={v.verplicht}
                  autoComplete={v.vul}
                  value={formData[v.id]}
                  onChange={handleInputChange}
                  placeholder={v.voorbeeld}
                />
              </div>
            ))}
          </div>
          <div>
            <label htmlFor="notes">Aanvullende opmerkingen</label>
            <textarea id="notes" name="notes" maxLength={1000} rows={3} value={formData.notes} onChange={handleInputChange} placeholder="Vertel ons meer over je project... (optioneel)" />
          </div>
          <div className="hp-form__knoppen">
            <button type="submit" className="hn-cta" disabled={isSubmitting}>
              <span>{isSubmitting ? "Verzenden..." : "Verstuur aanvraag"}</span>
            </button>
            <button type="button" className="hp-form__terug" onClick={handlePrevStep}>
              Terug
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default ContactForm;
