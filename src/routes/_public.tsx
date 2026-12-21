import { ClientOnly, Outlet, createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

import ZwevendeKnoppen from "@/components/ZwevendeKnoppen";
import ContactKlikMeting from "@/components/ContactKlikMeting";
import TabNav from "@/components/TabNav";
import ZachtScrollen from "@/components/ZachtScrollen";
import { PREVIEW } from "@/config/preview";

// De cookiemelding doet pas na de eerste tekening iets; apart geladen blijft
// framer-motion uit de hoofdbundel. De analyse-pop-up zit nu in ZwevendeKnoppen.
const CookieConsent = lazy(() => import("@/components/CookieConsent"));

export const Route = createFileRoute("/_public")({
  component: PublicLayout,
});

/**
 * De publieke site: nav en de bezoekerswidgets horen hier.
 * Het portaal valt hier bewust buiten — dat draait in zijn eigen brug.
 */
function PublicLayout() {
  return (
    <>
      <ZwevendeKnoppen />
      <ContactKlikMeting />
      <ZachtScrollen />
      <ClientOnly fallback={null}>
        <Suspense fallback={null}>
          {!PREVIEW && <CookieConsent />}
        </Suspense>
      </ClientOnly>
      <TabNav>
        <Outlet />
      </TabNav>
    </>
  );
}
