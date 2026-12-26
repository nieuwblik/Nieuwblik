import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import Samenwerken from "@/components/home/Samenwerken";
import SEOHead from "@/components/SEOHead";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { LichteSectie } from "@/components/nieuw/Sectie";
import { AnimatedButton } from "@/components/ui/animated-button";
import { companyInfo } from "@/config/company";
import { briefingSchema } from "@/lib/briefing";
import { meetAanvraag } from "@/lib/consent";
import { useGereed } from "@/lib/useGereed";
import "@/components/nieuw/contact.css";
import "@/components/nieuw/analyse.css";
import "@/components/nieuw/briefing.css";

/** Zet links, vet en tekst om naar React, zonder ruwe HTML. */
function inline(tekst: string): ReactNode[] {
  const delen = tekst.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\)|\/[a-z0-9-]+(?:\/[a-z0-9-]+)*)/g);
  return delen.map((d, i) => {
    const vet = d.match(/^\*\*([^*]+)\*\*$/);
    if (vet) return <strong key={i}>{vet[1]}</strong>;
    const link = d.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    const pad = link ? link[2] : /^\/[a-z0-9-]/.test(d) ? d : null;
    if (pad && pad.startsWith("/")) {
      return (
        <a key={i} href={pad}>
          {link ? link[1] : d}
        </a>
      );
    }
    return d;
  });
}

function Briefing({ tekst }: { tekst: string }) {
  const regels = tekst.split("\n");
  const blokken: ReactNode[] = [];
  let lijst: string[] = [];
  const sluitLijst = () => {
    if (lijst.length) {
      blokken.push(
        <ul key={`l${blokken.length}`} className="hp-zacht">
          {lijst.map((l, i) => <li key={i}>{inline(l)}</li>)}
        </ul>,
      );
      lijst = [];
    }
  };
  regels.forEach((r) => {
    const t = r.trim();
    if (/^[-*] /.test(t)) return void lijst.push(t.slice(2));
    sluitLijst();
    if (!t) return;
    if (t.startsWith("#")) {
      blokken.push(<h2 key={blokken.length}>{t.replace(/^#+\s*/, "")}</h2>);
    } else {
      blokken.push(<p key={blokken.length} className="hp-zacht">{inline(t)}</p>);
    }
  });
  sluitLijst();
  return <div className="hb-tekst hl-tekst">{blokken}</div>;
}

const leeg = { bedrijf: "", plaats: "", doelen: "", huidigeSite: "", functies: "", budget: "", start: "" };

const Projectbriefing = () => {
  const [form, setForm] = useState(leeg);
  const [briefing, setBriefing] = useState("");
  const [fout, setFout] = useState("");
  const gereed = useGereed();
  const [bezig, setBezig] = useState(false);
  const [contact, setContact] = useState({ naam: "", email: "", telefoon: "" });
  const [verstuurd, setVerstuurd] = useState<"" | "bezig" | "ok" | "fout">("");

  const zet = (k: keyof typeof leeg) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  async function maak(e: React.FormEvent) {
    e.preventDefault();
    setFout("");
    const check = briefingSchema.safeParse(form);
    if (!check.success) return setFout(check.error.issues[0]?.message ?? "Controleer je invoer.");
    setBezig(true);
    setBriefing("");
    setVerstuurd("");
    try {
      const res = await fetch("/api/briefing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(check.data),
      });
      if (!res.ok || !res.body) {
        const j = await res.json().catch(() => ({}));
        setFout(j.error ?? "Er ging iets mis. Probeer het later opnieuw.");
        return;
      }
      const reader = res.body.getReader();
      const dec = new TextDecoder();
      let tekst = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        tekst += dec.decode(value, { stream: true });
        const [deel, melding] = tekst.split("[[FOUT]]");
        setBriefing(deel ?? "");
        if (melding) setFout(melding);
      }
    } catch {
      setFout("Er ging iets mis. Controleer je verbinding en probeer het opnieuw.");
    } finally {
      setBezig(false);
    }
  }

  async function verstuur(e: React.FormEvent) {
    e.preventDefault();
    setVerstuurd("bezig");
    try {
      const { supabase } = await import("@/integrations/supabase/client");
      const { error } = await supabase.functions.invoke("send-contact-email", {
        body: {
          fullName: contact.naam,
          email: contact.email,
          phone: contact.telefoon,
          companyName: form.bedrijf.slice(0, 100),
          subject: "Nieuwe AI-projectbriefing",
          notes: briefing.slice(0, 1000),
        },
      });
      setVerstuurd(error ? "fout" : "ok");
      if (!error) meetAanvraag("projectbriefing");
    } catch {
      setVerstuurd("fout");
    }
  }

  const whatsapp = `${companyInfo.whatsapp}?text=${encodeURIComponent(`Hoi Nieuwblik, ik heb een projectbriefing gemaakt:\n\n${briefing.slice(0, 1500)}`)}`;

  return (
    <PaginaNieuw>
      <SEOHead
        title="Gratis projectbriefing voor je website | Nieuwblik"
        description="Beschrijf je project en doelen en krijg direct een heldere briefing met passende diensten, prijsindicatie en planning. Gratis en vrijblijvend."
        keywords="projectbriefing website, website briefing maken, website laten maken offerte"
        canonicalUrl={`${companyInfo.url}/projectbriefing`}
      />
      <PaginaKop
        className="hp-kop--form"
        titel="Maak in 1 minuut je"
        woord="projectbriefing"
        intro="Vertel wat je bedrijf doet en wat je website moet opleveren. Je krijgt direct een heldere briefing met passende diensten, een prijsindicatie en de volgende stap. Gratis en zonder verplichtingen."
        beeld={
          <div className="hp-formvak">
            <form onSubmit={maak} className="hp-form">
              <div className="hp-form__velden hb-velden">
                <div>
                  <label htmlFor="bedrijf">Je bedrijf en branche *</label>
                  <input id="bedrijf" type="text" value={form.bedrijf} onChange={zet("bedrijf")} maxLength={200} placeholder="Bijv. kapsalon met 3 stoelen" />
                </div>
                <div>
                  <label htmlFor="plaats">Plaats</label>
                  <input id="plaats" type="text" value={form.plaats} onChange={zet("plaats")} maxLength={80} placeholder="Bijv. Hoorn" />
                </div>
                <div className="hp-form__heel">
                  <label htmlFor="doelen">Wat moet de website voor je doen?&nbsp;*</label>
                  <textarea id="doelen" value={form.doelen} onChange={zet("doelen")} maxLength={1500} rows={3} placeholder="Bijv. meer afspraken via de site, beter gevonden worden in de regio" />
                </div>
                <div className="hp-form__heel">
                  <label htmlFor="functies">Gewenste functies</label>
                  <textarea id="functies" value={form.functies} onChange={zet("functies")} maxLength={800} rows={2} placeholder="Bijv. online boeken, webshop, portfolio, meertalig" />
                </div>
                <div>
                  <label htmlFor="huidigeSite">Huidige website</label>
                  <input id="huidigeSite" type="text" value={form.huidigeSite} onChange={zet("huidigeSite")} maxLength={200} placeholder="Optioneel" />
                </div>
                <div>
                  <label htmlFor="budget">Budgetindicatie</label>
                  <input id="budget" type="text" value={form.budget} onChange={zet("budget")} maxLength={60} placeholder="Bijv. €1.000 - €2.000" />
                </div>
                <div>
                  <label htmlFor="start">Gewenste start</label>
                  <input id="start" type="text" value={form.start} onChange={zet("start")} maxLength={60} placeholder="Bijv. binnen een maand" />
                </div>
                <div className="hb-knop">
                  <AnimatedButton type={gereed ? "submit" : "button"} disabled={bezig}>
                    {bezig ? "Briefing wordt gemaakt..." : "Maak mijn briefing"}
                  </AnimatedButton>
                </div>
              </div>
              {fout && (
                <p role="alert" className="hp-form__fout">
                  {fout}
                </p>
              )}
            </form>
          </div>
        }
      >
        <p className="hp-kop__later">
          Liever eerst de prijzen zien? Bekijk{" "}
          <Link to="/wat-kost-een-website" className="hp-link">
            wat een website kost
          </Link>
          .
        </p>
      </PaginaKop>

      {(briefing || bezig) && (
        <LichteSectie>
          <div aria-live="polite">{briefing ? <Briefing tekst={briefing} /> : <p className="hp-zacht">Je briefing wordt opgesteld...</p>}</div>

          {briefing && !bezig && (
            <div className="hb-verstuur">
              <h2 className="hn-kop">Stuur je briefing naar Nieuwblik</h2>
              {verstuurd === "ok" ? (
                <p>Bedankt! We hebben je briefing ontvangen en reageren binnen 24 uur.</p>
              ) : (
                <form onSubmit={verstuur} className="hp-form">
                  <div className="hb-gegevens">
                    <input type="text" required minLength={2} maxLength={100} placeholder="Naam" aria-label="Naam" value={contact.naam} onChange={(e) => setContact({ ...contact, naam: e.target.value })} />
                    <input type="email" required maxLength={255} placeholder="E-mailadres" aria-label="E-mailadres" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} />
                    <input type="text" required pattern="[0-9+\s\-()]{10,20}" placeholder="Telefoonnummer" aria-label="Telefoonnummer" value={contact.telefoon} onChange={(e) => setContact({ ...contact, telefoon: e.target.value })} />
                  </div>
                  <div className="hn-acties">
                    <AnimatedButton type="submit" disabled={verstuurd === "bezig"}>
                      {verstuurd === "bezig" ? "Versturen..." : "Stuur briefing naar Nieuwblik"}
                    </AnimatedButton>
                    <AnimatedButton href={whatsapp} variant="outline">
                      Bespreek via WhatsApp
                    </AnimatedButton>
                  </div>
                  {verstuurd === "fout" && (
                    <p role="alert" className="hp-form__fout">
                      Versturen lukte niet. Controleer je gegevens of stuur een WhatsApp-bericht.
                    </p>
                  )}
                </form>
              )}
            </div>
          )}
        </LichteSectie>
      )}

      <Samenwerken />
    </PaginaNieuw>
  );
};

export default Projectbriefing;
