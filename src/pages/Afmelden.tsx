import { useState } from "react";
import PaginaKop from "@/components/nieuw/PaginaKop";
import PaginaNieuw from "@/components/nieuw/PaginaNieuw";
import { AnimatedButton } from "@/components/ui/animated-button";
import { useSearchParams } from "@/lib/router-compat";
import { supabase } from "@/integrations/supabase/client";

type Stand = "klaar" | "bezig" | "afgemeld" | "onbekend" | "fout";

/**
 * Afmelden voor mailingen (link onderaan elke mail uit het dashboard).
 * Afmelden gebeurt pas na een klik op de knop, niet bij het openen van de
 * pagina: virusscanners en mailprogramma's openen links soms automatisch.
 */
const Afmelden = () => {
  const [params] = useSearchParams();
  const token = params.get("t") ?? "";
  const geldig = /^[0-9a-f-]{36}$/i.test(token);
  const [stand, setStand] = useState<Stand>(geldig ? "klaar" : "onbekend");

  const afmelden = async () => {
    setStand("bezig");
    const { data, error } = await supabase.rpc("mail_afmelden", { _token: token });
    if (error) setStand("fout");
    else setStand(data ? "afgemeld" : "onbekend");
  };

  const mail = <a href="mailto:contact@nieuwblik.com?subject=Afmelden">contact@nieuwblik.com</a>;
  const intro = {
    klaar: "Wil je geen mails meer ontvangen over nieuwe functies en ander nieuws van Nieuwblik? Klik dan op de knop hieronder.",
    bezig: "Wil je geen mails meer ontvangen over nieuwe functies en ander nieuws van Nieuwblik? Klik dan op de knop hieronder.",
    afgemeld: "Je ontvangt geen nieuwsmails meer van ons. Berichten over je eigen website of hosting sturen we je gewoon nog als dat nodig is.",
    onbekend: <>Deze afmeldlink werkt niet (meer). Mail ons op {mail} en we halen je van de lijst.</>,
    fout: <>Er ging iets mis. Probeer het later opnieuw of mail ons op {mail}.</>,
  }[stand];

  return (
    <PaginaNieuw>
      <PaginaKop
        golf={false}
        titel={stand === "afgemeld" ? "Je bent" : "Afmelden voor mails van"}
        woord={stand === "afgemeld" ? "afgemeld" : "Nieuwblik"}
        intro={intro}
      >
        {(stand === "klaar" || stand === "bezig") && (
          <div className="hn-acties">
            <AnimatedButton onClick={() => void afmelden()} disabled={stand === "bezig"}>
              {stand === "bezig" ? "Bezig…" : "Afmelden"}
            </AnimatedButton>
          </div>
        )}
      </PaginaKop>
    </PaginaNieuw>
  );
};

export default Afmelden;
