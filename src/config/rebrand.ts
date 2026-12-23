/**
 * Alle openbare pagina's staan in de nieuwe merkstijl; alleen het beheer (/admin) niet. Hier hangen het menu (TabNav),
 * de zwevende knoppen en de preview aan.
 */
export const isNieuwePagina = (pad: string) => !/^\/admin(\/|$)/.test(pad);
