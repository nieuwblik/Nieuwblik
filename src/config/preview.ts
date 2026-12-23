/**
 * Previewstand voor preview.nieuwblik.com (de rebrand-test).
 *
 * Alleen aan als er met VITE_PREVIEW=1 gebouwd is (scripts/preview/bouw.mjs).
 * Lovable bouwt zonder die vlag, dus op nieuwblik.com verandert dit niets en kan
 * noindex nooit per ongeluk mee live gaan.
 *
 * Aan betekent: noindex zonder canonical, geen Google/OpenAI/Cloudflare-meting en geen
 * service worker. De cookiemelding is er wel te zien, maar zet daar dus niets aan.
 */
export const PREVIEW = import.meta.env?.["VITE_PREVIEW"] === "1";
