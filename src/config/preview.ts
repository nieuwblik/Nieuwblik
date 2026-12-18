/**
 * Previewstand voor preview.nieuwblik.com (de rebrand-test).
 *
 * Alleen aan als er met VITE_PREVIEW=1 gebouwd is (scripts/preview/bouw.mjs).
 * Lovable bouwt zonder die vlag, dus op nieuwblik.com verandert dit niets en kan
 * noindex nooit per ongeluk mee live gaan.
 *
 * Aan betekent: noindex zonder canonical, geen Google/OpenAI/Cloudflare-meting,
 * geen cookiemelding en geen service worker.
 */
export const PREVIEW = import.meta.env?.["VITE_PREVIEW"] === "1";

/** Pagina's die op de preview zelf staan; elke andere interne link gaat naar de echte site. */
export const PREVIEW_PAGINAS = ["/", "/404"];
