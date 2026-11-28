import { useEffect } from "react";
import { contactMethode, meetContactKlik } from "@/lib/consent";

/**
 * Meet klikken op bellen, WhatsApp en e-mail op de hele publieke site, met één
 * luisteraar op het document in plaats van een handler per knop. Zo telt ook
 * elke nieuwe knop of link vanzelf mee. De pagina gaat als "plek" mee, zodat je
 * in Analytics ziet waar de klik vandaan kwam.
 */
const ContactKlikMeting = () => {
  useEffect(() => {
    const bijKlik = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const methode = contactMethode(link.getAttribute("href") ?? "");
      if (methode) meetContactKlik(methode, window.location.pathname);
    };
    document.addEventListener("click", bijKlik, { capture: true });
    return () => document.removeEventListener("click", bijKlik, { capture: true });
  }, []);

  return null;
};

export default ContactKlikMeting;
