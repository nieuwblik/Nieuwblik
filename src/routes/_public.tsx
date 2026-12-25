import { ClientOnly, Outlet, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense, type MouseEvent } from "react";

import ZwevendeKnoppen from "@/components/ZwevendeKnoppen";
import ContactKlikMeting from "@/components/ContactKlikMeting";
import TabNav from "@/components/TabNav";
import ZachtScrollen from "@/components/ZachtScrollen";

// De cookiemelding doet pas na de eerste tekening iets, dus apart geladen.
const CookieConsent = lazy(() => import("@/components/CookieConsent"));

export const Route = createFileRoute("/_public")({
  component: PublicLayout,
});

/** Eerste stop met Tab: slaat het menu over. Zelf focussen, zodat #inhoud niet in het webadres komt. */
const naarInhoud = (e: MouseEvent) => {
  e.preventDefault();
  document.getElementById("inhoud")?.focus();
};

/**
 * De publieke site: nav en de bezoekerswidgets horen hier.
 * Het portaal valt hier bewust buiten — dat draait in zijn eigen brug.
 */
function PublicLayout() {
  return (
    <>
      <a href="#inhoud" className="naar-inhoud" onClick={naarInhoud}>
        Naar de inhoud
      </a>
      <ZwevendeKnoppen />
      <ContactKlikMeting />
      <ZachtScrollen />
      <ClientOnly fallback={null}>
        <Suspense fallback={null}>
          <CookieConsent />
        </Suspense>
      </ClientOnly>
      <TabNav>
        <Outlet />
      </TabNav>
    </>
  );
}
