# Verbeterplan homepage nieuwblik.com

## Wat ik al heb gecontroleerd (live site, als Googlebot)
- FAQ: alle zeven antwoorden staan in de HTML die Google ontvangt, en ook in de FAQ-structuurdata. Google kan ze dus lezen. Ingeklapte tekst telt bij Google volledig mee. Hier is geen reparatie nodig, wel een kleine verbetering (zie punt 1).
- Een Bundel Geluk en Pride Mobility Europe hebben op hun eigen casepagina wel een uitgebreide beschrijving. Wat ontbreekt, is een korte uitleg op de plekken waar de cases als kaart verschijnen (homepage en portfolio-overzicht).
- "razendsnel" staat in de hero en in het blok probleem/oplossing, "premium" en "weken, niet maanden" alleen in dat blok.

## 1. FAQ: beter te lezen voor mensen en tools
- De eerste vraag staat standaard open, zodat er direct een antwoord zichtbaar is.
- Elk antwoord begint met een korte zin die op zichzelf de vraag beantwoordt (goed voor Google en AI-zoekers).
- Controleren dat de vragen in de structuurdata woord voor woord gelijk blijven aan de zichtbare vragen.

## 2. Herhaling op de pagina wegnemen
- Reviewmuur: de lopende muur gebruikt een kopie om naadloos rond te gaan. Die kopie verbergen voor Google en schermlezers, zodat elke review maar één keer in de tekst staat. Het aantal zichtbare rijen op mobiel inkorten.
- Chatvoorbeeld (WhatsApp-blok): het gesprek staat nu meerdere keren in de pagina voor de animatie. Één leesbare versie houden, de animatiekopieën verbergen voor Google.
- Navigatie: nalopen waar het menu dubbel in de HTML staat (desktop en mobiel) en dat terugbrengen naar één menu.
- Resultaat: kortere pagina, minder dubbele tekst, zelfde uitstraling.

## 3. Beloftes onderbouwen met cijfers
- "Razendsnel" vervangen door een meetbaar feit, bijvoorbeeld de laadtijd of PageSpeed-score van een eigen opgeleverde site. Ik meet die eerst echt en gebruik alleen gemeten cijfers.
- "Premium vormgeving" vervangen door wat het concreet betekent: eigen ontwerp, geen standaardthema.
- "Weken, niet maanden" uitwerken tot een korte tijdlijn met vier stappen, op basis van de levertijd die al in de FAQ staat (een standaard website binnen enkele weken):
  1. Kennismaking en briefing
  2. Ontwerp en feedback
  3. Bouw, teksten en SEO
  4. Livegang en nazorg
- De weektermijnen per stap neem ik over van wat jij bevestigt.

## 4. Wie zijn wij, met foto
- Korte sectie "Wie zit er achter Nieuwblik" onder de reviews, met de bestaande foto van Justin en Job die al op de regiopagina's staat.
- Twee of drie zinnen per persoon, een knop naar contact of WhatsApp.
- In de structuurdata Justin en Job als personen aan het bedrijf koppelen, wat vertrouwen bij Google versterkt.

## 5. Cases aanvullen
- Een Bundel Geluk en Pride Mobility Europe krijgen op hun kaart een korte uitleg van wat er gebouwd is en wat het opleverde, net als de andere cases.
- Op de casepagina zelf een blok met kernresultaten bovenaan, voor wie niet de hele tekst leest.

## Volgorde
1. Herhaling wegnemen (snelste winst voor paginalengte)
2. Beloftes onderbouwen en tijdlijn
3. Wie zijn wij-sectie
4. Cases aanvullen
5. FAQ-verfijning
6. Controle: live HTML als Googlebot opnieuw ophalen, structuurdata testen, sitemap opnieuw indienen

## Technische details
- FAQ: src/components/FAQSection.tsx, data in src/data/algemeneFaq.ts; antwoorden staan al in de server-HTML.
- Herhaling: src/components/GoogleReviewMuur.tsx (kopie voor de lus), src/components/AppjeSectie.tsx, menu in de header.
- Teksten: src/components/GolfHero.tsx en src/components/ProblemSolutionSectionNew.tsx.
- Team: foto hergebruiken uit RegionalHub, Person-schema via src/lib/structured-data.
- Cases: src/data/projects.ts (slugs een-bundel-geluk en pride-mobility-europe).
- Geen em dashes, alles in het Nederlands, zinnen met alleen een hoofdletter aan het begin.
