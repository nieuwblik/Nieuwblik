import bushidoshopImg from "@/assets/bushidoshop-portfolio-nieuw.webp";
import carbon6Img from "@/assets/carbon6-portfolio-nieuw.webp";
import ericavandijkImg from "@/assets/ericavandijk-portfolio-nieuw.webp";
import daniquekwakmanImg from "@/assets/daniquekwakman.webp";
import caspernieskensptImg from "@/assets/casper-nieuwe-portfolio.webp";
import edventureboatsImg from "@/assets/edventureboats-portfolio.webp";
import esveldinstallatieImg from "@/assets/esveld-nieuwe-portfolio.webp";
import rodeefashionImg from "@/assets/rodeefashion-portfolio-2026.webp";
import interieurstudiolaan from "@/assets/interieurstudiolaan-portfolio-2026.webp";
import karateschoolcorslokImg from "@/assets/karateschoolcorslok-nieuwe-portfolio.webp";
import kyodaioriginalsImg from "@/assets/kyodai-originals.webp";
import mhbtechniekImg from "@/assets/mhb-techniek-portfolio-nieuw.webp";
import feitsmadakwerkenImg from "@/assets/feitsma-nieuwe-portfolio.webp";
import greenProfitImg from "@/assets/greenprofit-portfolio-nieuw.webp";
import rrsroyalImg from "@/assets/rrsroyal-portfolio-nieuw.webp";
import puurCaseImg from "@/assets/puurinharmonie.webp";
import pridemobilityImg from "@/assets/pridemobility-portfolio-nieuw.webp";
import quantumrehabImg from "@/assets/quantumrehab-nieuwe-portfolio.webp";
import aardingsbedrijfImg from "@/assets/aardingsbededrijfwestfriesland-portfolio-nieuw.webp";
import eenbundelgelukImg from "@/assets/bundelgeluk-portfolio-nieuw.webp";
import taxidrechterlandImg from "@/assets/taxidrechterland.webp";
import feigroImg from "@/assets/feigro-project-nieuwblik.webp";
import vvmadjoeImg from "@/assets/vvmadjoe-portfolio.webp";
import jorddeboerImg from "@/assets/jorddeboerosteopathie-portfolio.webp";

// Zelfde bestanden, maar als set varianten per schermbreedte. De browser
// kiest er zelf de kleinste uit die groot genoeg is.
import bushidoshopImgSet from "@/assets/bushidoshop-portfolio-nieuw.webp?w=480;800;1200&format=webp&as=srcset";
import carbon6ImgSet from "@/assets/carbon6-portfolio-nieuw.webp?w=480;800;1200&format=webp&as=srcset";
import ericavandijkImgSet from "@/assets/ericavandijk-portfolio-nieuw.webp?w=480;800;1200&format=webp&as=srcset";
import daniquekwakmanImgSet from "@/assets/daniquekwakman.webp?w=480;800;1200&format=webp&as=srcset";
import caspernieskensptImgSet from "@/assets/casper-nieuwe-portfolio.webp?w=480;800;1200&format=webp&as=srcset";
import edventureboatsImgSet from "@/assets/edventureboats-portfolio.webp?w=480;800;1200&format=webp&as=srcset";
import esveldinstallatieImgSet from "@/assets/esveld-nieuwe-portfolio.webp?w=480;800;1200&format=webp&as=srcset";
import rodeefashionImgSet from "@/assets/rodeefashion-portfolio-2026.webp?w=480;800;1200&format=webp&as=srcset";
import interieurstudiolaanSet from "@/assets/interieurstudiolaan-portfolio-2026.webp?w=480;800;1200&format=webp&as=srcset";
import karateschoolcorslokImgSet from "@/assets/karateschoolcorslok-nieuwe-portfolio.webp?w=480;800;1200&format=webp&as=srcset";
import kyodaioriginalsImgSet from "@/assets/kyodai-originals.webp?w=480;800;1200&format=webp&as=srcset";
import mhbtechniekImgSet from "@/assets/mhb-techniek-portfolio-nieuw.webp?w=480;800;1200&format=webp&as=srcset";
import feitsmadakwerkenImgSet from "@/assets/feitsma-nieuwe-portfolio.webp?w=480;800;1200&format=webp&as=srcset";
import greenProfitImgSet from "@/assets/greenprofit-portfolio-nieuw.webp?w=480;800;1200&format=webp&as=srcset";
import rrsroyalImgSet from "@/assets/rrsroyal-portfolio-nieuw.webp?w=480;800;1200&format=webp&as=srcset";
import puurCaseImgSet from "@/assets/puurinharmonie.webp?w=480;800;1200&format=webp&as=srcset";
import pridemobilityImgSet from "@/assets/pridemobility-portfolio-nieuw.webp?w=480;800;1200&format=webp&as=srcset";
import quantumrehabImgSet from "@/assets/quantumrehab-nieuwe-portfolio.webp?w=480;800;1200&format=webp&as=srcset";
import aardingsbedrijfImgSet from "@/assets/aardingsbededrijfwestfriesland-portfolio-nieuw.webp?w=480;800;1200&format=webp&as=srcset";
import eenbundelgelukImgSet from "@/assets/bundelgeluk-portfolio-nieuw.webp?w=480;800;1200&format=webp&as=srcset";
import taxidrechterlandImgSet from "@/assets/taxidrechterland.webp?w=480;800;1200&format=webp&as=srcset";
import feigroImgSet from "@/assets/feigro-project-nieuwblik.webp?w=480;800;1200&format=webp&as=srcset";
import vvmadjoeImgSet from "@/assets/vvmadjoe-portfolio.webp?w=480;800;1200&format=webp&as=srcset";
import jorddeboerImgSet from "@/assets/jorddeboerosteopathie-portfolio.webp?w=480;800;1200&format=webp&as=srcset";

export interface ProjectDetail {
  /** Leeg laten als het jaar niet bevestigd is; dan verschijnt het nergens. */
  year?: string;
  goal: string;
  idea: string;
  details: string;
  /**
   * Optioneel: blokjes met een tussenkop naast de telefoonfoto, na de losse alinea's.
   * Tussenkoppen met de zoekwoorden van de case wegen zwaarder dan alleen lopende tekst.
   */
  secties?: { kop: string; tekst: string }[];
  /** Optioneel: interne link onder de blokjes, naar een dienstpagina die bij de case past. */
  link?: { intro: string; label: string; naar: string };
}

/** Een waarde in het blok Kernfeiten, eventueel met een interne link. */
export interface KernWaarde {
  label: string;
  /** Interne pagina die bij deze waarde hoort, zoals een stads- of branchepagina. */
  naar?: string;
}

/**
 * Vast blok met de kernfeiten van een case. Klant, jaar en de live site komen uit de
 * rest van het project; hier staan alleen branche, plaats en diensten.
 */
export interface ProjectKernfeiten {
  branche: KernWaarde;
  /** Leeg laten als de plaats nog niet bevestigd is. */
  plaats?: KernWaarde;
  diensten: (string | KernWaarde)[];
}

/** Een letterlijk overgenomen Google-review van de klant. */
export interface ProjectReview {
  tekst: string;
  naam: string;
}

export interface ProjectCredits {
  intro: string;
  name: string;
  company: string;
  url: string;
}

export interface Project {
  slug: string;
  title: string;
  category: string;
  filterCategory: string;
  description: string;
  tags: string[];
  image: string;
  /** Varianten per breedte, voor het srcset-attribuut. */
  imageSet?: string;
  url: string;
  /**
   * Optioneel: een woordgroep uit het doel of de beschrijving van de case die een
   * stille link wordt (zie .stille-link), bijvoorbeeld naar de stadspagina van de klant.
   */
  stadLink?: { tekst: string; naar: string };
  detail?: ProjectDetail;
  gallery?: string[];
  credits?: ProjectCredits;
  kernfeiten?: ProjectKernfeiten;
  /** Alleen invullen met een echte review; zonder blijft het quoteblok weg. */
  review?: ProjectReview;
  /** Alt-teksten die beschrijven wat er echt op de mockups staat. */
  alts?: { hero?: string; telefoon?: string; gallery?: string[]; extra?: string };
  /**
   * Vaste meta description. Normaal komt die uit de eerste alinea van de casetekst
   * (lib/caseMeta.ts); dit veld houdt hem gelijk als die alinea verandert.
   */
  metaBeschrijving?: string;
}

export const projects: Project[] = [
  {
    slug: "rodee-fashion",
    title: "RODÉE Fashion",
    category: "Dameskleding & Accessoires",
    filterCategory: "e-commerce",
    description: "Een Shopify-webshop voor RODÉE Fashion uit Spierdijk: dameskleding, sieraden, tassen en schoenen, met een verlanglijstje, maattabellen en gratis verzending vanaf € 75.",
    tags: ["Shopify", "Webshop", "Mode", "E-commerce"],
    image: rodeefashionImg,
    imageSet: rodeefashionImgSet,
    url: "https://rodeefashion.com",
    kernfeiten: {
      branche: { label: "Dameskleding en accessoires" },
      plaats: { label: "Spierdijk", naar: "/werkgebied/west-friesland" },
      diensten: [{ label: "Shopify-webshop", naar: "/shopify-webshop-laten-maken" }, "Webdesign"],
    },
    review: {
      naam: "Denise Koomen",
      tekst: "Hele fijne samenwerking gehad voor mijn nieuwe webshop Rodée Fashion. Het was allemaal erg last minute van mijn kant maar de jongens hebben het geweldig gedaan en alles was optijd ready voor de lancering. Goede communicatie en denken graag met je mee!",
    },
    alts: {
      hero: "Homepage van RODÉE Fashion op een MacBook Pro op een stoel met bouclé bekleding, met de categorieën Nieuw, Kleding, Sieraden, Oorbellen, Tassen en Schoenen in ronde foto's",
      telefoon: "Mobiele webshop van RODÉE Fashion op een iPhone in de hand, op schoot op een cognackleurige leren bank, met de categorieën en de kop 'Nieuw binnen'",
    },
    detail: {
      year: "2026",
      goal: "RODÉE is een nieuw merk, en de webshop is de plek waar klanten het voor het eerst leren kennen. De opdracht was een winkel die net zo zorgvuldig voelt als de collectie zelf: overzichtelijk voor wie snel iets zoekt, met genoeg sfeer om rustig rond te kijken, en met maten, verzending en retourneren op de plek waar je ze verwacht.",
      idea: "Het ontwerp laat de collectie en de mensen die haar dragen het werk doen: veel wit, het logo in het rood van het merk en grote foto's van de kleding. Elk stuk heeft een eigen naam, zoals de Yse coat en de Léa suède laarzen, en de beschrijvingen geven combinatietips, zodat klanten zelf looks samenstellen.",
      details: "Voor RODÉE Fashion uit Spierdijk bouwde Nieuwblik in december 2026 een Shopify-webshop voor dameskleding, sieraden, tassen en schoenen.\n\nRODÉE is het merk van Denise. Het gaat haar om items die je het liefst overal bij draagt: een blazer die altijd past, of die ene oorbel die een simpele outfit afmaakt. Bij de eerste collectie lette ze op de kleine dingen, van de kleur van een knoopje tot hoe een stof valt. Die aandacht moest de webshop ook laten zien.\n\nDe homepage opent met de categorieën in ronde foto's: Nieuw, Kleding, Sieraden, Oorbellen, Tassen en Schoenen. Zo zit een bezoeker met één tik in het deel van de collectie dat ze zoekt. Daaronder staan de nieuwste items, met de prijs erbij en een label als iets net binnen is of binnenkort beschikbaar komt.\n\nOp de productpagina kies je een maat, met de maattabel ernaast en de lengte en maat van het model, zodat je ziet hoe een stuk valt. Zijn er nog maar een paar op voorraad, dan staat dat er meteen bij. Onder elk product staat 'Maak je look af' met items die erbij passen, en met het hartje bewaar je favorieten op je verlanglijstje.\n\nVerzenden en retourneren staat helder op de site: verzending met DHL, gratis vanaf € 75, 14 dagen bedenktijd en betalen met iDEAL of creditcard. Wie een vraag heeft, bereikt RODÉE direct via WhatsApp, en wie zich inschrijft voor de nieuwsbrief krijgt 10 procent korting op de eerste bestelling.",
    },
  },
  {
    slug: "interieur-studio-laan",
    title: "Interieur Studio Laan",
    category: "Interieur Design",
    filterCategory: "websites",
    description: "Elegante interieur design showcase met portfolio galerij en consultatieaanvraag.",
    tags: ["Web Design", "Interieur Design", "Portfolio"],
    image: interieurstudiolaan,
    imageSet: interieurstudiolaanSet,
    url: "https://interieurstudiolaan.nl",
    kernfeiten: {
      branche: { label: "Interieurontwerp", naar: "/website-laten-maken-interieurontwerper" },
      plaats: { label: "Wervershoof", naar: "/website-laten-maken-medemblik" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Portfolio"],
    },
    review: {
      naam: "Trijntje Laan",
      tekst: "Via mijn collega kwam ik bij Nieuwblik terecht. Vanaf het moment dat ik met Justin in contact kwam, voelde het meteen goed. Justin is enthousiast, denkt goed mee en je merkt meteen dat hij kennis van zaken heeft. Vervolgens is hij aan de slag gegaan om een ontwerp te maken voor mijn website. Het resultaat is prachtig geworden! Professioneel, stijlvol met mijn eigen handschrift. En dat is precies wat ik voor ogen had. Op deze manier wordt mijn passie nog mooier vertaalt. Dank je wel!",
    },
    alts: {
      hero: "Homepage van Interieur Studio Laan op een Apple Pro Display, met de kop 'Creëer jouw droom interieur' over een foto van een woonkamer",
      telefoon: "Mobiele website van Interieur Studio Laan op een iPhone in de hand, met de kop 'Creëer jouw droom interieur'",
    },
    detail: {
      year: "2026",
      goal: "Een esthetisch hoogstandje creëren dat de verfijnde smaak van Interieur Studio Laan direct weerspiegelt naar potentiële klanten.",
      idea: "De website als canvas. Veel 'negative space' en een focus op high-end interieurfotografie. De typografie is subtiel maar spreekt boekdelen over de kwaliteit van de studio.",
      details: "Interieurprojecten draaien om gevoel en detail. Dat moest de website ook uitstralen. We hebben gekozen voor een rustige maar krachtige interactie-laag. \n\nHet portfolio is op een unieke manier vormgegeven zodat bezoekers echt door de projecten heen 'wandelen'. Een platform dat net zo doordacht is als de interieurs zelf."
    }
  },
  {
    slug: "taxi-drechterland",
    title: "Taxi Drechterland",
    category: "Taxi & Personenvervoer",
    filterCategory: "websites",
    description: "Een snelle taxiwebsite voor Hoogkarspel en omstreken, met een boekingsformulier dat de ritwens van de klant direct omzet in een kant-en-klaar WhatsApp-bericht voor de chauffeur.",
    tags: ["Maatwerk", "WhatsApp Boekingsformulier", "Lokale SEO", "Conversiegericht"],
    image: taxidrechterlandImg,
    imageSet: taxidrechterlandImgSet,
    url: "https://taxidrechterland.nl",
    kernfeiten: {
      branche: { label: "Taxibedrijf", naar: "/taxi-website-laten-maken" },
      plaats: { label: "Hoogkarspel", naar: "/werkgebied/west-friesland" },
      diensten: ["Webdesign", "Website-ontwikkeling", "WhatsApp-boekingsformulier", "Lokale SEO"],
    },
    alts: {
      hero: "Homepage van Taxi Drechterland op een monitor, met de kop 'Uw vaste taxi in Drechterland en West Friesland' en knoppen voor WhatsApp en bellen",
      telefoon: "Mobiele website van Taxi Drechterland op een iPhone in de hand, met de kop 'Uw vaste taxi in Drechterland en West Friesland'",
    },
    detail: {
      year: "2026",
      goal: "Taxi Drechterland is geen centrale met een callcenter, maar één vaste chauffeur uit Hoogkarspel die zijn eigen ritten rijdt. Precies dat is de kracht van het bedrijf, en precies dat maakte een klassiek boekingssysteem ongeschikt. Een agenda-integratie met realtime beschikbaarheid zou beloftes doen die één chauffeur onderweg niet kan waarmaken, en een account- of app-verplichting zou de drempel juist verhogen voor de doelgroep: mensen uit de regio die snel een rit naar het station, het ziekenhuis of Schiphol nodig hebben. De opdracht was daarom om de aanvraag zo kort mogelijk te maken zonder de chauffeur zijn regie af te nemen, en om lokaal goed vindbaar te zijn: zowel in de dorpen in de omgeving als bij zoekopdrachten voor de luchthavenritten.",
      idea: "In plaats van een boekingssysteem te bouwen dat de chauffeur moet bijhouden, hebben we het aanvraagproces laten eindigen waar hij toch al de hele dag zit: WhatsApp. Het boekingsformulier op de site vraagt alleen wat de chauffeur echt nodig heeft om te kunnen inschatten en bevestigen, type rit, ophaal- en bestemmingsadres, moment (nu of op afspraak), aantal personen en aantal koffers. Bij het versturen zet het formulier die antwoorden om in een compleet, netjes opgemaakt bericht en opent het WhatsApp met dat bericht al ingevuld klaar. De klant hoeft alleen nog op verzenden te drukken.\n\nDat lost twee dingen tegelijk op. De klant hoeft geen account aan te maken, geen app te installeren en niets zelf te formuleren, de drempel is één tik. En de chauffeur ontvangt geen los 'kunt u mij ophalen?' meer, maar direct een gestructureerde aanvraag met alle gegevens erin, waar hij vanuit zijn eigen telefoon persoonlijk op kan antwoorden met een prijsindicatie. Het gesprek staat meteen in de app die hij toch al gebruikt, inclusief de hele geschiedenis met die klant.",
      details: "Voor Taxi Drechterland uit Hoogkarspel heeft Nieuwblik in juli 2026 een complete taxiwebsite ontworpen en gebouwd. Het uitgangspunt: de site moet net zo direct en persoonlijk aanvoelen als de chauffeur zelf, en op een telefoon langs de weg net zo snel zijn als thuis op de bank.\n\nHet hart van de website is het WhatsApp-boekingsformulier. Via een vast boekingsmenu geeft de bezoeker in een paar tikken zijn rit door: het type rit, waarvandaan en waarheen, of het per direct is of op afspraak, en met hoeveel personen en koffers. Personen en koffers worden met eenvoudige plus- en minknoppen ingesteld in plaats van via een dropdown, zodat het ook met één duim op een klein scherm werkt. Zodra de aanvraag compleet is, wordt alles omgezet naar een kant-en-klaar WhatsApp-bericht en opent de app met het bericht al ingevuld. Geen account, geen wachtrij, geen formulier dat in een mailbox verdwijnt: de aanvraag landt rechtstreeks bij de chauffeur, die persoonlijk bevestigt.\n\nDaarnaast is de hele site opgebouwd rond het dagritme van het bedrijf. Overdag rijdt de chauffeur in de regio, Hoogkarspel, Venhuizen, Westwoud, Oosterblokker, Hoorn en Enkhuizen, en vanaf de middag verplaatst het werkgebied zich richting Amsterdam en Schiphol. Dat ritme is expliciet uitgelegd in plaats van verstopt achter een beschikbaarheidskalender, zodat een bezoeker in één oogopslag ziet of hij op het juiste moment belt. Bellen en appen staan overal binnen bereik, met een zwevende widget en een vaste balk die meeschuift.\n\nVoor de vindbaarheid zijn aparte pagina's gemaakt voor de luchthavenritten naar Schiphol, Eindhoven, Rotterdam, Groningen en Maastricht Aachen Airport, en zijn de kernen in het werkgebied afzonderlijk uitgelicht. Zo wordt Taxi Drechterland gevonden op precies de zoekopdrachten waar de klant op dat moment mee bezig is, of dat nu 'taxi Hoogkarspel' is of 'taxi naar Schiphol vanuit West-Friesland'.\n\nHet resultaat is een website die de kortste route neemt tussen een bezoeker met een vraag en een chauffeur met een antwoord. Geen systeem dat onderhouden moet worden, geen techniek die belooft wat één chauffeur niet kan waarmaken, maar een snelle, heldere site die elke aanvraag als een compleet bericht op de telefoon van de chauffeur legt."
    }
  },
  {
    slug: "feigro-dakwerken",
    stadLink: { tekst: "uit Enkhuizen", naar: "/website-laten-maken-enkhuizen" },
    title: "Feigro Dakwerken",
    category: "Dakdekkersdiensten",
    filterCategory: "websites",
    description: "Een krachtige merkwebsite voor dakdekkersbedrijf Feigro, met een directe lekkage-melder naast het reguliere offertetraject.",
    tags: ["Web Design", "Vakmanschap", "Leadgeneratie", "Lokale SEO"],
    image: feigroImg,
    imageSet: feigroImgSet,
    url: "https://feigro.nl",
    kernfeiten: {
      branche: { label: "Dakdekkersbedrijf", naar: "/website-laten-maken-bouwbedrijf" },
      plaats: { label: "Enkhuizen", naar: "/website-laten-maken-enkhuizen" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Offerteaanvraag en lekkagemelder"],
    },
    review: {
      naam: "Jan Groen",
      tekst: "Nieuwblik heeft echt een hele mooie website in elkaar gezet echt super blij mee bedankt !",
    },
    alts: {
      hero: "Homepage van Feigro Dakwerken op een tablet in twee handen, met de kop 'Meesters in dakwerken' en een dakdekker aan het werk",
      telefoon: "Mobiele website van Feigro Dakwerken op een iPhone in de hand, met de kop 'Meesters in dakwerken'",
    },
    detail: {
      year: "2026",
      goal: "Feigro Dakwerken uit Enkhuizen is de nieuwe naam van Feitsma Dakwerken en Groen Dakwerken, twee gevestigde dakdekkersbedrijven uit West-Friesland die hun krachten bundelden tot één bedrijf. Voor die nieuwe combinatie was een eigen, moderne website nodig die in één oogopslag laat zien wat voor bedrijf dit geworden is: geen twee aparte kleine spelers, maar één team dat platte en hellende daken op het hoogste niveau aanpakt. Daarnaast moest er onderscheid komen tussen twee heel verschillende soorten bezoekers. De ene komt oriënteren op een nieuw dak of een renovatie en heeft tijd nodig om een offerte aan te vragen. De andere staat met een lekkage in de woonkamer en wil binnen een paar tellen weten hoe die dat meldt. Beide moesten op de homepage direct hun weg vinden, zonder dat de een de ander in de weg zit.",
      idea: "Het ontwerp is gebouwd rond de vakman zelf: grootformaat fotografie van het team in actie, een stevige donkere basis met een fris groen accent, en een schuine lijn door de hero die de dynamiek van het werk terugbrengt op het scherm. De headline 'Meesters in Dakwerken' zet meteen de toon, zonder omhaal. Het belangrijkste ontwerpbesluit zat in de navigatie: naast de gebruikelijke offerteknop kreeg 'Lekkage melden' een eigen, opvallend plekje in de hoofdnavigatie. Voor Feigro is dat geen bijzaak maar een aanvraag met een heel andere urgentie, en dat verdiende een directe, eigen route in plaats van ergens weggestopt in een algemeen contactformulier.",
      details: "Voor Feigro Dakwerken, ontstaan uit de samenvoeging van Feitsma Dakwerken en Groen Dakwerken, heeft Nieuwblik in augustus 2026 een complete nieuwe website ontworpen en gebouwd voor het werkgebied West-Friesland.\n\nDe homepage brengt in een paar seconden over waar Feigro voor staat: platte en hellende daken, onderhoud en renovatie, uitgevoerd door vakmensen die er met evenveel trots als precisie op staan. De projectenpagina toont opgeleverd werk als bewijs in plaats van belofte, en het nieuwsgedeelte houdt bezoekers op de hoogte van het bedrijf en de branche.\n\nOm het contactmoment zo laag mogelijk te houden zijn er twee losse routes: een offerteaanvraag voor wie een nieuw dak of renovatie overweegt, en een directe lekkage-melder voor wie acuut een probleem heeft. Die scheiding zorgt dat urgente meldingen niet verdwijnen tussen algemene aanvragen, en dat elke bezoeker precies het formulier krijgt dat bij zijn situatie past.\n\nHet resultaat is een website die zowel de rust van een gepland project als de spoed van een lekkage moeiteloos opvangt, en die het vakmanschap van Feigro net zo stevig neerzet als de daken die ze opleveren."
    }
  },
  {
    slug: "een-bundel-geluk",
    stadLink: { tekst: "uit Enkhuizen", naar: "/website-laten-maken-enkhuizen" },
    title: "Een Bundel Geluk",
    category: "E-commerce, Gezondheid & Persoonlijke Branding",
    filterCategory: "e-commerce",
    description: "Een sfeervolle webshop en merkwebsite voor handgemaakte huidverzorging en kruidenthee uit Enkhuizen, met bestellen en vragen via WhatsApp en het verhaal van de oprichtster centraal.",
    tags: ["Webshop", "Persoonlijke Branding", "WhatsApp Integratie", "Natuurlijk Design"],
    image: eenbundelgelukImg,
    imageSet: eenbundelgelukImgSet,
    url: "https://www.eenbundelgeluk.nl",
    kernfeiten: {
      branche: { label: "Natuurlijke verzorging en kruidenthee" },
      plaats: { label: "Enkhuizen", naar: "/website-laten-maken-enkhuizen" },
      diensten: [{ label: "Webshop", naar: "/diensten/webshops" }, "Merkwebsite", "WhatsApp-koppeling"],
    },
    alts: {
      hero: "Homepage van Een Bundel Geluk op een monitor, met de kop 'Puur natuurlijk, met liefde gebundeld' en een kop kruidenthee tussen gedroogde kruiden",
      telefoon: "Mobiele website van Een Bundel Geluk op een iPhone, met de kop 'Puur natuurlijk, met liefde gebundeld'",
    },
    detail: {
      year: "2026",
      goal: "Het hoofddoel van de website is het genereren van online verkopen voor pure, handgemengde theeblends en natuurlijke verzorgingsproducten, zoals huisgemaakte tallowcrème en zepen. De site dient als een warme digitale etalage die de bezoeker meeneemt in de wereld van natuurlijke ingrediënten, vrij van synthetische toevoegingen. Daarnaast is het platform specifiek ingericht om de interactie met de klant direct en laagdrempelig te houden door communicatie uitsluitend via WhatsApp te laten verlopen. Dit stelt bezoekers in staat om heel eenvoudig persoonlijke vragen te stellen, bestellingen door te geven of een op maat gemaakte bundel aan te vragen.",
      idea: "Het digitale concept is volledig opgebouwd rondom puurheid, ambacht en een persoonlijke connectie. Er is gekozen voor een rustig en warm webdesign dat de natuurlijke oorsprong van de producten en de seizoensgebonden filosofie weerspiegelt. Door de persoonlijke reis van de oprichtster een centrale plek te geven in de navigatie en de teksten, ontstaat er direct een gevoel van vertrouwen en authenticiteit bij de bezoeker. Om dit kleinschalige karakter te versterken en conversies te stimuleren, is er een prominente zwevende integratie voor WhatsApp toegevoegd als de primaire communicatielijn. Dit idee benadrukt de warme service van Een Bundel Geluk en sluit naadloos aan bij de belofte om elk product met liefde en aandacht te behandelen.",
      details: "Voor de klant Een Bundel Geluk uit Enkhuizen is in mei 2026 een sfeervolle, persoonlijke webshop en merkwebsite ontwikkeld. De nadruk ligt op de online presentatie en verkoop van handgemaakte natuurlijke huidverzorging en kruidenthee, verweven met het authentieke verhaal van de oprichtster.\n\nDe website fungeert als een warme digitale etalage waarin het ambacht, de puurheid en de seizoensgebonden filosofie van het merk centraal staan. Bezoekers worden meegenomen in de wereld van natuurlijke ingrediënten, vrij van synthetische toevoegingen.\n\nDoor de prominente WhatsApp-integratie blijft de communicatie laagdrempelig en persoonlijk, perfect passend bij het kleinschalige en liefdevolle karakter van Een Bundel Geluk."
    }
  },
  {
    slug: "aardingsbedrijf-west-friesland",
    title: "Aardingsbedrijf West-Friesland",
    category: "Zakelijke website, Leadgeneratie, Techniek & Installatie",
    filterCategory: "websites",
    description: "Een conversiegerichte website voor specialistische aardingsdiensten met sterke lokale zichtbaarheid in West-Friesland.",
    tags: ["Web Design", "Leadgeneratie", "Lokale SEO", "Techniek"],
    image: aardingsbedrijfImg,
    imageSet: aardingsbedrijfImgSet,
    url: "https://www.aardingsbedrijfwestfriesland.nl",
    kernfeiten: {
      branche: { label: "Aardingsbedrijf", naar: "/website-laten-maken-elektricien" },
      plaats: { label: "West-Friesland", naar: "/werkgebied/west-friesland" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Lokale SEO", "Google Reviews op de site"],
    },
    alts: {
      hero: "Homepage van Aardingsbedrijf West-Friesland op een laptop in een werkplaats, met de kop 'Aardingsbedrijf voor West-Friesland' en een knop voor een offerte",
      telefoon: "Mobiele website van Aardingsbedrijf West-Friesland op een iPhone in de hand bij een elektriciteitskast, met de kop 'Aardingsbedrijf voor West-Friesland'",
    },
    detail: {
      year: "2026",
      goal: "Het hoofddoel van de website is gerichte leadgeneratie binnen de regio West-Friesland (waaronder Hoorn, Enkhuizen en Medemblik). De site dient als een modern en betrouwbaar kanaal dat particulieren en bedrijven informeert over de cruciale veiligheid van aarding en de verplichte NEN-1010 norm. Tegelijkertijd moet het platform de drempel voor interactie zo laag mogelijk maken, zodat bezoekers moeiteloos en snel een offerte kunnen aanvragen of een afspraak kunnen inplannen voor een inspectie.",
      idea: "Het digitale concept is gebouwd rondom autoriteit, veiligheid en directe actie. Er is gekozen voor een strak, professioneel webdesign dat complexe en technische materie toegankelijk maakt voor de consument. Door het visueel uitlichten van de risico's van slechte aarding (zoals brandgevaar en defecte apparatuur) wordt de noodzaak van de dienstverlening direct duidelijk. Om conversies te stimuleren, zijn er opvallende en zwevende contactmogelijkheden geïntegreerd, waaronder directe knoppen voor bellen, WhatsApp en het aanvragen van offertes. De prominente weergave van klantbeoordelingen (Google Reviews) vormt de laatste schakel in het ontwerp om sociaal bewijs en vertrouwen te leveren.",
      details: "Voor de klant Aardingsbedrijf West-Friesland is een compleet nieuwe, conversiegerichte online omgeving ontwikkeld door Nieuwblik. De nadruk ligt op het helder presenteren van specialistische diensten, zoals hulpaarding, diepte-aarding en het uitvoeren van metingen, gekoppeld aan een sterke lokale zichtbaarheid in de regio.\n\nDe website fungeert als een betrouwbaar digitaal kanaal voor zowel particulieren als bedrijven in heel West-Friesland. Door technische informatie over aarding en de NEN-1010 norm helder te presenteren, wordt vertrouwen opgebouwd en de drempel verlaagd om contact op te nemen.\n\nMet zwevende contactknoppen, directe offerte-aanvragen en geïntegreerde Google Reviews is de site volledig ingericht op leadgeneratie en conversie."
    }
  },
  {
    slug: "vv-madjoe",
    stadLink: { tekst: "in Enkhuizen", naar: "/website-laten-maken-enkhuizen" },
    title: "VV Madjoe",
    category: "Sportvereniging",
    filterCategory: "websites",
    description: "Een clubwebsite voor volleybalvereniging Madjoe uit Enkhuizen, met een eigen pagina per team, online lid worden en inschrijven voor evenementen, en een beheeromgeving voor de club.",
    tags: ["Maatwerk", "Lokale SEO", "Teampagina's", "Sportvereniging"],
    image: vvmadjoeImg,
    imageSet: vvmadjoeImgSet,
    url: "https://vvmadjoe.nl",
    kernfeiten: {
      branche: { label: "Volleybalvereniging", naar: "/website-laten-maken-sportschool" },
      plaats: { label: "Enkhuizen", naar: "/website-laten-maken-enkhuizen" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Online inschrijven en betalen", "Beheeromgeving", "Lokale SEO"],
    },
    review: {
      naam: "Arina Bonekamp",
      tekst: "Nieuwblik heeft de website van Volleybalvereniging Madjoe in een nieuw jasje gestoken. Niet alleen was er veel aandacht voor de voorkant, maar ook voor de achterkant van de website. Als er dingen aangepast moeten worden aan de site, wordt het altijd snel geregeld. Heel blij met onze samenwerking!",
    },
    alts: {
      hero: "Homepage van VV Madjoe op een monitor, met de kop 'Dé volleybalclub van Enkhuizen en West-Friesland' en een foto van een wedstrijd in de sporthal",
      telefoon: "Mobiele website van VV Madjoe op een iPhone in de hand, met de kop 'Dé volleybalclub van Enkhuizen en West-Friesland'",
    },
    detail: {
      year: "2025",
      goal: "Volleybalvereniging Madjoe bestaat sinds 1950 en is een van de grootste volleybalverenigingen in de regio: van de Volley Stars van zes jaar via jeugdteams en acht heren- en acht damesteams tot Heren 1 in de Topdivisie en recreanten van boven de 65. Zo'n club heeft niet één bezoeker maar vijf. Een ouder zoekt wanneer de jeugd traint, een speler wil zijn teamindeling zien, een nieuwkomer wil weten of volleybal iets voor hem is, een ondernemer overweegt sponsoring en een lid zoekt de contributie. De opdracht was één website waar ieder van hen binnen een paar tikken zijn antwoord vindt, die het jubileumjaar waardig neerzet, en die in Google gevonden wordt door iedereen in de regio die op zoek is naar een volleybalclub.",
      idea: "De site draait om twee dingen: de teams en de drempel om lid te worden. Elk team kreeg een eigen pagina met competitieklasse, trainer, trainingstijden en zaal, de selectie en de eigen sponsors. Op de overzichtspagina filter je in één tik op jeugd, heren of dames. Daarnaast staan 'Proefles aanvragen' en 'Lid worden' overal binnen bereik, want dat is de stap waar een vereniging van groeit.\n\nHet ontwerp is fris en sportief in het groen van de club, met grote foto's van de eigen leden in plaats van stockbeelden. Een oranje knop naar het 75-jarig jubileum geeft het feestjaar een vaste plek in de navigatie. Het resultaat voelt als de club zelf: sportief, gezellig en voor iedereen.",
      details: "Voor volleybalvereniging Madjoe in Enkhuizen bouwde Nieuwblik een clubwebsite voor leden, ouders, sponsors en nieuwe spelers uit heel West-Friesland.\n\nDe homepage laat in één scherm zien waar de club voor staat en wat er speelt: de eerstvolgende evenementen uit de agenda, het laatste clubnieuws, de sponsors en een directe link naar de wedstrijdprogramma's, uitslagen en standen van Sporthal De Drecht op volleybal.nl. Zo hoeft de club die gegevens niet dubbel bij te houden.\n\nHet hart van de site zijn de teampagina's. Ieder team, van de Volley Stars en de jeugd tot acht heren- en acht damesteams, heeft een eigen pagina met klasse, trainer, trainingstijden, selectie en eigen sponsors. Spelers delen die pagina, ouders vinden er in een oogopslag wanneer ze moeten rijden, en sponsors zien hun logo terug bij het team dat ze steunen.\n\nOm nieuwe leden binnen te halen is de proefles het startpunt. Het aanvraagformulier vraagt eerst voor welke groep de proefles is, Volley Stars, jeugd, heren, dames of recreanten, zodat de club meteen weet wie er komt. Wie daarna lid wil worden, doorloopt online een aanmelding in vijf stappen: gegevens, volleybal, vrijwilligerswerk, betaling via automatische incasso en toestemmingen, inclusief het uploaden van een pasfoto voor de spelerspas. De lidmaatschapspagina zet contributie, betaalwijze en opzeggen helder op een rij.\n\nOok het clubleven buiten de competitie loopt via de site. Voor evenementen zoals het Hemelvaarttoernooi, beachvolleybal, de Volleybalspeeltuin en de seizoensopening schrijf je je online in en betaal je direct met iDEAL of creditcard, en bedrijven kunnen er een bal sponsoren met hun eigen logo. Elke inzending komt automatisch per e-mail binnen bij de juiste commissie. In een afgeschermde beheeromgeving ziet het bestuur alle aanmeldingen, proeflessen, afmeldingen en inschrijvingen overzichtelijk bij elkaar, met zoeken, betaalstatus en een export naar Excel. Voor sponsors is er een eigen route met de mogelijkheden als bord-, kleding- of evenementsponsor en manieren om de club gratis te steunen, zoals de VriendenLoterij, SponsorKliks en Vomar Klant is Koning.\n\nVoor de vindbaarheid is de site ingericht op zoekopdrachten als 'volleybal Enkhuizen' en 'volleybalclub West-Friesland', met teksten die ook Bovenkarspel, Hoogkarspel en Andijk noemen. Elke pagina heeft een eigen titel en beschrijving, en gestructureerde data vertelt Google dat het om een sportorganisatie gaat, met de sporthal als locatie en elk team als SportsTeam. Doordat de pagina's vooraf worden gerenderd, ziet een zoekmachine elke teampagina volledig, niet alleen een lege schil.\n\nHet resultaat is een website die het hele clubleven draagt, van de eerste proefles tot het jubileumboek over 75 jaar Madjoe. En omdat Nieuwblik ook uit de regio komt, staan we zelf trots tussen de sponsors van de club."
    }
  },
  {
    slug: "quantum-rehab-europe",
    title: "Quantum Rehab Europe",
    category: "Revalidatietechnologie",
    filterCategory: "websites",
    description: "Een digitaal platform voor de elektrische rolstoelen van Quantum Rehab, met maatwerk dealerportaal en interactieve productconfiguraties.",
    tags: ["WordPress", "Elementor", "Custom Dashboard", "Maatwerk"],
    image: quantumrehabImg,
    imageSet: quantumrehabImgSet,
    url: "https://quantumrehab.eu",
    kernfeiten: {
      branche: { label: "Elektrische rolstoelen" },
      plaats: { label: "Europa" },
      diensten: [{ label: "Website op maat", naar: "/diensten/website-op-maat" }, "Dealerdashboard met login", "Interactieve productweergaven", "Brochure- en documentatiesysteem"],
    },
    alts: {
      hero: "Homepage van Quantum Rehab op een monitor in een revalidatiekliniek, met de kop '#1 for Rehab Power' en een vrouw in een elektrische rolstoel naast een paard",
      telefoon: "Mobiele website van Quantum Rehab op een iPhone in de hand in een oefenzaal, met de kop '#1 for Rehab Power'",
    },
    detail: {
      year: "2025",
      goal: "Quantum Rehab biedt technologische oplossingen zoals de Edge 3, 4Front 2 en de iLevel-technologie. De grootste uitdaging was om deze complexe revalidatieproducten overzichtelijk en aantrekkelijk te presenteren, zowel voor eindgebruikers als voor dealers en zorgprofessionals.",
      idea: "De site draait op WordPress en is opgebouwd met Elementor, in een strak en modern design dat past bij de uitstraling van Quantum Rehab. Het interne team beheert de inhoud zelf.",
      details: "Nieuwblik heeft met trots de gloednieuwe website voor Quantum Rehab ontworpen en gelanceerd. Quantum Rehab maakt elektrische rolstoelen op maat en revalidatietechnologie. Voor dit merk hebben wij een online platform gemaakt rond hun focus op innovatie, prestaties en onafhankelijkheid.\n\nVoor het internationale netwerk van distributeurs en dealers hebben we een op maat gemaakt dashboard ontwikkeld, afgeschermd met een veilige login. Binnen deze afgeschermde omgeving kunnen partners snel schakelen, specifieke handleidingen inzien en direct navigeren naar essentiële zakelijke tools. Dit maatwerk portaal stroomlijnt de communicatie en zorgt ervoor dat dealers altijd de juiste technische gegevens en ondersteuning veilig binnen handbereik hebben.\n\nDe elektrische rolstoelen van Quantum Rehab draaien om maatwerk en persoonlijke behoeften. Daarom hebben we interactieve productweergaven geïntegreerd waarbij bezoekers de verschillende modellen en geavanceerde besturingssystemen, zoals de Q-Logic 3, in detail kunnen ontdekken. Bezoekers kunnen de verschillende kleuropties en configuraties bekijken.\n\nGezien de technische aard van de producten is uitgebreide documentatie belangrijk. We hebben een overzichtelijk systeem gebouwd voor alle brochures, productspecificaties en handleidingen. Gebruikers vinden en downloaden de nieuwste materialen, en de websitebeheerders voegen via de achterkant zelf nieuwe bestanden toe.\n\nDe website is gebouwd in WordPress met Elementor en combineert het maatwerk dashboard met de uitgebreide productweergaven, voor Quantum Rehab en hun internationale netwerk van dealers."
    },
    credits: {
      intro: "Mede mogelijk gemaakt door",
      name: "Roy Kooiman",
      company: "verbeterjewebsite.nl",
      url: "https://www.verbeterjewebsite.nl"
    }
  },
  {
    slug: "pride-mobility-europe",
    title: "Pride Mobility Europe",
    category: "Mobiliteit & Healthcare",
    filterCategory: "websites",
    description: "Een Europese website voor scootmobielen en rolstoelen van Pride Mobility, met een dealerportaal achter een login, producten in elke kleur te bekijken en brochures om te downloaden.",
    tags: ["WordPress", "Elementor", "Custom Dashboard", "Maatwerk"],
    image: pridemobilityImg,
    imageSet: pridemobilityImgSet,
    url: "https://www.pridemobility.eu",
    kernfeiten: {
      branche: { label: "Scootmobielen en rolstoelen" },
      plaats: { label: "Europa" },
      diensten: [{ label: "Website op maat", naar: "/diensten/website-op-maat" }, "Dashboard met login", "Interactieve productweergaven", "Brochuresysteem"],
    },
    alts: {
      hero: "Homepage van Pride Mobility Europe op een MacBook Pro op schoot, met de kop 'Live your best with Pride' en een man in een rolstoel aan het water",
      telefoon: "Mobiele website van Pride Mobility Europe op een iPhone in de hand, met de kop 'Live your best with Pride'",
    },
    detail: {
      year: "2025",
      goal: "Pride Mobility zocht een oplossing die eenvoudig te beheren was en tegelijk meer kon dan een standaardsite: een afgeschermde omgeving voor gebruikers, gedetailleerde productweergaven en een manier om productinformatie te delen met hun internationale netwerk.",
      idea: "De site draait op WordPress en is opgebouwd met Elementor. Zo voert het beheerteam zelf aanpassingen door, terwijl lay-out en vormgeving intact blijven.",
      details: "Nieuwblik is ongelooflijk trots op de lancering van de gloednieuwe website voor Pride Mobility Europe. Pride Mobility had een online platform nodig voor hun scootmobielen en rolstoelen, voor zowel de eindgebruiker als hun dealernetwerk.\n\nEen van de kernonderdelen van dit project was de ontwikkeling van een speciaal op maat gemaakt dashboard, gekoppeld aan een strak geconfigureerde login-omgeving. Via dit portaal kunnen ingelogde gebruikers efficiënt navigeren door een afgeschermde omgeving, ingericht voor specifieke klant- of dealerbehoeften. Het stroomlijnt de achterkant van de website en zorgt ervoor dat gevoelige of exclusieve informatie veilig en overzichtelijk wordt gepresenteerd.\n\nOmdat de mobiliteitsscooters en rolstoelen van Pride Mobility sterk leunen op persoonlijk design en comfort, hebben we een interactieve module geïntegreerd waarmee bezoekers de producten in verschillende kleuropties kunnen bekijken. Zo ziet de bezoeker het product in de kleur die hij zoekt.\n\nDaarnaast hebben we een systeem voor brochures en productspecificaties ontwikkeld. Bezoekers bekijken en downloaden de nieuwste digitale brochures, en beheerders voegen zelf nieuwe documentatie toe.\n\nDe website is gebouwd in WordPress met Elementor, aangevuld met het maatwerk dashboard, de login-omgeving en de interactieve productweergaven."
    },
    credits: {
      intro: "Mede mogelijk gemaakt door",
      name: "Roy Kooiman",
      company: "verbeterjewebsite.nl",
      url: "https://www.verbeterjewebsite.nl"
    }
  },
  {
    slug: "puur-in-harmonie",
    title: "Puur in Harmonie",
    category: "Holistische Salon",
    filterCategory: "websites",
    description: "Digitale rust en balans voor een holistische salon. Een minimalistische ervaring die even ontspannend is als de behandeling zelf.",
    tags: ["Web Design", "Wellness", "E-commerce", "Stripe"],
    image: puurCaseImg,
    imageSet: puurCaseImgSet,
    url: "https://www.puurinharmonie.nl",
    kernfeiten: {
      branche: { label: "Holistische salon", naar: "/website-laten-maken-schoonheidssalon" },
      plaats: { label: "Midwoud", naar: "/website-laten-maken-medemblik" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Webshop met Stripe"],
    },
    alts: {
      hero: "Homepage van Puur in Harmonie op een monitor in een salon, met de kop 'Rust uit bij Puur in Harmonie' en de Google-score van de salon",
      telefoon: "Mobiele website van Puur in Harmonie op een iPhone in de hand, met de kop 'Rust uit bij Puur in Harmonie'",
      extra: "Mobiele website van Puur in Harmonie in de hand, met de kop 'Hallo, ik ben Heleen' en een foto van Heleen",
    },
    detail: {
      year: "2026",
      goal: "De eigenaresse, Heleen, zocht een online vertaling van haar fysieke salon. Het doel was een platform dat bezoekers direct in de juiste sfeer brengt en professionaliteit uitstraalt.",
      idea: "Een 'Mobile First' aanpak met een minimalistisch designpalet van zandtinten, zacht groen en veel witruimte. We gebruikten elegante serif-lettertypes voor een luxe uitstraling.",
      details: "Voor Puur in Harmonie creëerden we een digitale ervaring die rust en balans ademt. De oude situatie miste de visuele rust en technische finesse voor mobiele apparaten.\n\nWe bouwden een frontend die meeschaalt van smartphone tot desktop. Met een Stripe-koppeling voor de webshop kunnen klanten online bestellen. De vormgeving volgt Heleens visie: professioneel, warm en toegankelijk."
    }
  },
  {
    slug: "jord-de-boer-osteopathie",
    title: "Jord de Boer Osteopathie",
    category: "Osteopathie",
    filterCategory: "websites",
    description: "Een rustige, persoonlijke website voor osteopaat Jord de Boer in Almere Poort, met online afspraken plannen, transparante tarieven en heldere uitleg over vergoeding.",
    tags: ["Web Design", "Online Afspraken", "Lokale SEO", "Zorg"],
    image: jorddeboerImg,
    imageSet: jorddeboerImgSet,
    url: "https://jorddeboerosteopathie.nl",
    kernfeiten: {
      branche: { label: "Osteopathie", naar: "/website-laten-maken-therapeut" },
      plaats: { label: "Almere Poort", naar: "/website-laten-maken-almere" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Online afspraken plannen", "Lokale SEO"],
    },
    alts: {
      hero: "Homepage van Jord de Boer Osteopathie op een monitor in een praktijk, met de kop 'Osteopaat Veel Beter: Herstel je bewegingsvrijheid' en een foto van Jord",
      telefoon: "Mobiele website van Jord de Boer Osteopathie op een iPhone in de hand, met de kop 'Osteopaat Veel Beter: Herstel je bewegingsvrijheid'",
    },
    detail: {
      year: "2024",
      goal: "Jord de Boer is geregistreerd osteopaat in Almere Poort, afgestudeerd aan het Sutherland College en aangesloten bij het Nederlands Register voor Osteopathie. Wie een osteopaat zoekt, heeft meestal al een tijd last van rug, nek of een blessure en twijfelt over drie dingen: helpt dit bij mijn klacht, heb ik een verwijzing nodig, en wordt het vergoed? De website moest die twijfels wegnemen voordat iemand belt, en de stap naar een eerste afspraak zo klein mogelijk maken. Tegelijk moest de praktijk goed gevonden worden door mensen in Almere die zoeken op hun klacht of op 'osteopaat Almere'.",
      idea: "Het ontwerp is rustig en persoonlijk: een zwart-witte basis met veel witruimte, een elegante serif met een cursief accentwoord in de koppen en echte foto's van Jord in zijn praktijk. Geen klinische sfeer, maar het gevoel dat je hier gehoord wordt. De belangrijkste beslissing zat in de route naar een afspraak: 'Plan Afspraak' staat vast in de navigatie en leidt rechtstreeks naar de online agenda, zodat een bezoeker zonder telefoontje of wachttijd een moment kiest. Wie eerst iets wil vragen, kan via de WhatsApp-knop direct een bericht sturen.",
      details: "Voor osteopaat Jord de Boer in Almere Poort bouwde Nieuwblik een website die twijfel wegneemt en van een bezoeker met klachten een geplande afspraak maakt.\n\nDe homepage beantwoordt meteen de vragen die mensen tegenhouden. Bovenaan staat dat je geen verwijzing van de huisarts nodig hebt, met de Google-reviews ernaast als sociaal bewijs. Daaronder maakt de bezoeker kennis met Jord zelf, zijn opleiding en registratie, en ziet hij bij welke klachten osteopathie kan helpen: rug- en nekpijn, hoofdpijn en migraine, sportblessures, maag- en darmklachten, gewrichtsklachten en klachten na een ongeluk of operatie.\n\nTarieven staan niet verstopt maar gewoon op de pagina, per consult met wat je ervoor krijgt. Een aparte tarievenpagina legt uit hoe vergoeding vanuit de aanvullende verzekering werkt, dat het niet ten koste gaat van je eigen risico, en beantwoordt de meest gestelde vragen. Afspraken plannen gaat online via het boekingssysteem van de praktijk, bereikbaar vanaf elke pagina.\n\nVoor de lokale vindbaarheid is elke pagina ingericht op wat mensen in Almere echt zoeken, zoals 'osteopaat Almere Poort', 'rugpijn behandelen Almere' en 'tarieven osteopathie Almere'. Gestructureerde data geeft Google het adres, de openingstijden, de prijsklasse en de contactgegevens van de praktijk, en de veelgestelde vragen zijn als FAQ gemarkeerd. Met een blog vol achtergrond over osteopathie en specifieke klachten groeit de site bovendien mee in zoekopdrachten.\n\nHet resultaat is een website die net zo werkt als Jord in zijn praktijk: eerst luisteren, dan helder uitleggen, en daarna direct aan de slag."
    }
  },
  {
    slug: "danique-kwakman",
    title: "Danique Kwakman",
    category: "Orthomoleculaire Therapie",
    filterCategory: "websites",
    description: "Holistische gezondheidswebsite gericht op hormoonbalans, darmgezondheid en energie optimalisatie.",
    tags: ["Web Design", "Gezondheid", "Therapie"],
    image: daniquekwakmanImg,
    imageSet: daniquekwakmanImgSet,
    url: "https://daniquekwakman.nl",
    kernfeiten: {
      branche: { label: "Orthomoleculaire therapie", naar: "/website-laten-maken-therapeut" },
      plaats: { label: "Hoorn", naar: "/werkgebied/hoorn" },
      diensten: ["Webdesign", "Website-ontwikkeling"],
    },
    review: {
      naam: "Danique Kwakman",
      tekst: "Super fijne samenwerking! Er werd echt geluisterd naar mijn wensen en mijn visie is vertaald naar een professionele en mooie website. Goede communicatie, snelle reacties en een resultaat waar ik heel blij mee ben. Mega aanrader!",
    },
    alts: {
      hero: "Homepage van Danique Kwakman op een Apple Pro Display, met een foto van Danique aan zee en haar uitleg als hormoon- en darmtherapeut in Hoorn",
      telefoon: "Mobiele website van Danique Kwakman op een iPhone in de hand op het strand, met een foto van Danique",
    },
    detail: {
      year: "2023",
      goal: "Het doel was om een digitale vertaling te maken van Danique haar holistische benadering. De website moest niet alleen informatief zijn, maar ook een gevoel van rust, balans en professionaliteit uitstralen naar potentiële cliënten.",
      idea: "We hebben gekozen voor een 'luxury minimalism' benadering. Door gebruik te maken van veel witruimte, zachte natuurlijke tinten en hoogwaardige typografie, weerspiegelt de site de rust die een cliënt ervaart tijdens een sessie. De navigatie is intuïtief gehouden om de drempel voor het maken van een afspraak zo laag mogelijk te maken.",
      details: "Voor Danique Kwakman hebben we een complete digitale transformatie gerealiseerd. Van een initieel concept tot een volledig geoptimaliseerd platform. De uitdaging lag in het combineren van de wetenschappelijke kant van orthomoleculaire therapie met de persoonlijke, warme aanpak van Danique. \n\nDe website werkt als online visitekaartje, met duidelijke knoppen om een afspraak te maken en een heldere dienstenstructuur. We hebben de focus gelegd op snelle laadtijden en een goede weergave op mobiele apparaten."
    }
  },
  {
    slug: "erica-van-dijk",
    title: "Erica van Dijk",
    category: "HR Interim & Advies",
    filterCategory: "websites",
    description: "Professionele website voor HR interim manager en adviseur met focus op expertise en vertrouwen.",
    tags: ["Web Design", "HR", "Zakelijke Diensten"],
    image: ericavandijkImg,
    imageSet: ericavandijkImgSet,
    url: "https://ericavandijk.nl",
    kernfeiten: {
      branche: { label: "HR interim en advies", naar: "/website-laten-maken-coach" },
      plaats: { label: "Uitgeest", naar: "/regio/noord-holland" },
      diensten: ["Webdesign", "Website-ontwikkeling", "SEO"],
    },
    alts: {
      hero: "Homepage van Erica van Dijk op een MacBook Pro, met de kop 'HR Interim & Advies' op een rode achtergrond met haar portret",
      telefoon: "Mobiele website van Erica van Dijk op een iPhone in de hand, met de kop 'HR Interim & Advies'",
    },
    detail: {
      year: "2024",
      goal: "Een online platform neerzetten dat de jarenlange expertise van Erica in HR interim management onderstreept en tegelijkertijd herkenbaar en benaderbaar blijft.",
      idea: "De focus lag op persoonlijke branding. Door gebruik te maken van professionele fotografie en een strakke, zakelijke kleurstelling met subtiele accenten, straalt de website direct autoriteit en betrouwbaarheid uit.",
      details: "Erica van Dijk zocht een website die haar professionaliteit in de HR-sector kon dragen. We hebben een maatwerk oplossing geboden waarbij haar diensten helder worden gepresenteerd en haar ervaring direct zichtbaar is. \n\nHet platform is ingericht op vindbaarheid in zoekmachines (SEO) en richt zich op bedrijven die tijdelijke HR-ondersteuning zoeken."
    }
  },
  {
    slug: "bushido-shop",
    title: "Bushido Shop",
    category: "E-commerce",
    filterCategory: "websites",
    description: "E-commerce platform voor Japanse vechtsportartikelen en authentieke culturele items.",
    tags: ["E-commerce", "Web Design", "Branding"],
    image: bushidoshopImg,
    imageSet: bushidoshopImgSet,
    url: "https://bushidoshop.nl",
    kernfeiten: {
      branche: { label: "Japanse zwaarden" },
      plaats: { label: "Lutjebroek", naar: "/werkgebied/west-friesland" },
      diensten: [{ label: "Webshop", naar: "/diensten/webshops" }, "Webdesign", "Productfilters"],
    },
    review: {
      naam: "Henk Slok",
      tekst: "Wat een fijn bedrijf fantastisch om met deze jongens te mogen samenwerken het resultaat een prachtige website en sales de begeleiding is heel prettig en je kan altijd terecht aftersales zijn ook zeer professioneel kan het iedereen aanraden",
    },
    alts: {
      hero: "Homepage van Bushido Shop op een monitor, met de kop 'Exclusive Japanese Swords in Europe' naast een zwart-witportret",
      telefoon: "Mobiele website van Bushido Shop op een iPhone in de hand, met de kop 'Exclusive Japanese Swords in Europe'",
    },
    detail: {
      year: "2023",
      goal: "Het creëren van een moderne webshop die de Japanse vechtkunstcultuur eer aandoet en tegelijkertijd overzichtelijk werkt voor een breed publiek.",
      idea: "Een minimalistisch design geïnspireerd op Japanse esthetiek, gecombineerd met de functies van een webshop. Focus op productpresentatie en een kort afrekenproces.",
      details: "Voor Bushido Shop hebben we de volledige online identiteit herzien. De uitdaging was om een grote hoeveelheid producten overzichtelijk te presenteren zonder dat de sfeer van de vechtsport verloren ging. \n\nDe webshop kreeg een op maat gemaakt filtersysteem en een eenvoudig afrekentraject."
    }
  },
  {
    slug: "carbon6",
    title: "Carbon6",
    category: "Verhuur van bedrijfsruimtes",
    filterCategory: "websites",
    description: "Website voor Carbon6, verhuur van bedrijfsruimtes in Heerlen, met een overzicht van de beschikbare ruimtes.",
    tags: ["Web Development", "Vastgoed", "UI/UX"],
    image: carbon6Img,
    imageSet: carbon6ImgSet,
    url: "https://carbon6.nl",
    kernfeiten: {
      // Geen branchelink: er is geen pagina voor verhuur van bedrijfsruimtes (makelaar past niet).
      branche: { label: "Verhuur van bedrijfsruimtes" },
      // Geen Heerlen-pagina; de regiopagina Zuid-Nederland dekt Limburg.
      plaats: { label: "Heerlen", naar: "/regio/zuid-nederland" },
      diensten: ["Webdesign", "Website-ontwikkeling"],
    },
    alts: {
      hero: "Homepage van Carbon6 op een monitor in een kantoor, met een foto van het Carbon6-gebouw en een knop om de ruimtes te bekijken",
      telefoon: "Mobiele website van Carbon6 op een iPhone in de hand voor een kantoorgebouw, met de beschikbare ruimtes",
    },
    metaBeschrijving: "Website voor Carbon6 in Heerlen: verhuur van kantoor-, vergader- en evenementenruimtes vlak naast het station, met een overzicht per type ruimte.",
    detail: {
      // Jaar en zoekfunctie (kaarten, filters) weggelaten tot de klant ze bevestigt.
      goal: "Het aanbod aan kantoor-, vergader- en evenementenruimtes van Carbon6 in Heerlen overzichtelijk online zetten.",
      idea: "Een 'user-first' interface waarin de beschikbare ruimtes centraal staan.",
      details: "Voor Carbon6, een bedrijvenverzamelgebouw vlak naast het station in Heerlen, bouwden we een website met een overzicht van de beschikbare ruimtes per type: kantoorruimtes, vergaderruimtes, evenementenruimtes, sport- en dansruimtes en flexwerkplekken. \n\nDe visuele stijl is modern en strak gehouden."
    }
  },
  {
    slug: "casper-nieskens-pt",
    title: "Casper Nieskens PT",
    category: "Personal Training",
    filterCategory: "websites",
    description: "Professioneel fitness coaching platform met gepersonaliseerde trainingsprogramma's.",
    tags: ["Web Design", "Fitness", "Branding"],
    image: caspernieskensptImg,
    imageSet: caspernieskensptImgSet,
    url: "https://caspernieskenspt.com",
    kernfeiten: {
      branche: { label: "Personal training", naar: "/website-laten-maken-personal-trainer" },
      plaats: { label: "Enkhuizen", naar: "/website-laten-maken-enkhuizen" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Logo en huisstijl"],
    },
    alts: {
      hero: "Homepage van Casper Nieskens PT op een laptop in een sportschool, met de kop 'Spierpijn is onze liefdestaal' en een foto van Casper",
      telefoon: "Mobiele website van Casper Nieskens PT op een iPhone in de hand in een sportschool, met de kop 'Spierpijn is onze liefdestaal'",
    },
    metaBeschrijving: "Website voor personal trainer Casper Nieskens uit Enkhuizen, met een helder pad van kennismaking naar het boeken van een eerste sessie.",
    detail: {
      year: "2024",
      goal: "Casper positioneren als de expert op het gebied van personal training en coaching door zijn passie en resultaten visueel tastbaar te maken voor een nieuwe doelgroep.",
      idea: "Een dynamisch design dat energie en beweging uitstraalt. Door het gebruik van video-content en krachtige actie-shots krijgt de bezoeker direct een gevoel bij de trainingen van Casper.",
      details: "Voor Casper Nieskens hebben we een website ontwikkeld die meer is dan een digitaal portfolio. \n\nBezoekers worden via een helder pad geleid van kennismaking naar het boeken van hun eerste sessie. De website is gekoppeld aan de coaching tools die Casper met zijn cliënten gebruikt."
    }
  },
  {
    slug: "edventure-boats",
    title: "Edventure Boats",
    category: "Avontuur & Toerisme",
    filterCategory: "websites",
    description: "Water avontuur boekingsplatform voor spannende boot ervaringen.",
    tags: ["Web Design", "Boekingssysteem", "Toerisme"],
    image: edventureboatsImg,
    imageSet: edventureboatsImgSet,
    url: "https://edventureboats.com",
    kernfeiten: {
      branche: { label: "Boottochten", naar: "/website-laten-maken-evenementenbureau" },
      plaats: { label: "Enkhuizen", naar: "/website-laten-maken-enkhuizen" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Online boekingssysteem"],
    },
    alts: {
      hero: "Homepage van Edventure Boats op een laptop aan boord van een zeilboot, met de kop 'Avontuur op het water' en een speedboot op het water",
      telefoon: "Mobiele website van Edventure Boats op een iPhone in de hand in een jachthaven, met de kop 'Avontuur op het water'",
    },
    detail: {
      year: "2023",
      goal: "Het vakantiegevoel direct oproepen op het scherm en het boekingsproces voor een bootavontuur net zo soepel maken als de tocht zelf.",
      idea: "Gebruik van panoramische beelden en een levendig kleurenpalet. Het boekingssysteem is volledig geïntegreerd en geoptimaliseerd voor mobiel gebruik, zodat mensen letterlijk aan de kade kunnen boeken.",
      details: "Edventure Boats zocht een partner die de opwinding van een dag op het water kon vertalen naar het web. We hebben een website gecreëerd die draait om beleving. \n\nHet boekingssysteem zit in de website zelf, zodat bezoekers een tocht direct online boeken."
    }
  },
  {
    slug: "esveld-installatie",
    title: "Esveld Installatie",
    category: "Installatiebedrijf",
    filterCategory: "websites",
    description: "Website voor een installatiebedrijf in Dordrecht en Lage Zwaluwe, met een eigen pagina per dienst en de 24/7 nooddienst altijd in beeld.",
    tags: ["Website installatiebedrijf", "Webdesign", "Lokale SEO", "Dordrecht"],
    image: esveldinstallatieImg,
    imageSet: esveldinstallatieImgSet,
    url: "https://esveldinstallatie.nl",
    kernfeiten: {
      branche: { label: "Installatiebedrijf", naar: "/website-laten-maken-installateur" },
      plaats: { label: "Dordrecht en Lage Zwaluwe", naar: "/website-laten-maken-dordrecht" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Lokale SEO", "Pagina per dienst"],
    },
    review: {
      naam: "Niels van Esveld",
      tekst: "Nieuwblik heeft voor ons bedrijf de website onderhanden genomen, heel fijn en direct contact, handelt snel en luistert niet alleen naar je wens maar neemt ook initiatief.",
    },
    alts: {
      hero: "Homepage van Esveld Installatie op een monitor, met het nummer van de 24/7 nooddienst bovenaan en de kop 'Esveld gebeld is warmte hersteld'",
      telefoon: "Mobiele website van Esveld Installatie op een iPhone in de hand, met de kop 'Esveld gebeld is warmte hersteld'",
    },
    detail: {
      year: "2024",
      goal: "Een website die laat zien hoe breed Esveld Installatie werkt, voor particulieren en voor bedrijven, en die in de regio Dordrecht goed te vinden is.",
      idea: "Elke dienst een eigen pagina, de nooddienst bovenaan elke pagina en een aparte ingang voor zakelijke klanten. Zo vindt iedere bezoeker snel wat bij zijn vraag past.",
      details: "Nieuwblik bouwde de website van Esveld Installatie, een installatiebedrijf in Dordrecht en Lage Zwaluwe voor particulieren en bedrijven. Van cv-ketels en warmtepompen tot proceswater en perslucht in productiehallen.\n\nDe vorige website stond nog onder de naam Van Esveld installatie: vier menu-items en een fotoslider op de homepage. Met de nieuwe site laat Esveld zien hoe breed het werk is, met een helder verhaal voor elke klant.",
      secties: [
        {
          kop: "Een website voor installateurs die op mobiel werkt",
          tekst: "Wie een lekkage of een kapotte cv-ketel heeft, zoekt vaak op de telefoon. Op de mobiele site van Esveld Installatie is het nummer van de nooddienst daarom direct klikbaar en is het bedrijf met één tik via WhatsApp bereikbaar. Elke pagina past zich aan het scherm aan, zonder inzoomen of opzij scrollen.",
        },
        {
          kop: "Een pagina per dienst, goed vindbaar in Google",
          tekst: "Elke dienst heeft een eigen pagina, van cv-ketel onderhoud en warmtepomp installeren tot riool verstopt en lekkend dak. Zo sluit elke pagina aan op waar mensen in de regio Dordrecht naar zoeken, in plaats van één algemene dienstenpagina.",
        },
        {
          kop: "Lokale SEO voor Dordrecht en Lage Zwaluwe",
          tekst: "Beide vestigingen staan met adres, telefoonnummer en openingstijden in de gestructureerde gegevens voor Google. Een pagina over het werkgebied en een pagina voor installatiebedrijf Dordrecht vangen de lokale zoekopdrachten op, en de projecten laten zien welk werk er in de buurt is gedaan.",
        },
        {
          kop: "Snel contact, ook voor bedrijven",
          tekst: "Particulieren vragen een offerte aan via het formulier en zien de tarieven gewoon op de site. Zakelijke klanten hebben een eigen pagina over procesinstallaties, luchtbehandeling en leidingwerk, met cases van Quooker en Pelican Rouge.",
        },
      ],
      link: {
        intro: "Ook een website voor je installatiebedrijf?",
        label: "Website laten maken voor installateurs",
        naar: "/website-laten-maken-installateur",
      },
    }
  },
  {
    slug: "karate-school-cor-slok",
    title: "Karate School Cor Slok",
    category: "Vechtsport",
    filterCategory: "websites",
    description: "Dynamische karateschool website met lesroosters en leden portal.",
    tags: ["Web Design", "Sport", "Community"],
    image: karateschoolcorslokImg,
    imageSet: karateschoolcorslokImgSet,
    url: "https://karateschoolcorslok.nl",
    kernfeiten: {
      branche: { label: "Karateschool", naar: "/website-laten-maken-sportschool" },
      plaats: { label: "Wervershoof", naar: "/website-laten-maken-medemblik" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Online inschrijven"],
    },
    alts: {
      hero: "Homepage van Karate School Cor Slok op een laptop in een dojo, met de kop 'Ontdek de kracht van karate' en een knop voor een gratis proefles",
      telefoon: "Mobiele website van Karate School Cor Slok op een iPhone in de hand in een dojo, met de kop 'Ontdek de kracht van karate'",
    },
    detail: {
      year: "2024",
      goal: "De lange traditie van de karateschool moderniseren en de drempel voor nieuwe leden verlagen door een heldere en uitnodigende presentatie.",
      idea: "Balans tussen actie en informatie. De website toont de dynamiek van de dojo terwijl alle praktische informatie over lestijden en locaties direct vindbaar is.",
      details: "Karateschool Cor Slok had een website nodig die zowel de jeugd als volwassenen aanspreekt. We hebben een community-gevoel gecreëerd door het inzetten van sprekende beelden van eigen leden. \n\nHet inschrijfproces is nu volledig digitaal."
    }
  },
  {
    slug: "kyodai-originals",
    stadLink: { tekst: "uit Enkhuizen", naar: "/website-laten-maken-enkhuizen" },
    title: "Kyodai Originals",
    category: "Galerie voor Japanse Zwaarden & Antiek",
    filterCategory: "websites",
    description: "Een digitale galerie voor museumwaardige Japanse zwaarden en wapenrustingen, gebouwd rondom authenticiteit, vertrouwen en verhalen over herkomst.",
    tags: ["E-commerce", "Galerie", "Authenticatie", "Luxe Branding"],
    image: kyodaioriginalsImg,
    imageSet: kyodaioriginalsImgSet,
    url: "https://www.kyodaioriginals.nl",
    kernfeiten: {
      branche: { label: "Galerie voor Japanse zwaarden" },
      plaats: { label: "Enkhuizen (showroom in Amsterdam)", naar: "/website-laten-maken-enkhuizen" },
      diensten: [{ label: "Webshop", naar: "/diensten/webshops" }, "Webdesign", "Blog"],
    },
    alts: {
      hero: "Homepage van Kyodai Originals op een monitor in een donkere galerie, met de kop 'Fine Japanese Swords & Samurai Art' boven een katana",
      telefoon: "Mobiele website van Kyodai Originals op een iPhone in de hand, met de kop 'Fine Japanese Swords & Samurai Art'",
    },
    detail: {
      year: "2023",
      goal: "Kyodai Originals uit Enkhuizen, de galerie van eigenaar Cor Slok, verhandelt museumwaardige katana's, wakizashi's, tanto's en andere authentieke Japanse zwaarden en wapenrustingen, met stukken tot boven de 48.000 euro. Het hoofddoel van de website is het overbrengen van vertrouwen bij een kritisch publiek van verzamelaars: elk stuk moet overtuigend gepresenteerd worden inclusief de onafhankelijke NBTHK-certificering en levenslange authenticiteitsgarantie die Kyodai biedt. Daarnaast moest de site ruimte bieden voor de verhalen achter de stukken, zodat bezoekers niet alleen een object kopen, maar ook de geschiedenis en het vakmanschap erachter leren kennen.",
      idea: "Het digitale concept is opgezet als een 'gallery-style' showroom in plaats van een traditionele webshop: rustige witruimte, grootformaat productfotografie en subtiele Japanse typografische accenten die de herkomst van de stukken onderstrepen. Elk zwaard wordt behandeld als een op zichzelf staand kunstwerk, met heldere informatie over smid, periode en certificering. Een apart 'Geschiedenis & Tradities' blog voegt diepgang toe voor de meer onderzoekende verzamelaar, terwijl de nadruk op persoonlijk contact (telefoon en WhatsApp) en een besloten showroom in Amsterdam de kleinschalige, vertrouwde aanpak van Cor Slok weerspiegelt.",
      details: "Voor Kyodai Originals hebben we een online galerie gebouwd die recht doet aan de twee decennia ervaring van eigenaar Cor Slok in het selecteren van authentieke Japanse zwaarden en wapenrustingen, rechtstreeks ingekocht via Japanse veilingen, handelaren en privécollecties.\n\nOmdat de doelgroep bestaat uit serieuze verzamelaars en investeerders die aanzienlijke bedragen investeren, stond het opbouwen van vertrouwen centraal in het ontwerp. De NBTHK-, NBSK- en NTHK-certificeringen en de levenslange authenticiteitsgarantie zijn prominent verwerkt in zowel de productpagina's als de 'Why Kyodai' sectie, samen met de museale verpakking, volledige verzekering en wereldwijde verzending die bij elke aankoop horen.\n\nHet resultaat is een website die evenveel weg heeft van een digitale galerie als van een webshop: een plek waar liefhebbers rustig door het actuele aanbod kunnen bladeren, zich kunnen verdiepen in de geschiedenis van individuele stukken, en via een persoonlijke lijn contact kunnen opnemen voor een bezichtiging of aankoop op basis van vertrouwen in plaats van een anoniem afrekenproces."
    }
  },
  {
    slug: "mhb-techniek",
    title: "MHB Techniek",
    category: "Technische Diensten",
    filterCategory: "websites",
    description: "Smart home technologie oplossingen met service boeking en consultatie features.",
    tags: ["Web Development", "Technologie", "Dienstverlening"],
    image: mhbtechniekImg,
    imageSet: mhbtechniekImgSet,
    url: "https://mhbtechniek.nl",
    kernfeiten: {
      branche: { label: "Installatietechniek en smart home", naar: "/website-laten-maken-elektricien" },
      plaats: { label: "Hoogezand", naar: "/website-laten-maken-groningen" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Offerte- en adviesaanvraag"],
    },
    alts: {
      hero: "Homepage van MHB Techniek op een laptop in een technische ruimte, met de kop 'Slimme techniek voor een duurzamer thuis' en een offerteformulier",
      telefoon: "Mobiele website van MHB Techniek op een iPhone in de hand in een technische ruimte, met de kop 'Slimme techniek voor een duurzamer thuis'",
    },
    detail: {
      year: "2024",
      goal: "Complexe technische oplossingen eenvoudig en begeerlijk maken voor de consument door een focus op voordelen en automatisering.",
      idea: "Een 'tech-forward' design dat aansluit bij de diensten die MHB Techniek levert. Veel interactieve elementen die de werking van hun smart-home oplossingen uitleggen.",
      details: "MHB Techniek zocht een partner die hun innovatieve karakter kon vertalen naar het web. We hebben een platform gebouwd dat fungeert als kenniscentrum en verkoopkanaal in één. \n\nBezoekers kunnen via de site een service boeken of een adviesgesprek aanvragen."
    }
  },
  {
    slug: "feitsma-dakwerken",
    title: "Feitsma Dakwerken",
    category: "Dakdekkersdiensten",
    filterCategory: "websites",
    description: "Website voor dakdekkersbedrijf Feitsma Dakwerken, met Google-reviews en een aparte pagina om een lekkage te melden.",
    tags: ["Web Design", "Bouw", "Dienstverlening"],
    image: feitsmadakwerkenImg,
    imageSet: feitsmadakwerkenImgSet,
    url: "https://feitsmadakwerken.nl",
    kernfeiten: {
      branche: { label: "Dakdekkersbedrijf", naar: "/website-laten-maken-bouwbedrijf" },
      plaats: { label: "Enkhuizen", naar: "/website-laten-maken-enkhuizen" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Lokale SEO"],
    },
    alts: {
      hero: "Homepage van Feitsma Dakwerken op een laptop in een bedrijfsbus, met de kop 'Kwaliteit op hoogte' en knoppen voor een gratis dakinspectie en een lekkagemelding",
      telefoon: "Mobiele website van Feitsma Dakwerken op een iPhone in de hand boven een pannendak, met de kop 'Kwaliteit op hoogte'",
    },
    metaBeschrijving: "Website voor dakdekkersbedrijf Feitsma Dakwerken uit Enkhuizen, met Google-reviews op de homepage en een aparte pagina om een lekkage te melden.",
    detail: {
      year: "2024",
      goal: "Het vertrouwen van de klant winnen in een concurrerende markt door vakmanschap en transparantie centraal te stellen.",
      idea: "Een eerlijke, robuuste presentatie met de Google-reviews van klanten in beeld.",
      details: "Voor Feitsma Dakwerken uit Enkhuizen stond lokale vindbaarheid op één. De website is technisch ingericht op de zoekopdrachten in hun werkgebied. \n\nDe Google-reviews staan op de homepage, en via een aparte pagina meldt een bezoeker direct een lekkage."
    }
  },
  {
    slug: "green-profit",
    title: "Green Profit",
    category: "Duurzame Oplossingen",
    filterCategory: "websites",
    description: "Duurzaam bouwen en energie oplossingen platform met uitgebreid dienstenaanbod.",
    tags: ["Web Design", "Duurzaamheid", "Diensten"],
    image: greenProfitImg,
    imageSet: greenProfitImgSet,
    url: "https://green-profit.nl",
    kernfeiten: {
      branche: { label: "Duurzame energie", naar: "/website-laten-maken-bouwbedrijf" },
      plaats: { label: "Groningen", naar: "/website-laten-maken-groningen" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Kennisbank"],
    },
    alts: {
      hero: "Homepage van Green Profit op een monitor met uitzicht op zonnepanelen, met de kop 'Wij helpen u met duurzame oplossingen'",
      telefoon: "Mobiele website van Green Profit op een iPhone in de hand boven een dak met zonnepanelen, met de kop 'Wij helpen u met duurzame oplossingen'",
    },
    detail: {
      year: "2023",
      goal: "Complexe duurzaamheidsvraagstukken begrijpelijk maken en mensen motiveren om te investeren in een groene toekomst.",
      idea: "Een verfrissend, 'groen' design dat positiviteit uitstraalt. Door gebruik te maken van iconen en heldere menu-structuren worden bezoekers snel naar de juiste informatie geleid.",
      details: "Green Profit is een bedrijf met een missie. Dat moest de website ademen. We hebben een platform gecreëerd dat zowel informeert als inspireert. \n\nIn de website is een kennisbank over duurzaam bouwen opgenomen."
    }
  },
  {
    slug: "rrs-royal",
    title: "RRS Royal",
    category: "Bouwpartner",
    filterCategory: "websites",
    description: "Complete bouwpartnership website met projectmanagement features.",
    tags: ["Web Design", "Bouw", "Zakelijk"],
    image: rrsroyalImg,
    imageSet: rrsroyalImgSet,
    url: "https://rrsroyal.nl",
    kernfeiten: {
      branche: { label: "Bouwbedrijf", naar: "/website-laten-maken-bouwbedrijf" },
      plaats: { label: "Purmerend", naar: "/website-laten-maken-purmerend" },
      diensten: ["Webdesign", "Website-ontwikkeling", "Afgeschermd partnergedeelte"],
    },
    review: {
      naam: "Roy Bakx",
      tekst: "Justin is een topper altijd snel en behulpzaam!",
    },
    alts: {
      hero: "Homepage van RRS Royal op een MacBook Pro in een badkamer, met de kop 'Uw complete bouwpartner' en twee mannen in RRS-kleding",
      telefoon: "Mobiele website van RRS Royal op een iPhone in de hand, met de kop 'Uw complete bouwpartner'",
    },
    detail: {
      year: "2024",
      goal: "Een complex bouwproces overzichtelijk en transparant presenteren naar opdrachtgevers en partners.",
      idea: "Strak, krachtig en no-nonsense. Precies zoals de werkwijze van RRS Royal. De navigatie is gericht op snelle toegang tot deelprojecten en contactpersonen.",
      details: "RRS Royal werkt aan grote projecten. De website moest op datzelfde niveau communiceren. We hebben een platform gebouwd dat de omvang van hun werkzaamheden eer aandoet. \n\nDaarnaast heeft de website een afgeschermd gedeelte voor partners."
    }
  }
];
