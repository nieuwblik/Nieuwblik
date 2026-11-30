import type { BlogCategory } from "@/data/blogCategories";
import blogIcon0 from "@/assets/blog/pictogram-bedrijfsprofiel.webp";
import blogIcon1 from "@/assets/blog/pictogram-ai-vindbaarheid.webp";
import blogIcon2 from "@/assets/blog/pictogram-toegankelijkheid.webp";
import blogIcon3 from "@/assets/blog/pictogram-motorsport.webp";
import blogIcon4 from "@/assets/blog/pictogram-voetbal.webp";
import blogIcon5 from "@/assets/blog/pictogram-betalingen.webp";
import blogIcon6 from "@/assets/blog/pictogram-website-case.webp";
import blogIcon7 from "@/assets/blog/pictogram-merkverhaal.webp";
import blogIcon10 from "@/assets/blog/pictogram-cloud-editor.webp";
import blogIcon11 from "@/assets/blog/pictogram-code-cursor.webp";
import blogIcon12 from "@/assets/blog/pictogram-database.webp";
import blogIcon13 from "@/assets/blog/pictogram-ai-assistent.webp";
import madjoeSponsorsImg from "@/assets/blog/nieuwblik-sponsor-madjoe.webp";
import nieuwblikBenotedPhone from "@/assets/blog/nieuwblik-x-benoted-phone.webp";
import nieuwblikBenotedMacbook from "@/assets/blog/nieuwblik-x-benoted-macbook.webp";
import kevinMosBikeFront from "@/assets/blog/kevin-mos-nieuwblik-bike-front.webp";
import kevinMosBikeRear from "@/assets/blog/kevin-mos-nieuwblik-bike-rear.webp";
import kevinMosPortrait from "@/assets/blog/kevin-mos-nieuwblik-portrait.webp";
import kevinMosCornering from "@/assets/blog/kevin-mos-cornering.webp";
import kevinMosRainRace from "@/assets/blog/kevin-mos-rain-race.webp";
import kevinMosTeamNelon from "@/assets/blog/kevin-mos-team-nelon-racing.webp";
import websiteKostenImg from "@/assets/blog/website-kosten.webp";
import websiteChecklistImg from "@/assets/blog/website-checklist.webp";
import websiteDoorlooptijdImg from "@/assets/blog/website-doorlooptijd.webp";
import websiteVernieuwenImg from "@/assets/blog/website-vernieuwen.webp";
import wordpressSnelheidImg from "@/assets/blog/wordpress-snelheid.webp";
import websiteZzpImg from "@/assets/blog/website-zzp.webp";
import zelfBouwenImg from "@/assets/blog/pictogram-zelf.webp";
import conversieImg from "@/assets/blog/pictogram-conversie.webp";
import onderhoudImg from "@/assets/blog/pictogram-onderhoud.webp";
import mailImg from "@/assets/blog/pictogram-mail.webp";
import geenPhpImg from "@/assets/blog/pictogram-geen-php.webp";
export interface BlogPost {
  slug: string;
  category: BlogCategory;
  title: {
    nl: string;
    en: string;
  };
  excerpt: {
    nl: string;
    en: string;
  };
  content: {
    nl: string;
    en: string;
  };
  date: string;
  readingTime: number;
  image?: string;
  /** Beschrijving van de omslagfoto. Zonder deze valt de alt terug op de titel. */
  imageAlt?: string;
  /** Afmetingen van de omslagfoto: reserveert de ruimte (geen verspringing) en vult og:image. */
  imageWidth?: number;
  imageHeight?: number;
  seoTitle?: string;
  seoKeywords?: string;
}

export const blogPosts: BlogPost[] = [
  {
    slug: "websites-zonder-php-en-plugins",
    category: "Techniek en AI",
    image: geenPhpImg,
    imageAlt: "Pictogram van losse, gebarsten puzzelstukjes met een pijl naar een browservenster met een groen schild",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Websites zonder PHP en plugins: wat het PHP-lek ons leerde",
    seoKeywords: "php lek, php kwetsbaarheid 2026, php2shell, wordpress hack, wordpress plugins onveilig, wp rocket lek, website onderhoud, veilige website, website zonder plugins, Nieuwblik",
    title: {
      nl: "Waarom wij websites bouwen zonder PHP en plugins",
      en: "Why we build websites without PHP and plugins"
    },
    excerpt: {
      nl: "Op 21 oktober gingen zelfs Tweakers, de Tweede Kamer en het NCSC uit voorzorg offline. Door een lek in PHP, de techniek onder zo'n 70 procent van alle websites. Waarom wij daar voornamelijk niet op bouwen.",
      en: "Why we mostly build websites without PHP and plugins."
    },
    date: "2026-11-30",
    readingTime: 6,
    content: {
      nl: `Dinsdagavond 20 oktober lekten de details uit van twee ernstige kwetsbaarheden in PHP. Niet nadat er een oplossing was, maar ervoor. De volgende ochtend zag Cloudflare de eerste aanvallen. En nog voordat er een update beschikbaar was, haalden Tweakers, de Tweede Kamer, Security.NL en zelfs het Nationaal Cyber Security Centrum hun eigen website uit voorzorg offline.

Als de organisatie die Nederland adviseert over digitale veiligheid zijn eigen site uitzet, weet je dat het menens is.

Voor de meeste ondernemers ging dat nieuws ongemerkt voorbij. Toch draaide hun website er waarschijnlijk ook op.

## Wat er precies gebeurde

PHP is de programmeertaal waarop het grootste deel van het web draait. Volgens W3Techs gebruikt ongeveer 70 procent van alle websites PHP, waaronder alles wat op WordPress, Joomla of Drupal is gebouwd.

De twee lekken, inmiddels bekend als PHP2Shell, kregen beide een ernstscore van 9,2 op 10. Een aanvaller kon er zonder in te loggen code mee uitvoeren op de server. Via een van de lekken kon bovendien geheugen van de server uitlekken, met daarin mogelijk wachtwoorden, sessies en API-sleutels.

Het venijnige zat in de reikwijdte. Elke PHP-versie sinds 5.4 bleek kwetsbaar, en dat is een versie uit 2012. Op 21 oktober bracht PHP updates uit voor de nieuwste versies. Wie nog op PHP 8.1 of ouder draaide, kreeg geen officiële update en was afhankelijk van zijn hostingpartij. Volgens Cisco was ongeveer de helft van alle PHP-servers op internet te oud voor de officiële oplossing.

Achteraf bleek grootschalig misbruik lastiger dan gevreesd: een aanval vroeg kennis van de specifieke server. Maar dat wist op 21 oktober nog niemand. En dat is precies het punt.

## Het lek is niet het probleem. De afhankelijkheid wel.

Lekken komen voor, in elke techniek. Het verschil zit in de vraag: wie moet wat doen, en hoe snel?

Bij een klassieke PHP-website staat je site op een server waar PHP elke paginaweergave opnieuw uitvoert. Daarop draait WordPress. Daarop een thema. En daarop gemiddeld een stuk of twintig plugins, elk van een andere maker, elk met een eigen updateritme.

Elke laag is een deur. En elke deur moet iemand op slot houden.

Dat bleek een maand later opnieuw. Eind november werd een kritiek lek bekend in WP Rocket, een van de populairste plugins om WordPress sneller te maken. Een aanvaller kon er zonder in te loggen eigen PHP-code mee uitvoeren op de website. Ernstscore: 9,8 op 10. Juist de plugin die je installeert om je site te verbeteren, werd de ingang.

## Het onderhoud houdt nooit op

Wie een WordPress-site heeft, kent het lijstje:

- WordPress zelf bijwerken.
- Plugins bijwerken, en hopen dat ze elkaar niet in de weg zitten.
- Het thema bijwerken, en controleren of je aanpassingen er nog in zitten.
- De PHP-versie bij je hoster in de gaten houden.
- Een beveiligingsplugin draaien, die zelf ook weer bijgewerkt moet worden.

Sla je een update over, dan loop je risico. Voer je hem uit, dan loop je het risico dat er iets kapotgaat. Veel ondernemers kiezen daarom voor het eerste, en dat is precies waar aanvallers op rekenen.

Een website hoort voor jou te werken. Niet andersom.

## Hoe wij het anders doen

Wij bouwen websites voornamelijk zonder PHP en zonder stapel plugins. We gebruiken moderne webtechniek, en de site draait op het wereldwijde netwerk van Cloudflare in plaats van op een eigen server met PHP.

Wat dat in de praktijk betekent:

- **Geen PHP op de server.** Een lek als PHP2Shell raakt je site simpelweg niet, omdat er geen PHP draait.
- **Geen plugins van onbekende makers.** Wat je site nodig heeft, zit in de code zelf. Er is geen marktplaats waar een losse uitbreiding je hele site kan openzetten.
- **Geen inlogpagina voor aanvallers.** Er is geen wp-admin waar bots de hele dag wachtwoorden op uitproberen.
- **Updates door ons, niet door jou.** Onderdelen die de site gebruikt werken wij centraal bij, en we testen ze voordat ze live gaan. Jij hoeft nergens op te klikken.
- **Sneller als bonus.** Pagina's worden vanaf het dichtstbijzijnde datacenter geserveerd. Minder lagen betekent minder wachten.

Draait een website die wij bouwen toch op PHP, bijvoorbeeld omdat WordPress voor dat project de beste keuze is? Dan laten we je er niet mee alleen. We verzorgen het onderhoud regelmatig: WordPress, plugins en de PHP-versie houden wij bij, zodat jij daar niet wakker van hoeft te liggen.

Eerlijk is eerlijk: geen enkele website is onkwetsbaar, en ook moderne techniek krijgt soms een update. Maar het verschil is groot. Minder lagen betekent minder deuren, en de deuren die er zijn, houden wij voor je op slot.

## Heb je nu een WordPress-site?

Geen paniek. Er draaien miljoenen goede WordPress-sites. Maar loop deze punten wel na:

- **Vraag je hoster welke PHP-versie je gebruikt.** Na het lek van oktober zijn dat 8.2.35, 8.3.36, 8.4.27 of 8.5.12 en hoger. Draai je op 8.1 of ouder, vraag dan of de hoster zelf een beveiligingsupdate heeft geplaatst.
- **Werk WordPress en alle plugins bij.** Gebruik je WP Rocket, controleer dan dat je op versie 3.24.2 of nieuwer zit.
- **Verwijder plugins die je niet gebruikt.** Ook een uitgeschakelde plugin kan een risico zijn.
- **Zorg voor een recente back-up** die niet op dezelfde server staat.

Lukt dat niet, of wil je weten hoe jouw site ervoor staat? [Vraag een gratis website-analyse aan](/gratis-website-analyse). We kijken naar techniek, snelheid en veiligheid, en vertellen je eerlijk of een overstap zinvol is of dat je huidige site prima volstaat.

Lees ook: [waarom je WordPress website traag is](/blog/waarom-wordpress-website-traag-is) en [wat er na de oplevering gebeurt met onderhoud en hosting](/blog/website-onderhoud-hosting-na-oplevering).

## Bronnen

- [Sansec: PHP2Shell, tijdlijn en getroffen versies](https://sansec.io/research/php2shell)
- [Patchstack: Major security alert, PHP vulnerable to critical RCE](https://patchstack.com/articles/php-major-vulnerability-alert-10-2026/)
- [Cybersecurity Dive: Critical PHP vulnerabilities expose most websites](https://www.cybersecuritydive.com/news/php-website-vulnerabilities/833580/)
- [Patchstack: Critical WP Rocket RCE under active attack](https://patchstack.com/articles/critical-wp-rocket-rce-cve-2026-125812-under-active-attack/)`,
      en: "Why we mostly build websites without PHP and plugins."
    },
  },
  {
    slug: "zelf-website-bouwen-of-laten-maken",
    category: "Website laten maken",
    image: zelfBouwenImg,
    imageAlt: "Pictogram van een hand met moersleutel naast een website, kiezen tussen zelf bouwen en laten maken",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Zelf een website bouwen of laten maken?",
    seoKeywords: "zelf website bouwen, website laten maken, wix of webdesigner, wordpress zelf bouwen, website bouwer, Nieuwblik",
    title: {
      nl: "Zelf een website bouwen of laten maken? Een eerlijke afweging",
      en: "Build your own website or have it made?"
    },
    excerpt: {
      nl: "Wix, Squarespace en WordPress maken zelf bouwen makkelijk. Maar wanneer is het slim, en wanneer kost het je meer dan het oplevert?",
      en: "An honest comparison between building it yourself and hiring a web builder."
    },
    date: "2026-10-18",
    readingTime: 5,
    content: {
      nl: `Met een websitebouwer als Wix of Squarespace heb je in een weekend iets online. Dat klinkt aantrekkelijk. Waarom zou je dan nog iemand inhuren?

Het eerlijke antwoord: soms hoeft dat ook niet. In dit artikel lees je wanneer zelf bouwen prima werkt, en wanneer het je klanten kost.

## Wanneer zelf bouwen prima is

- **Je begint net** en wilt eerst testen of er vraag is naar je product.
- **Je budget is nul** en een simpele visitekaartje-site is genoeg.
- **Het is een hobby** of een tijdelijk project.
- **Je vindt het leuk** om er zelf uren in te steken.

In die gevallen is een websitebouwer een prima startpunt. Niets mis mee.

## De verborgen kosten van zelf bouwen

**Tijd.** Een fatsoenlijke site bouwen kost al snel 30 tot 60 uur. Reken uit wat die uren je waard zijn als ondernemer.

**Abonnementen.** Websitebouwers rekenen maandelijks. Met een eigen domein, geen advertenties en een webshop-functie loopt dat over een paar jaar flink op.

**Vindbaarheid.** Een template ziet er netjes uit, maar is zelden goed ingericht voor Google. Denk aan snelheid, koppen, beschrijvingen en lokale zoektermen.

**Uitstraling.** Duizenden ondernemers gebruiken hetzelfde template. Bezoekers zien het verschil vaak niet bewust, maar voelen het wel.

## Wanneer laten maken zich terugverdient

- **Je website moet klanten opleveren**, niet alleen bestaan.
- **Je wilt gevonden worden** op zoektermen in je regio.
- **Je hebt geen tijd** om je te verdiepen in techniek en ontwerp.
- **Je merk moet opvallen** tussen concurrenten.

Eén extra opdracht per maand betaalt een professionele website vaak binnen een paar maanden terug.

## Wat kost laten maken?

Bij Nieuwblik werken we met vaste prijzen. Een complete website start vanaf **€990**, zonder uurtje-factuurtje en zonder verrassingen achteraf. Bekijk [onze pakketten](/prijzen) of lees [wat een website kost in 2026](/blog/wat-kost-een-website-laten-maken-prijzen-2026).

## Onze tip

Begin gerust zelf als je wilt testen. Merk je dat de site geen aanvragen oplevert of dat je er te veel tijd in steekt? Dan is het moment om over te stappen.

Twijfel je? [Laat je huidige website gratis analyseren](/gratis-website-analyse), dan vertellen we eerlijk wat we zouden doen.`,
      en: `An honest comparison between building it yourself and hiring a web builder.`
    }
  },
  {
    slug: "website-levert-geen-aanvragen-op",
    category: "Website laten maken",
    image: conversieImg,
    imageAlt: "Pictogram van een website met een leeg postvak, een website zonder aanvragen",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Website levert geen aanvragen op? 5 fouten",
    seoKeywords: "website levert niets op, geen aanvragen via website, conversie website verbeteren, meer klanten via website, Nieuwblik",
    title: {
      nl: "Waarom levert je website geen aanvragen op? 5 veelgemaakte fouten",
      en: "Why your website doesn't generate leads"
    },
    excerpt: {
      nl: "Bezoekers genoeg, maar de telefoon blijft stil? Dit zijn de vijf fouten die we het vaakst zien, en hoe je ze oplost.",
      en: "Five common conversion mistakes and how to fix them."
    },
    date: "2026-09-15",
    readingTime: 5,
    content: {
      nl: `Je hebt een website. Er komen bezoekers. Maar aanvragen? Die blijven uit.

Dat ligt zelden aan je dienst. Meestal zit het in een paar kleine dingen die bezoekers net laten afhaken. Dit zijn de vijf fouten die we het vaakst tegenkomen.

## 1. Bezoekers snappen niet direct wat je doet

Je hebt ongeveer vijf seconden. Staat er bovenaan een vage zin als "Welkom op onze website"? Dan ben je ze al kwijt.

**Oplossing:** zeg in één zin wat je doet, voor wie en waar. Bijvoorbeeld: "Elektricien in Hoorn, binnen 24 uur bij je."

## 2. Geen duidelijke volgende stap

Veel sites laten bezoekers zelf zoeken naar een telefoonnummer of formulier. Dat doen ze niet.

**Oplossing:** zet op elke pagina één opvallende knop. Bellen, WhatsApp of een offerte aanvragen. Kies er één als hoofdactie.

## 3. Geen prijsindicatie

Mensen willen weten of je binnen hun budget valt. Zien ze geen enkel bedrag, dan gaan ze naar een concurrent die dat wel laat zien.

**Oplossing:** geef een vanaf-prijs of een paar voorbeeldbedragen. Je hoeft niet alles vast te leggen.

## 4. Geen bewijs dat je goed bent

Een bezoeker kent je niet. Waarom zou hij je vertrouwen?

**Oplossing:** laat reviews, foto's van echt werk en bekende klanten zien. Vooral bovenaan de pagina, niet alleen onderin.

## 5. De site werkt slecht op mobiel

De meeste bezoekers komen via hun telefoon. Kleine knoppen, trage foto's of een formulier dat niet goed werkt kosten je direct aanvragen.

**Oplossing:** test je site zelf op je telefoon. Laad hij binnen twee seconden? Kun je met je duim makkelijk op de knoppen tikken?

## Snel checken waar het bij jou misgaat

Vaak zijn het kleine aanpassingen met veel effect. Benieuwd waar jouw site aanvragen laat liggen? [Vraag een gratis website-analyse aan](/gratis-website-analyse). We kijken mee en sturen je concrete verbeterpunten.

Liever meteen een nieuwe site die wel aanvragen oplevert? Bekijk [onze vaste prijzen](/prijzen), vanaf **€990**.`,
      en: `Five common conversion mistakes and how to fix them.`
    }
  },
  {
    slug: "website-onderhoud-hosting-na-oplevering",
    category: "Website laten maken",
    image: onderhoudImg,
    imageAlt: "Pictogram van een server met schild en vernieuwingsteken voor hosting en onderhoud",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Website onderhoud en hosting na oplevering",
    seoKeywords: "website onderhoud, hosting website, website updates, wat na oplevering website, website beheer, Nieuwblik",
    title: {
      nl: "Wat gebeurt er na de oplevering? Hosting, onderhoud en updates uitgelegd",
      en: "What happens after your website goes live?"
    },
    excerpt: {
      nl: "Je website staat online. En nu? Wat hosting en onderhoud inhouden, wat het kost en waar je op moet letten.",
      en: "Hosting, maintenance and updates explained."
    },
    date: "2026-09-01",
    readingTime: 4,
    content: {
      nl: `De website is klaar en staat online. Een mooi moment. Maar daarna begint het echte werk: zorgen dat hij snel, veilig en up-to-date blijft.

Veel ondernemers weten niet goed wat er na de oplevering gebeurt. Dat lossen we hier op.

## Wat is hosting?

Hosting is de plek waar je website op internet staat. Zonder hosting is je site niet bereikbaar.

**Goede hosting zorgt voor:**

- **Snelheid:** je pagina's laden vlot, ook bij veel bezoekers.
- **Veiligheid:** een beveiligde verbinding (het slotje in de browser).
- **Betrouwbaarheid:** je site is vrijwel altijd online.

## Wat houdt onderhoud in?

**Updates.** Software verandert steeds. Zonder updates ontstaan beveiligingslekken.

**Back-ups.** Gaat er iets mis, dan zet je een eerdere versie terug.

**Controle.** Werken het contactformulier en de links nog? Is de site nog snel?

**Kleine aanpassingen.** Een nieuwe foto, een openingstijd of een extra dienst.

## Waar moet je op letten?

- **Wie is eigenaar** van de website en de domeinnaam? Dat moet jij zijn.
- **Wat kost een wijziging** als je die later wilt laten doen?
- **Zit je vast aan een contract** of kun je maandelijks opzeggen?
- **Hoe snel krijg je hulp** als er iets misgaat?

Vraag dit altijd vooraf. Dan kom je later niet voor verrassingen te staan.

## Hoe wij het regelen

Bij Nieuwblik regelen we hosting, beveiliging en updates voor je. Je hoeft zelf niets met de techniek te doen. Hosting met onderhoud start vanaf **€30 per maand** (excl. btw).

Wil je weten wat dat voor jouw site betekent? Bekijk [onze prijzen](/prijzen) of [neem contact op](/contact).`,
      en: `Hosting, maintenance and updates explained.`
    }
  },
  {
    slug: "zakelijk-emailadres-aanmaken-eigen-domein",
    category: "Techniek en AI",
    image: mailImg,
    imageAlt: "Pictogram van een envelop met apenstaartje en wereldbol voor een zakelijk e-mailadres",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Zakelijk e-mailadres aanmaken met eigen domein",
    seoKeywords: "zakelijk mailadres aanmaken, zakelijk e-mailadres, e-mail eigen domein, google workspace, microsoft 365, Nieuwblik",
    title: {
      nl: "Zakelijk e-mailadres aanmaken met je eigen domeinnaam: stap voor stap",
      en: "Create a business email address with your own domain"
    },
    excerpt: {
      nl: "Nog steeds mailen vanaf een Gmail- of Hotmail-adres? Zo maak je in een paar stappen een professioneel e-mailadres met je eigen domein.",
      en: "Step by step guide to a professional email address."
    },
    date: "2026-08-25",
    readingTime: 4,
    content: {
      nl: `Een offerte van "klusbedrijf123@hotmail.com" voelt anders dan een van "info@jouwbedrijf.nl". Een zakelijk e-mailadres wekt direct meer vertrouwen.

Het goede nieuws: het is makkelijker dan je denkt. Zo pak je het aan.

## Stap 1: regel een domeinnaam

Je hebt een eigen domeinnaam nodig, zoals jouwbedrijf.nl. Een .nl-domein kost meestal rond de 10 euro per jaar.

**Tip:** kies een korte naam die makkelijk te spellen is.

## Stap 2: kies een e-mailpakket

De bekendste opties:

- **Google Workspace:** werkt met Gmail, agenda en Drive. Betaling per gebruiker per maand.
- **Microsoft 365:** werkt met Outlook, Word en Excel. Ook per gebruiker per maand.
- **E-mail via je hoster:** vaak goedkoper, maar met minder extra functies.

Gebruik je al Gmail of Outlook? Kies dan het pakket dat daarbij past. Dan hoef je weinig te wennen.

## Stap 3: koppel je domein

Je e-mailpakket geeft een paar instellingen (zogenaamde DNS-records) die je bij je domeinnaam invult. Daarmee weet het internet waar je mail naartoe moet.

Dit klinkt technisch, maar het zijn vaak een paar regels kopiëren en plakken.

## Stap 4: zorg dat je mail niet in de spam belandt

Stel ook de beveiligingsinstellingen in die je e-mailpakket aangeeft. Zo weten andere mailservers dat jouw mail echt van jou komt.

**Zonder deze instellingen** belanden je offertes sneller in de spammap van je klant.

## Stap 5: kies slimme adressen

- **info@** voor algemene vragen.
- **voornaam@** voor persoonlijk contact.
- **offerte@** of **factuur@** als je het overzichtelijk wilt houden.

## Hulp nodig?

Laat je een website bij ons maken? Dan helpen we je ook met je domeinnaam en het koppelen van je zakelijke mail. [Neem contact op](/contact) of bekijk [onze pakketten](/prijzen), vanaf **€990**.`,
      en: `Step by step guide to a professional email address.`
    }
  },
  {
    slug: "wat-kost-een-website-laten-maken-prijzen-2026",
    category: "Website laten maken",
    image: websiteKostenImg,
    imageAlt: "Pictogram van een website met een euromunt voor websitekosten",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Wat kost een website laten maken in 2026?",
    seoKeywords: "wat kost een website, website laten maken kosten, prijs website, website prijzen 2026, vaste prijs website, uurtarief webdesigner, Nieuwblik",
    title: {
      nl: "Wat kost een website laten maken in 2026? Eerlijke prijzen en verborgen kosten",
      en: "What does a website cost in 2026?"
    },
    excerpt: {
      nl: "Van 500 euro tot 15.000 euro: de prijzen lopen ver uiteen. Wat bepaalt de prijs, waar zitten de verborgen kosten en wat is een eerlijk bedrag?",
      en: "What determines the price of a website in 2026."
    },
    date: "2026-10-15",
    readingTime: 6,
    content: {
      nl: `Vraag drie webbouwers om een offerte en je krijgt drie totaal verschillende bedragen. De een zegt 600 euro, de ander 4.500 euro. Hoe kan dat?

Het antwoord zit meestal niet in de website zelf, maar in wat er wel en niet is inbegrepen. In dit artikel leggen we uit waar je op moet letten.

## Wat bepaalt de prijs?

**Omvang.** Een site met vijf pagina's is sneller klaar dan een site met dertig pagina's en een blog.

**Content.** Lever je zelf teksten en foto's aan, of moet alles nog geschreven en gefotografeerd worden?

**Techniek.** Een contactformulier is simpel. Een boekingssysteem, klantportaal of webshop vraagt meer werk.

**Ontwerp.** Een kant-en-klaar thema is goedkoop, een eigen ontwerp dat bij je merk past kost meer tijd.

## Vaste prijs of uurtarief?

Veel bureaus rekenen per uur, vaak tussen de 75 en 125 euro. Dat klinkt overzichtelijk, maar elke extra feedbackronde tikt door. Aan het begin weet je daardoor niet wat je uiteindelijk betaalt.

Bij een vaste prijs weet je vooraf waar je aan toe bent. Dat is waarom wij met vaste pakketten werken:

- **Starter, €990:** een complete, snelle website voor zzp'ers en kleine ondernemers.
- **Professional, €1.990:** meer pagina's, uitgebreidere vindbaarheid en extra functies.
- **Op maat, vanaf €2.990:** voor webshops, portalen en speciale wensen.

## Kosten waar je op moet letten

- **Domeinnaam:** rond de 10 euro per jaar.
- **Hosting:** vanaf 30 euro per maand (excl. btw) voor snelle, veilige hosting met onderhoud.
- **Plugins en licenties:** bij WordPress betaal je vaak los voor premium plugins.
- **Aanpassingen achteraf:** vraag vooraf wat een kleine wijziging kost.

## Waar goedkoop duur wordt

Een website van een paar honderd euro is vaak een standaard thema met jouw logo erop. Hij laadt traag, scoort slecht in Google en levert weinig aanvragen op. Dan betaal je de prijs alsnog, alleen in gemiste klanten.

## Ons advies

Vraag bij elke offerte: wat zit erin, wat kost hosting, wie is eigenaar van de website en wat kost een aanpassing later?

Wil je alles op een rij? Lees onze uitgebreide pagina over [wat een website kost](/wat-kost-een-website) of [vraag direct een vrijblijvende offerte aan](/contact).`,
      en: "What determines the price of a website in 2026."
    },
  },
  {
    slug: "nieuwe-website-laten-maken-checklist-2026",
    category: "Website laten maken",
    image: websiteChecklistImg,
    imageAlt: "Pictogram van een checklist met vinkjes voor een nieuwe website",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Nieuwe website laten maken: checklist 2026",
    seoKeywords: "nieuwe website laten maken, website laten maken checklist, waar op letten website, webbouwer kiezen, website offerte, Nieuwblik",
    title: {
      nl: "Nieuwe website laten maken: waar moet je op letten in 2026?",
      en: "New website: what to look out for in 2026"
    },
    excerpt: {
      nl: "Een nieuwe website laten maken is een flinke stap. Met deze checklist voorkom je dure fouten en kies je de juiste partij.",
      en: "A checklist for getting a new website built."
    },
    date: "2026-10-08",
    readingTime: 5,
    content: {
      nl: `Je hebt besloten: er moet een nieuwe website komen. Maar hoe kies je een partij die je niet laat zitten? Deze checklist helpt je om offertes eerlijk te vergelijken.

## 1. Wie is eigenaar van de website?

Klinkt vanzelfsprekend, maar is het niet. Sommige partijen houden het domein of de code in eigen beheer. Wil je later overstappen, dan begin je opnieuw. Vraag altijd: staat het domein op mijn naam?

## 2. Hoe snel laadt de site op mobiel?

Het grootste deel van je bezoekers komt via de telefoon. Een site die langer dan drie seconden laadt, verliest bezoekers voordat ze iets gezien hebben. Vraag naar voorbeelden en test ze zelf.

## 3. Is de prijs vast of open?

Een uurtarief zonder maximum is een open eind. Kies liever een vaste prijs met een duidelijke omschrijving van wat erin zit. Bij ons begint dat bij [€990 voor een complete website](/prijzen).

## 4. Hoe lang duurt het traject?

Sommige bureaus doen er maanden over. Vraag naar een concrete planning. Wij leveren meestal binnen 10 tot 14 werkdagen op.

## 5. Wordt er aan vindbaarheid gedacht?

Een mooie website die niemand vindt, levert niets op. Let op nette paginatitels, snelle laadtijd, goede koppen en een Google Bedrijfsprofiel.

## 6. Zit je vast aan een abonnement?

Let op contracten van twee of drie jaar met hoge maandbedragen. Vraag wat er gebeurt als je wilt stoppen.

## 7. Kun je bestaand werk bekijken?

Kijk in het portfolio naar echte klanten, niet alleen naar ontwerpen. Bel eventueel een klant en vraag hoe de samenwerking was.

## Kort samengevat

Eigenaarschap, snelheid, vaste prijs, heldere planning, vindbaarheid, geen wurgcontract en echte cases. Scoort een partij op alle zeven punten goed, dan zit je meestal goed.

Benieuwd hoe wij dit aanpakken? Bekijk ons [portfolio](/portfolio) of [neem contact op](/contact) voor een vrijblijvend gesprek.`,
      en: "A checklist for getting a new website built."
    },
  },
  {
    slug: "hoe-lang-duurt-website-laten-maken",
    category: "Website laten maken",
    image: websiteDoorlooptijdImg,
    imageAlt: "Pictogram van een klok naast een website voor de doorlooptijd",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Hoe lang duurt een website laten maken?",
    seoKeywords: "hoe lang duurt website laten maken, doorlooptijd website, website snel live, planning website, webdesign traject, Nieuwblik",
    title: {
      nl: "Hoe lang duurt een website laten maken? Van idee tot livegang",
      en: "How long does it take to build a website?"
    },
    excerpt: {
      nl: "Bij veel bureaus duurt een website maanden. Waar zit die tijd in, en hoe kun je binnen twee weken live staan?",
      en: "From idea to launch."
    },
    date: "2026-10-01",
    readingTime: 5,
    content: {
      nl: `"Over drie maanden staat hij live." Dat horen veel ondernemers als ze een website laten maken. En vaak wordt het zelfs nog later. Waar gaat al die tijd naartoe?

## Waarom het vaak zo lang duurt

**Lange wachttijden.** Veel bureaus hebben een wachtlijst voordat ze überhaupt beginnen.

**Eindeloze rondes.** Ontwerp, feedback, nieuw ontwerp, weer feedback. Zonder duidelijke afspraken blijft dat doorgaan.

**Wachten op content.** Teksten en foto's die nog niet klaar zijn, zijn de grootste vertrager.

**Te veel schakels.** Een accountmanager, een ontwerper, een ontwikkelaar. Elke overdracht kost dagen.

## Hoe het sneller kan

Bij Nieuwblik werk je direct met de mensen die je website bouwen. Daardoor staan de meeste websites binnen 10 tot 14 werkdagen live. Zo ziet dat eruit:

**Dag 1 tot 2: kennismaking.** We bespreken je doelen, je klanten en wat de website moet opleveren.

**Dag 3 tot 7: ontwerp en bouw.** We maken de eerste versie die je direct online kunt bekijken.

**Dag 8 tot 11: feedback.** Je geeft je opmerkingen en wij passen ze snel aan.

**Dag 12 tot 14: livegang.** We zetten alles live, koppelen je domein en zorgen dat Google de site kan vinden.

## Wat jij kunt doen om sneller live te gaan

- Zet je teksten of in elk geval de belangrijkste punten alvast op papier.
- Verzamel goede foto's van je bedrijf, team of werk.
- Kies één persoon die de knopen doorhakt.
- Geef je feedback in één keer, niet verspreid over tien mailtjes.

## Haast?

Opent je zaak binnenkort of start het seizoen? Laat het ons weten. Bekijk [onze pakketten en levertijden](/prijzen) of [plan direct een gesprek](/contact).`,
      en: "From idea to launch."
    },
  },
  {
    slug: "website-vernieuwen-wanneer-tijd-voor-redesign",
    category: "Website laten maken",
    image: websiteVernieuwenImg,
    imageAlt: "Pictogram van een website met vernieuwingspijlen",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Website vernieuwen: 5 signalen voor een redesign",
    seoKeywords: "website vernieuwen, bestaande website vernieuwen, redesign website, website verouderd, nieuwe website, 301 redirect, Nieuwblik",
    title: {
      nl: "Bestaande website vernieuwen: wanneer is het tijd voor een redesign?",
      en: "When is it time to redesign your website?"
    },
    excerpt: {
      nl: "Je website doet het nog, maar levert hij ook nog iets op? Vijf signalen dat het tijd is om je website te vernieuwen.",
      en: "Five signs it is time for a redesign."
    },
    date: "2026-09-24",
    readingTime: 5,
    content: {
      nl: `Je website staat er al een paar jaar. Hij werkt, er staat je telefoonnummer op en af en toe komt er een mailtje binnen. Maar is dat genoeg?

Een verouderde website kost je vaak meer dan je denkt. Niet in geld op je rekening, maar in klanten die je nooit ziet.

## 5 signalen dat je website toe is aan vernieuwing

**1. Op mobiel is hij lastig te gebruiken.** Moet je inzoomen om te lezen, of zijn knoppen te klein? Dan haken bezoekers af.

**2. Hij laadt traag.** Elke seconde extra laadtijd kost bezoekers. Test je site gratis met Google PageSpeed Insights.

**3. Er komen nauwelijks aanvragen binnen.** Krijg je wel bezoekers maar geen contact, dan klopt de opbouw of de boodschap niet.

**4. De uitstraling past niet meer bij je bedrijf.** Je bent gegroeid, je tarieven zijn hoger, maar je website ziet eruit als vijf jaar geleden.

**5. Je durft hem niet zelf aan te passen.** Elke wijziging is gedoe, of je bent afhankelijk van iemand die nooit tijd heeft.

## Raak ik mijn plek in Google kwijt?

Dat is de grootste zorg bij vernieuwen, en terecht. Als het slordig gebeurt, verdwijnen pagina's uit Google. Daarom zetten wij oude adressen netjes door naar de nieuwe pagina's, met zogeheten 301-doorverwijzingen. Zo neemt je nieuwe site de opgebouwde waarde mee.

## Vernieuwen of opnieuw beginnen?

Vaak is opnieuw bouwen sneller en goedkoper dan een oude site oplappen. Zeker als die op een zwaar WordPress-thema draait. Je teksten en goede pagina's nemen we gewoon mee.

## Wat levert het op?

Een snellere site, een duidelijkere boodschap en meer aanvragen. Bij onze klanten zien we vaak dat dezelfde bezoekers ineens wel contact opnemen.

Twijfel je of jouw website toe is aan vernieuwing? [Vraag een gratis website-analyse aan](/gratis-website-analyse) of bekijk [onze vaste prijzen](/prijzen).`,
      en: "Five signs it is time for a redesign."
    },
  },
  {
    slug: "waarom-wordpress-website-traag-is",
    category: "Techniek en AI",
    image: wordpressSnelheidImg,
    imageAlt: "Pictogram van een snelheidsmeter naast een website",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Waarom is mijn WordPress website traag?",
    seoKeywords: "wordpress website traag, wordpress traag, wordpress plugins, elementor traag, wordpress onderhoud, snelle website, Nieuwblik",
    title: {
      nl: "Waarom je WordPress website traag is (en waarom ondernemers overstappen)",
      en: "Why your WordPress website is slow"
    },
    excerpt: {
      nl: "Plugins, zware thema's en eindeloze updates. Waarom zoveel WordPress-sites traag zijn en wat je eraan kunt doen.",
      en: "Why so many WordPress sites are slow."
    },
    date: "2026-09-17",
    readingTime: 5,
    content: {
      nl: `WordPress is het bekendste websitesysteem ter wereld. Toch horen we van veel ondernemers hetzelfde: "Mijn site is traag, en elke update maakt iets kapot."

Hoe komt dat, en wat kun je eraan doen?

## 1. Zware pagebuilders

Elementor, Divi en vergelijkbare bouwers zijn handig om zelf pagina's in elkaar te slepen. Maar ze laden ook heel veel code die je niet gebruikt. Het resultaat: een pagina die op mobiel seconden nodig heeft.

## 2. Te veel plugins

Een formulier, een slider, een cookiebanner, een SEO-plugin, een beveiligingsplugin. Elke plugin voegt code toe en vertraagt je site. En plugins van verschillende makers bijten elkaar regelmatig.

## 3. Goedkope hosting

Veel WordPress-sites draaien op hosting van een paar euro per maand, gedeeld met honderden andere sites. Als die het druk hebben, wordt jouw site trager.

## 4. Achterstallig onderhoud

WordPress en plugins moeten steeds bijgewerkt worden. Doe je dat niet, dan ontstaan beveiligingslekken. Doe je het wel, dan loop je het risico dat iets niet meer werkt.

## Wat kun je zelf doen?

- Verwijder plugins die je niet gebruikt.
- Comprimeer je afbeeldingen.
- Gebruik een cachingplugin.
- Kies betere hosting.

Dat helpt, maar lost het onderliggende probleem vaak niet op.

## Waarom ondernemers overstappen

Wij bouwen websites met moderne techniek, zonder pagebuilders en zonder stapel plugins. De site wordt vooraf klaargezet, waardoor hij direct laadt. Geen wekelijkse updates, geen plugin-conflicten en veel minder kwetsbaar voor hackers.

Wil je de afweging rustig lezen? Bekijk ons artikel over [WordPress of maatwerk](/blog). Of [laat je huidige website gratis analyseren](/gratis-website-analyse) en ontdek hoeveel sneller hij kan.`,
      en: "Why so many WordPress sites are slow."
    },
  },
  {
    slug: "website-laten-maken-zzp",
    category: "Website laten maken",
    image: websiteZzpImg,
    imageAlt: "Pictogram van een aktetas naast een website voor zzp'ers",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Website laten maken als zzp'er: wat heb je nodig?",
    seoKeywords: "website laten maken zzp, zzp website, website zzp'er, website zelfstandige, goedkope website zzp, Starter website, Nieuwblik",
    title: {
      nl: "Website laten maken als zzp'er: wat heb je echt nodig (en wat is zonde van je geld)?",
      en: "Website for freelancers: what you really need"
    },
    excerpt: {
      nl: "Als zzp'er wil je een website die klanten oplevert, zonder duizenden euro's uit te geven. Dit heb je echt nodig, en dit kun je overslaan.",
      en: "What a freelancer website really needs."
    },
    date: "2026-09-10",
    readingTime: 5,
    content: {
      nl: `Als zzp'er doe je alles zelf. Je werk, je administratie, je marketing. Een website staat al maanden op je lijstje, maar je weet niet goed waar je moet beginnen. Zelf bouwen kost avonden, en een bureau lijkt duur.

Goed nieuws: een zzp-website hoeft niet groot te zijn om klanten op te leveren.

## Wat je echt nodig hebt

**Een heldere boodschap.** Binnen vijf seconden moet een bezoeker snappen wat je doet en voor wie. "Fysiotherapeut voor sporters in Hoorn" werkt beter dan "Welkom op mijn website".

**Reviews en voorbeelden.** Mensen kopen van mensen die ze vertrouwen. Laat zien wat klanten over je zeggen en wat je gemaakt hebt.

**Een snelle mobiele site.** De meeste bezoekers komen via de telefoon. Is je site traag, dan zijn ze weg.

**Laagdrempelig contact.** Een duidelijke knop om te bellen, te appen of een formulier in te vullen. Hoe makkelijker, hoe meer aanvragen.

**Vindbaarheid in je regio.** Nette paginatitels en een Google Bedrijfsprofiel zorgen dat mensen in de buurt je vinden.

## Wat zonde van je geld is

- **Twintig pagina's.** Vijf goede pagina's zijn beter dan twintig halve.
- **Een webshop als je niets verkoopt online.**
- **Dure maandabonnementen** voor functies die je nooit gebruikt.
- **Maandenlang zelf prutsen** in een websitebouwer, terwijl je die tijd ook aan klanten kunt besteden.

## Wat kost het?

Ons Starter-pakket is gemaakt voor zzp'ers en kleine ondernemers: een complete, snelle website voor €990, meestal binnen 10 werkdagen live. Lees meer over [wat een website kost](/wat-kost-een-website).

## Klaar om te starten?

Bekijk [onze pakketten](/prijzen) of [stuur ons een bericht](/contact). Dan denken we vrijblijvend met je mee.`,
      en: "What a freelancer website really needs."
    },
  },
  {
    slug: "google-bedrijfsprofiel-instellingen-2026",
    category: "Vindbaarheid",
    image: blogIcon0,
    imageAlt: "Pictogram: een winkel met een locatiepin",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Google Bedrijfsprofiel 2026: 7 instellingen",
    seoKeywords: "Google Bedrijfsprofiel, Google Bedrijfsprofiel optimaliseren, Google Maps, lokale SEO, lokaal gevonden worden, openingstijden Google, Google reviews, servicegebied, bedrijfscategorie, West-Friesland, Nieuwblik",
    title: {
      nl: "Google Bedrijfsprofiel in 2026: de instellingen die lokaal het verschil maken",
      en: "Google Business Profile in 2026: the settings that make the difference locally"
    },
    excerpt: {
      nl: "Je Google Bedrijfsprofiel is vaak de eerste indruk, nog vóór je website. Zeven instellingen die lokaal het verschil maken, volgens Google zelf.",
      en: "Your Google Business Profile is often the first impression, even before your website. Seven settings that make the difference locally, based on what Google itself says."
    },
    date: "2026-09-29",
    readingTime: 6,
    content: {
      nl: `Iemand loopt door de Westerstraat, heeft zin in vers brood en typt "bakker" in zijn telefoon. Een paar tellen later stapt hij naar binnen. Niet per se bij de bakker met de mooiste website, maar bij de bakker die bovenaan stond, open was en in één tik de route gaf.

Dat blokje met kaart, sterren en openingstijden is je Google Bedrijfsprofiel. Voor veel lokale ondernemers is het de eerste indruk, nog vóór de website. En toch is het vaak in tien minuten ingevuld en daarna nooit meer aangeraakt.

Hieronder de instellingen die er in 2026 echt toe doen. We baseren ons zoveel mogelijk op wat Google zelf zegt, en we zeggen erbij wanneer iets uit onderzoek van anderen komt.

## Hoe Google kiest wie er bovenaan staat

Google is er [zelf vrij open over](https://support.google.com/business/answer/7091?hl=nl): lokale resultaten draaien om drie dingen.

**Relevantie.** Past jouw profiel bij wat iemand zoekt?

**Afstand.** Hoe ver zit je van degene die zoekt?

**Prominentie.** Hoe bekend is je bedrijf? Google kijkt daarvoor onder meer naar je reviews en naar hoeveel websites naar je linken.

Aan afstand kun je niks doen. Aan de andere twee wel. Kopen kan trouwens niet, dat schrijft Google er nadrukkelijk bij.

## 1. Je bedrijfsnaam: precies zoals op de gevel

De verleiding is groot. Zet "beste bakker Enkhuizen" achter je naam en je bent toch zeker beter vindbaar?

Het is vooral een risico. Volgens [Google's richtlijnen](https://support.google.com/business/answer/3038177?hl=nl) moet je naam overeenkomen met hoe je in het echt heet: op je gevel, op je website, op je facturen. Zoekwoorden, plaatsnamen of slogans in je naam kunnen leiden tot opschorting van je hele profiel.

Zie je een concurrent die het wel doet en ermee wegkomt? Dat kan een tijdje goed gaan. Tot het niet meer goed gaat.

## 2. Je hoofdcategorie: wat je bent, niet wat je hebt

De categorie vertelt Google wat voor bedrijf je bent, en daarmee bij welke zoekopdrachten je hoort. Google legt het zelf helder uit: kies wat je bedrijf ís, niet wat het heeft. Een motel met een zwembad is een motel, geen zwembad.

Kies de meest specifieke categorie die klopt, dus "Loodgieter" en niet "Aannemer". En houd het aantal extra categorieën klein. De algemenere categorieën voegt Google er achter de schermen zelf bij.

## 3. Openingstijden, ook als je dicht bent

Dit punt onderschatten de meeste ondernemers. In de [jaarlijkse enquête van Whitespark](https://whitespark.ca/blog/7-local-search-ranking-factors-that-may-challenge-your-current-thinking/) onder lokale SEO-specialisten staat "open op het moment dat iemand zoekt" op de vijfde plek van belangrijkste factoren voor de kaartresultaten. Ze zagen zelfs dat je positie in het laatste uur voor sluitingstijd al begint te zakken.

Dat is geen officiële uitspraak van Google. Maar het is wel logisch: Google stuurt mensen liever niet naar een dichte deur.

Wat je ermee doet:

- Controleer of je normale rooster nog klopt. Ook na de zomer, ook op koopavond.
- Zet **afwijkende openingstijden** voor de feestdagen er nu al in. Kerst en oud en nieuw komen eraan, en een profiel dat "open" zegt terwijl je dicht bent, levert je vroeg of laat een boze review op.
- Werk je alleen op afspraak? Dan raadt Google juist aan om géén openingstijden in te vullen.

## 4. Werk je bij de klant? Verberg dan je adres

Loodgieters, schilders, hoveniers, installateurs: jij gaat naar de klant, niet andersom. Voor Google ben je dan een bedrijf met een servicegebied, en dan hoort je adres verborgen te zijn. Zeker als je vanuit huis werkt. Google noemt zelf de loodgieter die zijn bedrijf vanaf zijn woonadres runt als voorbeeld.

Stel in plaats daarvan je servicegebied in: de plaatsen waar je echt komt. Google houdt als richtlijn aan dat dat gebied niet verder reikt dan zo'n twee uur rijden vanaf je bedrijf.

## 5. Reviews: vragen mag, belonen niet

Reviews tellen mee voor je prominentie. Het goede nieuws: je mag er gewoon om vragen. Google heeft er zelfs een [link en een QR-code](https://support.google.com/business/answer/3474122?hl=nl) voor, die je op je bon, je factuur of je toonbank kunt zetten.

Wat niet mag: iets terugdoen voor een review. Korting, een gratis kop koffie, een kans op een prijs. Google noemt dat valse betrokkenheid en is daar heel streng in.

En reageer op je reviews. Kort, vriendelijk, met je naam eronder. Ook op de negatieve: een rustig en eerlijk antwoord zegt de volgende lezer vaak meer dan de review zelf. Noem daarbij nooit persoonlijke gegevens van de reviewer.

## 6. Beschrijving en foto's: laat zien wie je bent

In de beschrijving vertel je wat je doet, voor wie, en wat je achtergrond is. Google verbiedt daar twee dingen die ondernemers vaak proberen: aanbiedingen en prijzen ("50% korting") en links. Een beschrijving vol acties kan gewoon worden afgewezen.

Bij foto's geldt: echt boven mooi. Je zaak, je team, je werk. Geen stockfoto's. Een klant wil zien waar hij naartoe gaat, en een foto van je ingang scheelt hem zoekwerk.

## 7. Het vragenblok is weg. Je website moet het antwoord geven

Tot eind 2025 had je profiel een onderdeel waar klanten vragen konden stellen en jij kon antwoorden. Google is daar [eind 2025 mee gestopt](https://developers.google.com/my-business/content/qanda/change-log).

Wat betekent dat voor jou? Dat de antwoorden op de vragen die klanten hebben ergens anders moeten staan: in je profiel zelf en op je website. Kun je er parkeren? Is er een drempel bij de ingang? Wat is de levertijd? Wat kost het ongeveer?

Hoe duidelijker dat op je site staat, hoe beter Google het kan oppikken. En niet alleen Google: ook ChatGPT en Gemini lezen je website, zoals we uitlegden in [onze blog over GEO](/blog/vindbaar-in-chatgpt-geo-west-friesland).

## Wat je profiel niet voor je doet

Een sterk profiel brengt mensen naar je deur of aan de telefoon. Maar zodra iemand twijfelt, klikt hij door naar je website. Staat daar een andere naam, een ander telefoonnummer, of kloppen de openingstijden niet? Dan haakt hij af. En Google ziet die tegenstrijdigheid ook.

Dus: dezelfde naam, hetzelfde adres en hetzelfde nummer op je profiel, je website, je KvK-inschrijving en je socials. Een saai klusje van een halfuur, met veel effect. Je profiel is één kant van [lokale vindbaarheid](/seo-enkhuizen), je website de andere.

## Eerlijk verhaal

Niemand buiten Google weet precies hoe de lokale ranking werkt, en Google houdt dat bewust zo. Wie je een gegarandeerde plek bovenaan de kaart belooft, verkoopt je iets.

Wat wel vaststaat: een compleet, eerlijk en bijgehouden profiel, gekoppeld aan een [snelle website](/diensten/website-op-maat) die hetzelfde verhaal vertelt. Daar begint het.

Wil je dat we even naar jouw profiel kijken? [Stuur ons een appje](https://wa.me/31646253607) met je bedrijfsnaam, dan sturen we je terug wat we zouden aanpassen.`,
      en: "Your Google Business Profile is often a local customer's first impression. Google ranks local results on relevance, distance and prominence. Seven settings that matter in 2026: an accurate business name, a specific primary category, correct and special opening hours, a hidden address for service-area businesses, reviews without incentives, an honest description with real photos, and answers on your own website now that the Q&A section is gone."
    }
  },
  {
    slug: "vindbaar-in-chatgpt-geo-west-friesland",
    category: "Vindbaarheid",
    image: blogIcon1,
    imageAlt: "Pictogram: een zoekende gesprekswolk voor vindbaarheid in ai",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Vindbaar worden in ChatGPT: GEO voor MKB'ers",
    seoKeywords: "vindbaar in ChatGPT, GEO, generative engine optimization, AEO, answer engine optimization, vindbaar in AI, AI zoekmachines, lokale SEO West-Friesland, gevonden worden in Gemini, Nieuwblik",
    title: {
      nl: "Je klant vraagt het niet meer aan Google. Die vraagt het aan ChatGPT.",
      en: "Your customer no longer asks Google. They ask ChatGPT."
    },
    excerpt: {
      nl: "Steeds meer ondernemers worden gevonden via ChatGPT en Gemini in plaats van Google. Wat GEO is, waarom het nu al telt en wat je er deze week aan kunt doen.",
      en: "More and more businesses are found through ChatGPT and Gemini instead of Google. What GEO is, why it matters now and what you can do about it this week."
    },
    date: "2026-09-08",
    readingTime: 7,
    content: {
      nl: `Even een testje. Open ChatGPT en typ: "Ik zoek een loodgieter in West-Friesland."

Kom jij eruit? Of je concurrent uit Hoorn die half zoveel klanten heeft maar wel een goed gestructureerde website?

Wij doen dit soort testjes vaker dan we willen toegeven. Het is een beetje verslavend. En het is ook meteen het hele punt van dit artikel: er is een nieuwe plek waar mensen naar bedrijven zoeken, en de meeste ondernemers hebben nog niet door dat ze daar niet bestaan.

## Wat er aan de hand is

Vroeger was de route simpel. Klant heeft een probleem, klant googelt, klant klikt op een van de tien blauwe linkjes, klant belt jou.

Die route bestaat nog steeds. Google gaat niet dood, wat sommige mensen ook roepen. Maar er is een tweede route bijgekomen, en die groeit hard. Iemand opent ChatGPT, Perplexity of Gemini, stelt een vraag in gewone mensentaal, en krijgt één antwoord terug. Geen lijstje. Eén antwoord, met twee of drie bedrijven erin genoemd.

Zit je er niet bij, dan besta je niet. Er is geen pagina twee waar je nog een kansje maakt.

[Gartner voorspelde](https://www.gartner.com/en/newsroom/press-releases/2024-02-19-gartner-predicts-search-engine-volume-will-drop-25-percent-by-2026-due-to-ai-chatbots-and-other-virtual-agents) dat het zoekvolume via klassieke zoekmachines in 2026 met een kwart zou dalen omdat mensen overstappen op AI-assistenten. Of dat getal exact klopt weten we niet, dat weet niemand. Maar de richting is duidelijk genoeg om er wat mee te doen.

## GEO, AEO, en waarom het eigenlijk niet uitmaakt hoe je het noemt

De vakwereld is er nog niet uit. De ene helft zegt GEO (Generative Engine Optimization), de andere helft AEO (Answer Engine Optimization). Weer iemand anders roept LLMO. Over twee jaar hebben we vast een vierde afkorting.

Waar het op neerkomt: je zorgt dat AI-systemen jouw bedrijf herkennen, begrijpen en durven noemen.

En hier komt het goede nieuws. GEO is geen compleet nieuw vak dat je van nul moet leren. Het bouwt bijna volledig op de [SEO-basis](/seo-enkhuizen) die je al zou moeten hebben. [Google zegt zelf ook](https://developers.google.com/search/docs/appearance/ai-features) dat er geen magische aparte optimalisatie voor AI Overviews bestaat. Goede content, heldere structuur, echte autoriteit. Alleen de weging is anders.

## Wat AI-modellen wél oppikken

Na een paar maanden klooien, testen en klanten meten zien wij steeds dezelfde dingen terugkomen.

**Antwoorden die je kunt uitknippen.** AI citeert het liefst een stukje tekst dat op zichzelf al klopt. Een alinea van drie zinnen die de vraag beantwoordt zonder dat je de rest van de pagina nodig hebt. Dus niet eerst vierhonderd woorden aanloop nemen voordat je zegt [wat een website kost](/website-laten-maken).

**Structuur waar geen speld tussen te krijgen is.** Koppen die zeggen wat eronder staat. Eén onderwerp per pagina. Schema markup zodat een machine weet: dit is een bedrijf, dit is een dienst, dit is een review. Saai werk, veel effect.

**Consistentie buiten je eigen site.** Dit is het stuk dat de meeste ondernemers overslaan. Een AI-model checkt of het verhaal klopt. Staat je bedrijfsnaam overal hetzelfde? Je adres, je telefoonnummer, je diensten? Als jouw Google Bedrijfsprofiel iets anders zegt dan je website en je KvK-inschrijving weer iets anders, dan word je minder vertrouwd. Zo simpel is het.

**Genoemd worden op plekken die niet van jou zijn.** Een vermelding in een regionale krant, een branchegids, een interview op een podcast, een klant die over je schrijft. AI leunt zwaar op wat anderen over je zeggen. Je eigen website die roept dat je de beste bent telt voor bijna niks.

## En nu het echte argument

Lokaal is de concurrentie in AI-antwoorden op dit moment bijna nul.

In Amsterdam vechten vijfhonderd bureaus om dezelfde vraag. Vraag een AI naar een loodgieter in Enkhuizen, Medemblik of Stede Broec en het model moet écht even zoeken naar bronnen. Wie daar nu de duidelijkste, best gestructureerde informatie neerzet, wordt straks standaard genoemd.

Dat venster gaat dicht. Niet morgen, maar ook niet over vijf jaar.

## Wat je deze week kunt doen

Geen enorm project nodig. Begin klein.

Test jezelf eerst. Stel tien vragen die jouw ideale klant zou stellen, in ChatGPT en in Gemini. Schrijf op wie er genoemd wordt en waaróm. Vaak zie je meteen welke bron het model gebruikt, en dan weet je precies waar je moet aanhaken.

Zet daarna op je belangrijkste dienstpagina's bovenaan één alinea die de hoofdvraag direct beantwoordt. Niet ergens halverwege verstopt. Gewoon bovenaan.

Trek je bedrijfsgegevens overal gelijk. Google Bedrijfsprofiel, LinkedIn, KvK, je eigen footer. Een half uurtje werk, en het is een van de sterkste signalen die er is.

En schrijf iets waar iemand anders naar kan verwijzen. Een case met echte cijfers, een uitleg die nergens anders zo helder staat. Dat is het soort content dat wordt opgepikt.

## Eerlijk verhaal

Niemand heeft GEO helemaal door. Iedereen die zegt dat hij een gegarandeerde methode heeft, verkoopt je iets. De modellen veranderen elke paar maanden en wat vandaag werkt kan in maart anders liggen.

Maar de basis blijft staan: een snelle, goed opgebouwde site met eerlijke content en een schone technische structuur. Dat werkte in 2015 voor Google, dat werkt nu voor ChatGPT, en dat werkt straks voor wat er ook komt.

Wij bouwen [websites](/diensten/website-op-maat) zo. Niet omdat het een trend is, maar omdat het gewoon logisch is.

Benieuwd of jouw bedrijf nu genoemd wordt? [Stuur ons een appje](https://wa.me/31646253607), dan draaien we een paar testvragen voor je en sturen we terug wat eruit komt. Kost je niks en je weet meteen waar je staat.`,
      en: "More and more customers ask ChatGPT, Perplexity or Gemini instead of Google, and get one answer with two or three businesses in it. What GEO is, why it builds on solid SEO, what AI models pick up, and what local businesses can do this week."
    }
  },
  {
    slug: "toegankelijke-website-european-accessibility-act",
    category: "Website laten maken",
    image: blogIcon2,
    imageAlt: "Pictogram: een website met een toegankelijkheidssymbool",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "European Accessibility Act: geldt die wet ook voor jouw website?",
    seoKeywords: "European Accessibility Act, EAA, toegankelijke website, digitale toegankelijkheid, WCAG 2.1 AA, toegankelijkheid webshop, ACM toegankelijkheid, website toegankelijk maken, micro-onderneming uitzondering",
    title: {
      nl: "Je website moet toegankelijk zijn. En nee, dat is geen goedbedoeld advies meer.",
      en: "Your website has to be accessible. And no, that is no longer just friendly advice."
    },
    excerpt: {
      nl: "Sinds juni 2025 is digitale toegankelijkheid wettelijk verplicht. Voor wie geldt het, wat moet je regelen en hoe check je in tien minuten hoe je ervoor staat.",
      en: "Since June 2025 digital accessibility is a legal requirement. Who it applies to, what you need to arrange and how to check where you stand in ten minutes."
    },
    date: "2026-08-18",
    readingTime: 8,
    content: {
      nl: `Doe eens iets geks. Pak je eigen website, leg je muis weg, en probeer met alleen je Tab-toets een contactformulier in te vullen en te versturen.

Lukt dat?

Bij de meeste sites die wij overnemen van een ander bureau: nee. Je tabt naar iets onzichtbaars, je weet niet meer waar je bent, en na twintig keer drukken geef je het op.

Nou, dat is precies hoe een deel van je bezoekers elke dag het internet gebruikt. En sinds 28 juni 2025 is dat niet alleen vervelend, maar mogelijk ook illegaal.

## Waar we het over hebben

De European Accessibility Act, oftewel de EAA. Europese wetgeving, inmiddels omgezet naar Nederlands recht, die digitale toegankelijkheid verplicht stelt. Zie het een beetje als de AVG, maar dan voor bruikbaarheid in plaats van privacy.

Het idee erachter is niet ingewikkeld. In Nederland leven miljoenen mensen met een beperking. Slechtziend, motorisch beperkt, dyslectisch, kleurenblind, of gewoon iemand van 78 met trillende handen. Die mensen willen ook een afspraak maken bij jouw salon of een product bestellen in jouw webshop. Als dat niet kan, ligt dat aan de website.

## Geldt het voor jou?

Hier gaat het vaak mis in gesprekken, dus even scherp.

De wet richt zich op bedrijven die digitale diensten aanbieden waar je iets kunt kopen of afsluiten. Webshops, boekingssystemen, klantportalen, betaalomgevingen. Een website met alleen informatie en een telefoonnummer valt er in de regel buiten.

En er is een drempel. Heb je minder dan tien medewerkers én minder dan twee miljoen omzet, dan val je er als micro-onderneming buiten.

Dus ja, een flink deel van het Nederlandse MKB hoeft strikt genomen niks.

Maar voor je opgelucht verder scrollt: de drempel is niet zo hoog als hij klinkt. Groei je door naar elf man? Dan val je er ineens wel onder. En de gemiddelde webshop die twee miljoen draait denkt van zichzelf vaak nog dat hij "klein" is.

## Wat de ACM vond, en dat is niet mals

De Autoriteit Consument & Markt heeft in maart 2026 zo'n [honderd van de grootste Nederlandse webshops getest](https://www.acm.nl/nl/publicaties/acm-klant-met-beperking-kan-bij-merendeel-grote-webwinkels-niet-terecht).

61 procent was niet toegankelijk.

Bij een groot deel daarvan bleek het simpelweg onmogelijk om een bestelling af te ronden met hulptechnologie. Niet lastig. Onmogelijk. Dat zijn de grote jongens, met marketingbudgetten waar wij van dromen.

Wereldwijd is het beeld niet beter. Het [WebAIM Million-onderzoek van 2026](https://webaim.org/projects/million/) testte een miljoen homepages en vond op bijna 96 procent daarvan meetbare toegankelijkheidsfouten.

Met andere woorden: als jouw site er ook niet aan voldoet, ben je in ieder geval niet de enige. Dat is een schrale troost, maar het is wel goed nieuws voor wie het wél oppakt.

## De norm, zonder het gedoe

Officieel moet je voldoen aan de WCAG-richtlijnen op niveau AA. Versie 2.1 is de basis, en je ziet 2.2 steeds vaker genoemd worden als de norm waar we naartoe gaan.

Dat klinkt als een document van tweehonderd pagina's. Dat is het ook. Maar het mooie is: een handvol fouttypes is verantwoordelijk voor het overgrote deel van alle problemen die scanners vinden.

Te weinig contrast tussen tekst en achtergrond. Afbeeldingen zonder alt-tekst. Formuliervelden zonder label. Links zonder tekst erin. Knoppen zonder tekst erin. Een pagina waarop niet staat in welke taal hij geschreven is.

Dat is het. Dat zijn de zes. Geen enkele daarvan is duur om op te lossen.

## Zelf checken, tien minuten

Je hebt hier geen consultant voor nodig om te beginnen.

Draai je homepage en je belangrijkste dienstpagina door [WAVE](https://wave.webaim.org/) of door [Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) in Chrome. Allebei gratis. Je krijgt een lijst met fouten terug die je vrijwel altijd meteen begrijpt.

Doe daarna die toetsenbordtest van hierboven. Tab door je hele bestelproces of contactformulier heen. Kun je zien waar je bent? Kun je het afmaken?

En zet je website eens op grijstinten in de developer tools. Als je knoppen dan verdwijnen in de achtergrond, is je contrast niet in orde.

## Eén ding niet doen

Er wordt je op een gegeven moment een overlay-widget verkocht. Een scriptje dat je in je site plakt, met zo'n mannetje in een rolstoel in de hoek, en dat belooft je site "in één klik toegankelijk" te maken.

Doe het niet.

Ze lossen de onderliggende code niet op, ze werken vaak juist averechts voor mensen die een schermlezer gebruiken, en de toegankelijkheidsgemeenschap heeft er een uitgesproken hekel aan. Je betaalt maandelijks voor een pleister op een bot.

Het echte werk zit in de opbouw van je site. Saai, maar het werkt wel.

## Waarom wij hier niet moeilijk over doen

Een toegankelijke website is grotendeels gewoon een goed gebouwde website.

Duidelijke koppenstructuur, genoeg contrast, nette formulieren, logische navigatie, alt-teksten op je afbeeldingen. Dat helpt mensen met een beperking. Het helpt ook Google. En sinds dit jaar helpt het ook [AI-modellen die je site moeten begrijpen](/blog/vindbaar-in-chatgpt-geo-west-friesland) om je te kunnen aanbevelen.

Drie vliegen, één klap. Daarom bouwen wij [websites](/diensten/website-op-maat) standaard zo, zonder dat het een dure meerprijs op de offerte wordt.

Twijfel je hoe jouw site ervoor staat? [Stuur je URL door](/gratis-website-analyse), dan draaien we een scan en sturen we je terug wat we vinden. Inclusief wat je zelf kunt fixen en wat echt onder de motorkap moet. Geen verkooppraatje aan vast.`,
      en: "Since 28 June 2025 the European Accessibility Act makes digital accessibility mandatory for webshops and online services. Who it applies to, what the ACM found, the six most common errors, how to check your own site in ten minutes and why overlay widgets are not the answer."
    }
  },
  {
    slug: "kevin-mos-nieuwblik-hengelo-roadrace-2026",
    category: "Nieuwblik en projecten",
    image: blogIcon3,
    imageAlt: "Pictogram: een racehelm met een finishvlag",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Sponsoring Kevin Mos, Hengelo Roadrace 2026",
    seoKeywords: "Kevin Mos, Hengelo Roadrace, Nelon Racing, Mobu Tuning, Nieuwblik sponsoring, motorracen Hengelo, straatrace, MKB sponsoring, West-Friesland",
    title: {
      nl: "Nieuwblik sponsort Kevin Mos op de Hengelo Roadrace 2026",
      en: "Nieuwblik sponsors Kevin Mos at the Hengelo Roadrace 2026"
    },
    excerpt: {
      nl: "Drie weken voor de start zaten we bij Kevin op de bank. Hij wilde dolgraag naar de Hengelo Straatrace, Justin twijfelde daar geen moment.",
      en: "Three weeks before the start, on Kevin's couch. He was just short for the Hengelo Street Race, Justin didn't hesitate."
    },
    date: "2026-05-07",
    readingTime: 4,
    content: {
      nl: `Soms vallen de belangrijkste beslissingen niet in een vergaderzaal, maar gewoon bij een vriend thuis. Drie weken voor de **Hengelo Straatrace** kwam het ter sprake bij **Kevin Mos**: hij moest en zou meedoen aan deze bizarre roadrace.

## Geen twijfel, gewoon doen

Kevin is een goede vriend. Justin en hij zien elkaar twee, soms drie keer per week. Toen het langskwam, twijfelde Justin geen moment. Geregeld, klaar, jij gaat racen dat weekend.

We konden niks anders doen dan hem sponsoren, zodat hij toch die race kon rijden.

## Waarom geld geen rol speelde

Er zijn beslissingen waar je een spreadsheet voor open trekt. En er zijn beslissingen waar je dat juist niet voor doet. Deze viel in de tweede categorie.

> Een goede vriend supporten weegt zwaarder dan het bedrag op de factuur. Punt.

Het werd voor Kevin een heel gelukkig weekend, en voor ons een hele gelukkige zondag. Dat is eigenlijk de hele rekensom.

![Kevin Mos op de #86 Kawasaki met Nieuwblik op de kuip, gesponsord voor de Hengelo Roadrace](${kevinMosBikeFront})

## Een onvergetelijk weekend in de pit

We zijn gewoon meegereden naar Hengelo. Kregen een polsbandje, mochten in de pit staan, alles meemaken, alles meekijken, alles erop en eraan.

Voor wie er nooit is geweest, dit is geen normale wedstrijd. Het is een echte straatrace, midden door Hengelo, met publiek tegen de hekken aan. Het ruikt naar benzine, brandende remmen en zomer.

![Het Nelon Racing team rond de Kawasaki, met Kevin Mos in het midden](${kevinMosTeamNelon})

## De machine van Kevin, nummer 86

Kijk eens goed naar de kuip. Dat zwart-rood-gele kunstwerk is niet zomaar een motor. Daar zit ontzettend veel werk, passie en sponsoring achter van een hele groep ondernemers die in Kevin geloven.

![De achterkant van de #86 met Nieuwblik, Nelon en Mobu Tuning logo's](${kevinMosBikeRear})

## Samen met sterke partners

We staan op die motor in een rijtje waar we trots op zijn. De hoofdpartner is **Nelon Racing**, die Kevin het hele seizoen door ondersteunt. Daarnaast staan **Mobu Tuning**, **MWAY Motorsport Stickers**, **Willemse**, **CAT** en **Motul** op de kuip.

Het is bijzonder om als **[webdesignbureau uit Enkhuizen](/website-laten-maken-enkhuizen "stil")** in dat rijtje te staan. Het laat zien dat sponsoring niet alleen draait om grote bedragen, maar vooral om geloof in de rijder.

## Justin en Kevin, vrienden voor het leven

Voor Justin is dit niet alleen een sponsorlogo. Het is gewoon een goede vriend op de motor. Wekelijks zien ze elkaar, twee tot drie keer. Wat de ene nodig heeft, regelt de ander. Zo simpel werkt het.

![Kevin Mos in volle vaart door een bocht op het circuit](${kevinMosCornering})

En zelfs in de stromende regen blijft hij gas geven. Dat is de mentaliteit waar je in wil investeren.

![Kevin Mos racend door zware regen, volle focus op de baan](${kevinMosRainRace})

## Kijk de races terug

Wil je zelf zien waar het over gaat? De volledige Hengelo Roadrace is terug te kijken via het officiële kanaal. Daar zie je hoe spannend dit type racen écht is.

[Bekijk de Hengelo Roadrace 2026 op YouTube](https://www.youtube.com/watch?v=r5CkgPQHukU)

Volg Kevin en zijn team via Nelon Racing om geen enkele race te missen.

<div style="display:flex;justify-content:center;margin:2rem 0;"><a href="https://www.instagram.com/kvnms86/" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:0.625rem;padding:0.875rem 1.75rem;border-radius:9999px;background:linear-gradient(135deg,#f09433 0%,#e6683c 25%,#dc2743 50%,#cc2366 75%,#bc1888 100%);color:#ffffff;font-weight:600;text-decoration:none;font-size:0.95rem;box-shadow:0 6px 20px rgba(220,39,67,0.25);">Volg Kevin op Instagram</a></div>

## Wat dit betekent voor Nieuwblik

Wij bouwen websites voor het MKB in West-Friesland en daarbuiten. Maar we zijn ook gewoon mensen, met vrienden, met passies, met een zwak voor wie er vol voor gaat.

Lokaal sponsoren is voor ons geen marketingtruc. Het is een manier om iets terug te doen voor de mensen om ons heen. Of dat nou een volleybalteam in Enkhuizen is, of een coureur op de straten van Hengelo.

![Kevin Mos lachend naast de #86 na een geslaagde race](${kevinMosPortrait})

Kevin, namens iedereen bij Nieuwblik: bedankt voor het weekend. Wij staan er volgend jaar gewoon weer.`,
      en: `Sometimes you get a phone call that flips your weekend upside down. Three weeks before the **Hengelo Street Race**, **Kevin Mos** called. He was just a bit short to make it to the starting grid. And we knew better than anyone how badly he wanted this.

## A call, three weeks before the race

Kevin is no stranger. Justin and he see each other two, sometimes three times a week. So when he called about Hengelo, there was really only one answer.

We had no choice but to sponsor him so he could race.

## Why money didn't matter

Some decisions need a spreadsheet. Others don't. This was the second kind.

> Supporting a good friend weighs more than the number on the invoice.

It became a very happy weekend for Kevin, and a very happy Sunday for us.

![Kevin Mos on the #86 Kawasaki with Nieuwblik on the fairing](${kevinMosBikeFront})

## An unforgettable weekend in the pit

We rode along to Hengelo. Got a wristband, stood in the pits, saw everything up close.

![The Nelon Racing team around the Kawasaki](${kevinMosTeamNelon})

## The machine, number 86

That black-red-yellow piece of art on two wheels carries the work and faith of a whole group of entrepreneurs.

![The front of #86 with Nieuwblik, Nelon and Mobu Tuning logos](${kevinMosBikeRear})

## Strong partners

Lead partner is **Nelon Racing**, by [Nelon](https://www.nelon.nl). Alongside: **Mobu Tuning**, **MWAY**, **Willemse**, **CAT** and **Motul**.

## Justin and Kevin, friends for life

![Kevin Mos cornering hard on the track](${kevinMosCornering})

Even in pouring rain he keeps the throttle open. That's the mindset worth investing in.

![Kevin racing through heavy rain](${kevinMosRainRace})

## Watch the race

[Watch the Hengelo Roadrace 2026 on YouTube](https://www.youtube.com/watch?v=r5CkgPQHukU)

Follow Kevin via [Nelon Racing](https://www.nelon.nl).

## What this means for Nieuwblik

We build websites for SMEs in West-Friesland. But we're also just people, with friends and passions.

![Kevin Mos smiling next to #86 after a successful race](${kevinMosPortrait})

Kevin, from everyone at Nieuwblik: thanks for the weekend. We'll be there again next year.`
    }
  },
  {
    slug: "nieuwblik-sponsort-vv-madjoe-heren-1",
    category: "Nieuwblik en projecten",
    image: blogIcon4,
    imageAlt: "Pictogram: een voetbal met een vlag",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Nieuwblik Sponsort VV Madjoe Heren 1 | Volleybal Enkhuizen",
    seoKeywords: "VV Madjoe, sponsoring, volleybal Enkhuizen, Topdivisie, lokaal ondernemen, shirtsponsor, Enza Zaden, Kreeft Autoservice, Toolstra, MKB sponsoring",
    title: {
      nl: "Nieuwblik sponsort VV Madjoe Heren 1",
      en: "Nieuwblik sponsors VV Madjoe Men's 1st team"
    },
    excerpt: {
      nl: "Met trots staan wij als shirtsponsor op het shirt van VV Madjoe Heren 1, samen met Enza Zaden, Kreeft Autoservice en Toolstra. Lees waarom lokaal sponsoren zo belangrijk voor ons is.",
      en: "We proudly sponsor VV Madjoe Men's 1st team, together with Enza Zaden, Kreeft Autoservice and Toolstra. Read why local sponsorship matters to us."
    },
    content: {
      nl: `Bij Nieuwblik geloven we in de kracht van **lokale verbinding**. Daarom zijn we ontzettend trots dat we als **shirtsponsor** op het shirt staan van **VV Madjoe Heren 1** uit Enkhuizen. Samen met **Enza Zaden**, **Kreeft Autoservice** en **Toolstra Bouwbedrijf** vormen we het sponsorteam achter dit ambitieuze volleybalteam.

## VV Madjoe: volleybaltrots uit Enkhuizen

**VV Madjoe** is een volleybalvereniging met een rijke geschiedenis in Enkhuizen. Het **Heren 1** team speelt in de **Topdivisie**: het hoogste amateurniveau van Nederland. Dat betekent wedstrijden op topniveau, met tegenstanders uit het hele land.

De club staat bekend om haar **passie voor de sport**, sterke teamgeest en betrokkenheid bij de lokale gemeenschap. Precies de waarden die wij als Nieuwblik ook belangrijk vinden.

> Volleybal op het hoogste amateurniveau, recht uit het hart van Enkhuizen. Daar willen wij bij horen.

Het seizoen 2025-2026 is in volle gang en het team laat zien wat ze waard zijn. Met een enthousiaste achterban en sterke sponsors achter zich, bouwen ze aan iets moois.

## Samen op het shirt

We staan niet alleen op het shirt. Samen met drie andere **trotse lokale ondernemers** sponsoren we het Heren 1:

- [Enza Zaden](https://www.enzazaden.com/nl) - Wereldwijd actief vanuit Enkhuizen, een icoon in de zaadveredeling
- [Kreeft Autoservice](https://kreeftautoservice.nl/) - Betrouwbare autoservice uit de regio, altijd klaar om te helpen
- [Toolstra Bouwbedrijf](https://www.toolstra.nl/) - Vakmanschap in de bouw, geworteld in West-Friesland

Het is bijzonder om als **webdesignbureau** tussen deze gevestigde namen te staan. Het laat zien dat **digitale zichtbaarheid** net zo belangrijk is als fysieke aanwezigheid.

![Nieuwblik als trotse shirtsponsor van VV Madjoe Heren 1](${madjoeSponsorsImg})

## Waarom lokaal sponsoren belangrijk is

Als [webdesignbureau in Enkhuizen](/website-laten-maken-enkhuizen "stil") voelen we ons verbonden met de gemeenschap. **Lokaal sponsoren** is voor ons meer dan een logo op een shirt. Het is:

- **Investeren in de gemeenschap**: Sport verbindt mensen. Door een lokaal team te steunen, dragen we bij aan sociale cohesie
- **Zichtbaarheid op de juiste plek**: Bij elke thuiswedstrijd zien honderden toeschouwers ons logo. Dat is lokale marketing op zijn best
- **Steun aan de jeugd**: VV Madjoe heeft een bloeiende jeugdafdeling. Sponsoring helpt de club om te investeren in trainingen, faciliteiten en materiaal
- **Verbinding met andere ondernemers**: Samen sponsoren creëert een netwerk van lokale bedrijven die elkaar versterken

> Lokaal sponsoren is geen kostenpost, het is een investering in de gemeenschap waar je deel van uitmaakt.

We zien het als onze verantwoordelijkheid om iets terug te geven aan de regio die ons al zoveel heeft gebracht. En eerlijk? Het is ook gewoon **gaaf** om jezelf terug te zien op een volleybalshirt in de Topdivisie.

## Meer zichtbaarheid voor jouw bedrijf?

Bij Nieuwblik helpen we ondernemers om **online zichtbaar** te worden met websites die niet alleen mooi zijn, maar ook écht resultaat opleveren. Net zoals we op het veld zichtbaar zijn als sponsor, zorgen we ervoor dat jouw bedrijf **online gevonden wordt**.

Wil je als ondernemer ook meer zichtbaarheid? Of ben je benieuwd wat een **professionele website** voor jouw bedrijf kan betekenen?

**[Neem contact op](/contact)** of **[start je project](/contact)**: we denken graag met je mee.

Aan het hele team van VV Madjoe Heren 1: **veel succes dit seizoen!** Wij juichen mee vanuit de zijlijn, en vanaf het shirt. 🏐💪`,
      en: `At Nieuwblik, we believe in the power of **local connection**. That's why we're incredibly proud to be a **shirt sponsor** of **VV Madjoe Men's 1st team** from Enkhuizen. Together with **Enza Zaden**, **Kreeft Autoservice**, and **Toolstra Construction**, we form the sponsor team behind this ambitious volleyball team.

## VV Madjoe: volleyball pride from Enkhuizen

**VV Madjoe** is a volleyball club with a rich history in Enkhuizen. The **Men's 1st team** plays in the **Topdivisie**: the highest amateur level in the Netherlands.

The club is known for its **passion for the sport**, strong team spirit, and involvement in the local community.

> Top-level amateur volleyball, straight from the heart of Enkhuizen. We want to be part of that.

## Together on the shirt

We're not alone on the shirt. Together with three other **proud local entrepreneurs**, we sponsor the Men's 1st team:

- [Enza Zaden](https://www.enzazaden.com/nl) - Globally active from Enkhuizen, an icon in seed breeding
- [Kreeft Autoservice](https://kreeftautoservice.nl/) - Reliable auto service from the region
- [Toolstra Construction](https://www.toolstra.nl/) - Craftsmanship in construction, rooted in West Friesland

## Why local sponsorship matters

As entrepreneurs in Enkhuizen, we feel connected to the community. **Local sponsorship** means:

- **Investing in community**: Sports connect people
- **Visibility in the right place**: Hundreds of spectators see our logo at every home game
- **Supporting youth**: VV Madjoe has a thriving youth department
- **Connecting with fellow entrepreneurs**: Sponsoring together creates a network of local businesses

## More visibility for your business?

At Nieuwblik, we help entrepreneurs become **visible online** with websites that deliver real results.

**[Get in touch](/contact)** or **[start your project](/contact)**: we'd love to help.

To the entire VV Madjoe Men's 1st team: **good luck this season!** 🏐💪`
    },
    date: "2026-03-20",
    readingTime: 4,
  },
  {
    slug: "stripe-betalingen-webshop-handleiding",
    category: "Webshops",
    image: blogIcon5,
    imageAlt: "Pictogram: een betaalkaart met een slot",
    imageWidth: 768,
    imageHeight: 432,
    seoTitle: "Stripe Betalingen | De Beste Betaaltool voor Webshops",
    seoKeywords: "stripe, stripe betalen, stripe kosten, online betalen, betaalplatform, webshop betalingen, stripe nederland, stripe vs mollie, stripe dashboard, stripe integratie",
    title: {
      nl: "Stripe: De krachtigste betaaltool voor jouw webshop",
      en: "Stripe: The most powerful payment tool for your webshop"
    },
    excerpt: {
      nl: "Waarom Stripe dé betaaloplossing is voor moderne webshops. Van real-time meldingen tot een overzichtelijk dashboard, ontdek waarom wij bij Nieuwblik fan zijn, inclusief case study Puur in Harmonie.",
      en: "Why Stripe is the payment solution for modern webshops. From real-time notifications to a clear dashboard, discover why we at Nieuwblik are fans."
    },
    content: {
      nl: `Als je een webshop bouwt of online producten verkoopt, is er één vraag die je vroeg of laat moet beantwoorden: **hoe laat ik klanten betalen?** Er zijn tientallen opties, maar één platform springt er telkens weer uit: **Stripe**.

Bij Nieuwblik zijn we grote fans. In dit artikel leggen we uit waarom, wat Stripe kost, hoe het dashboard werkt en laten we zien hoe we het hebben ingezet voor **Puur in Harmonie**.

## Wat is Stripe?

**Stripe** is een Amerikaans betaalplatform dat in 2010 werd opgericht door de broers Patrick en John Collison. Het is inmiddels één van de **grootste betaalverwerkers ter wereld**, gebruikt door bedrijven als Shopify, Amazon, Google en Booking.com.

Maar Stripe is niet alleen voor techgiganten. Het is juist ook **ideaal voor MKB-ondernemers, freelancers en startups** die een professionele betaalervaring willen bieden.

### Wat maakt Stripe zo populair?

- **Eenvoudige integratie**: binnen minuten te koppelen aan je webshop
- **Wereldwijde dekking**: accepteer betalingen in 135+ valuta's
- **Flexibel**: van eenmalige betalingen tot abonnementen en facturen
- **Veilig**: PCI DSS Level 1 gecertificeerd, de hoogste beveiligingsstandaard
- **Ontwikkelaarsvriendelijk**: uitstekende API en documentatie

> *"Stripe is de betaalinfrastructuur van het internet."* - Forbes

## Stripe Dashboard

Eén van de grootste voordelen van Stripe is het **dashboard**. Zodra je een account aanmaakt, krijg je toegang tot een compleet overzicht van al je betalingen, klanten en omzet.

### Wat zie je in het Stripe Dashboard?

- **Real-time betalingsoverzicht**: elke transactie verschijnt direct
- **Omzetgrafieken**: dag, week, maand of jaar overzichten
- **Klantprofielen**: zie precies wie wat heeft gekocht
- **Terugbetalingen beheren**: met één klik een refund verwerken
- **Abonnementen**: beheer recurring payments eenvoudig

### Meldingen en notificaties

Stripe stuurt je **real-time meldingen** bij elke verkoop. Je kunt instellen dat je een e-mail of push-notificatie ontvangt wanneer:

- Een klant een bestelling plaatst - Een betaling mislukt - Een abonnement wordt verlengd 🔄
- Een terugbetaling wordt aangevraagd 💸

Dit betekent dat je **altijd op de hoogte** bent van wat er in je webshop gebeurt, zonder continu in te hoeven loggen.

## Stripe kosten

Een veelgestelde vraag: **wat kost Stripe?** Het antwoord is verrassend simpel en transparant.

### Stripe tarieven 2026

| Betaalmethode | Kosten per transactie |
|---|---|
| **Europese kaarten** (Visa, Mastercard) | 1,5% + €0,25 |
| **Niet-Europese kaarten** | 2,9% + €0,25 |
| **iDEAL** | €0,29 per transactie |
| **Bancontact** | 1,4% + €0,25 |
| **SEPA Direct Debit** | 0,35% (max €5,00) |
| **Klarna** | Variabel |

### Geen verborgen kosten

- **Geen maandelijkse abonnementskosten**
- **Geen setup-kosten**
- **Geen minimale contractduur**
- **Gratis dashboard en analytics**

Je betaalt dus **alleen wanneer je daadwerkelijk geld ontvangt**. Dit maakt Stripe bijzonder aantrekkelijk voor startende ondernemers die niet direct hoge vaste lasten willen.

## Stripe vs Mollie

In Nederland wordt Stripe vaak vergeleken met **Mollie**, een populaire Nederlandse betaalprovider. Beide zijn uitstekende opties, maar er zijn belangrijke verschillen.

| Feature | Stripe | Mollie |
|---|---|---|
| **iDEAL kosten** | €0,29 | €0,29 |
| **Creditcard kosten** | 1,5% + €0,25 | 1,8% + €0,25 |
| **Abonnementen** | Ingebouwd | Via add-on |
| **Dashboard** | Uitgebreid | Goed |
| **API kwaliteit** | | |
| **Wereldwijde dekking** | 135+ landen | 35+ landen |
| **Fraudebescherming** | Radar (ingebouwd) | Beperkt |
| **No-code integraties** | Veel | Veel |
| **Facturatie** | Stripe Invoicing | Basis |

### Wanneer kies je Stripe?

- Je wilt **internationaal** verkopen
- Je hebt **abonnementen** of recurring payments nodig
- Je wilt de **beste API** en ontwikkelaarservaring
- Je wilt **geavanceerde fraudepreventie** (Stripe Radar)
- Je wilt **alles in één platform**: betalingen, facturatie, abonnementen

### Wanneer kies je Mollie?

- Je verkoopt **alleen in Nederland/België**
- Je zoekt een **simpele plug-and-play** oplossing
- Je gebruikt **WordPress/WooCommerce** (Mollie heeft sterke plugins)

> Bij Nieuwblik kiezen wij voor Stripe wanneer klanten een **schaalbare, internationale betaaloplossing** nodig hebben.

## Case study: Puur in Harmonie

Een perfect voorbeeld van Stripe in actie is de webshop die wij hebben gebouwd voor **[Puur in Harmonie](/portfolio/puur-in-harmonie)**, een groeiend merk in natuurlijke gezondheidsproducten.

### De uitdaging

Puur in Harmonie had een **professionele webshop** nodig waar klanten eenvoudig producten konden bestellen en direct online konden betalen. Betrouwbaarheid, snelheid en een fijne gebruikerservaring stonden centraal.

### Onze aanpak

We hebben de webshop gebouwd met een **volledig geïntegreerde Stripe checkout**:

- **Directe betaling**: klanten betalen veilig via iDEAL, creditcard of andere methodes
- **Automatische orderbevestiging**: na betaling ontvangt zowel de klant als de eigenaar een bevestiging
- **Real-time meldingen**: bij elke verkoop krijgt de eigenaar direct een notificatie in het Stripe Dashboard
- **Terugbetalingen**: eenvoudig te verwerken via het dashboard zonder technische kennis
- **Mobiel geoptimaliseerd**: de checkout werkt perfect op elk apparaat

De Stripe-integratie zorgt ervoor dat Puur in Harmonie zich kan focussen op wat écht belangrijk is: **geweldige producten maken**. De betalingen lopen volledig automatisch, veilig en betrouwbaar.

## Aan de slag met Stripe?

Wil jij ook een **webshop met Stripe-integratie** laten bouwen? Of ben je benieuwd hoe Stripe jouw huidige website kan verbeteren?

**Neem contact met ons op** en ontdek hoe wij jouw betaalervaring naar een hoger niveau tillen.

[→ Start je project vandaag](/contact)`,
      en: "Discover why Stripe is the best payment platform for webshops. Real-time dashboard, transparent pricing, and a case study of Puur in Harmonie, learn why Nieuwblik recommends Stripe."
    },
    date: "2026-03-05",
    readingTime: 10
  },
  {
    slug: "case-study-benoted-snelheid-zichtbaarheid",
    category: "Nieuwblik en projecten",
    image: blogIcon6,
    imageAlt: "Pictogram: een beeldscherm met een stijgende grafiek",
    imageWidth: 768,
    imageHeight: 432,
    title: {
      nl: "Case Study: Hoe BeNoted.nl de nieuwe standaard zet in snelheid en zichtbaarheid",
      en: "Case Study: How BeNoted.nl sets the new standard in speed and visibility"
    },
    excerpt: {
      nl: "Een razendsnelle, high-performance website die klaar is om de financiële sector te domineren. Ontdek hoe strategie, design en techniek samenkomen bij BeNoted.",
      en: "A blazing-fast, high-performance website ready to dominate the financial sector. Discover how strategy, design and technology come together at BeNoted."
    },
    content: {
      nl: `Bij Nieuwblik geloven we dat een website meer is dan alleen een online visitekaartje; het is de motor van je groei. Toen Teun Nijenhuis van [BeNoted](https://benoted.nl) bij ons aanklopte voor een compleet nieuw platform, wisten we direct: dit moet net zo krachtig en viraal worden als de content die hij voor zijn klanten maakt. Het resultaat? Een razendsnelle, high-performance website die klaar is om de financiële sector te domineren.

## De strategie: eerst de diepte in

Een goede samenwerking begint niet bij de code, maar aan de tafel. Samen met Teun Nijenhuis hebben we uitgebreid stilgestaan bij de visie van [BeNoted](https://benoted.nl). Teun is de expert in het viraal laten gaan van financiële specialisten, van vastgoed tot fintech. Die autoriteit moest de website ook uitstralen.

Tijdens onze strategische sessies hebben we gekeken naar wat er écht nodig was. Geen overbodige poespas, maar een focus op wat telt: autoriteit, conversie en een feilloze gebruikerservaring. Door samen de juiste koers te bepalen, konden we een platform bouwen dat niet alleen mooi is, maar ook technisch superieur.

## Maximale zichtbaarheid en snelheid

In de wereld van social media marketing telt elke milliseconde. Als een bezoeker vanaf een viraal filmpje naar de website klikt, moet deze direct laden. Daarom hebben we de technische basis volledig op snelheid ingericht.

We hebben gekozen voor een architectuur die gericht is op maximale organische vindbaarheid en ongekende laadsnelheden. In een tijd waarin Google snelheid zwaarder weegt dan ooit, geeft dit [BeNoted](https://benoted.nl) een enorme voorsprong op de concurrentie. De site is technisch geoptimaliseerd om direct hoog te scoren in de zoekresultaten, zodat Teun en zijn team de aandacht krijgt die het verdient.

![BeNoted website op MacBook - desktop weergave](${nieuwblikBenotedMacbook})

## Responsiviteit: perfect op elk scherm

Omdat de doelgroep van [BeNoted](https://benoted.nl) zich hoofdzakelijk op mobiele platformen bevindt (Instagram, TikTok, LinkedIn), was een 100% responsive design een absolute vereiste. Of je de site nu bekijkt op een high-end desktop in een kantoorpand of op een smartphone in de trein: de ervaring is naadloos. Het 'Clean Corporate' design komt op elk apparaat tot zijn recht, met een focus op leesbaarheid en snelle interactie.

![BeNoted website op smartphone - mobiele weergave](${nieuwblikBenotedPhone})

## Een platform voor de toekomst

De samenwerking tussen Nieuwblik en Teun Nijenhuis laat zien wat er gebeurt als strategie, design en techniek perfect samenkomen. [BeNoted](https://benoted.nl) heeft nu een digitaal hoofdkwartier dat meeschaalt met hun internationale ambities.

## Benieuwd wat wij voor jouw online zichtbaarheid kunnen betekenen?

Bij Nieuwblik bouwen we niet zomaar websites; we bouwen aan jouw succes. Net als bij [BeNoted](https://benoted.nl) kijken we graag samen aan tafel naar de juiste strategie voor jouw groei.

*Bekijk het resultaat op [www.benoted.nl](https://benoted.nl)*`,
      en: `At Nieuwblik, we believe a website is more than just an online business card; it's the engine of your growth. When Teun Nijenhuis from [BeNoted](https://benoted.nl) approached us for a completely new platform, we knew immediately: it needs to be as powerful and viral as the content he creates for his clients. The result? A blazing-fast, high-performance website ready to dominate the financial sector.

## The Strategy: Going Deep First

A great collaboration doesn't start with code, but at the table. Together with Teun Nijenhuis, we extensively explored the vision of [BeNoted](https://benoted.nl). Teun is the expert in making financial specialists go viral, from real estate to fintech. The website needed to radiate that authority.

During our strategic sessions, we looked at what was truly needed. No unnecessary frills, but a focus on what counts: authority, conversion, and a flawless user experience. By setting the right course together, we could build a platform that's not only beautiful but also technically superior.

## Maximum Visibility and Speed

In the world of social media marketing, every millisecond counts. When a visitor clicks from a viral video to the website, it needs to load instantly. That's why we built the technical foundation entirely around speed.

We chose an architecture focused on maximum organic visibility and unprecedented loading speeds. In a time when Google weighs speed more heavily than ever, this gives [BeNoted](https://benoted.nl) a huge advantage over the competition. The site is technically optimized to rank high in search results immediately.

![BeNoted website on MacBook - desktop view](${nieuwblikBenotedMacbook})

## Responsiveness: Perfect on Every Screen

Because [BeNoted](https://benoted.nl)'s target audience is primarily on mobile platforms (Instagram, TikTok, LinkedIn), a 100% responsive design was an absolute requirement. Whether you're viewing the site on a high-end desktop or a smartphone on the train: the experience is seamless. The 'Clean Corporate' design shines on every device, with a focus on readability and fast interaction.

![BeNoted website on smartphone - mobile view](${nieuwblikBenotedPhone})

## A Platform for the Future

The collaboration between Nieuwblik and Teun Nijenhuis shows what happens when strategy, design, and technology come together perfectly. [BeNoted](https://benoted.nl) now has a digital headquarters that scales with their international ambitions.

## Curious what we can do for your online visibility?

At Nieuwblik, we don't just build websites; we build your success. Just like with [BeNoted](https://benoted.nl), we'd love to sit down together and find the right strategy for your growth.

*See the result at [www.benoted.nl](https://benoted.nl)*`
    },
    date: "2026-02-16",
    readingTime: 5
  },
  {
    slug: "brand-storytelling-van-pixel-tot-voordeur",
    category: "Merk en ontwerp",
    image: blogIcon7,
    imageAlt: "Pictogram: een open boek met een hart",
    imageWidth: 768,
    imageHeight: 432,
    title: {
      nl: "Brand Storytelling: Van je eerste pixel tot hun voordeur",
      en: "Brand Storytelling: From your first pixel to their front door"
    },
    excerpt: {
      nl: "In 2026 draait een sterk merk niet alleen om wat je op een scherm ziet, maar om de hele reis. Ontdek hoe je jouw merkverhaal doortrekt naar de fysieke bezorging.",
      en: "In 2026, a strong brand isn't just about what you see on a screen; it's about the entire journey. Discover how to extend your brand story to physical delivery."
    },
    content: {
      nl: `Je hebt uren gezwoegd op de perfecte pixel-positionering van je webshop. De buttons hebben de juiste schaduw, de teksten knallen en de user experience is vlekkeloos. Maar dan wordt de bestelling geplaatst. Wat gebeurt er daarna?

Vaak zie je dat daar een gat valt. De prachtige online beleving maakt plaats voor een standaard bruine doos en een saaie pakbon. Zonde! In 2026 draait een sterk merk namelijk niet alleen om wat je op een scherm ziet, maar om de hele reis. Jouw merkverhaal stopt niet bij de 'Bedankt'-pagina; het begint daar pas echt.

## De 'Hé, dit klopt!'-ervaring

De grootste fout die je kunt maken, is een breuk in de stijl. Als je webshop een minimalistische, luxe uitstraling heeft, maar je product komt aan in een doos vol met rommelige plastic opvulmaterialen, dan klopt het gevoel niet meer. De klant raakt uit de flow.

**Visuele echo:** Laat patronen, lettertypes of iconen van je website subtiel terugkomen op de verpakking. Het hoeft niet groot; een tof patroon aan de binnenkant van de doos werkt vaak krachtiger dan een enorm logo op de buitenkant.

**De tone-of-voice:** Is je website vlot en grappig? Laat die humor dan ook terugkomen op de pakbon of op een sticker die de doos dicht houdt. Een simpele tekst als "Eindelijk ben ik er!" doet meer voor je merk dan een standaard factuur.

## Het unboxing-ritueel (zonder de poespas)

We kennen allemaal de overdreven video's op social media, maar in de kern gaat het simpelweg om aandacht. Een merk tastbaar maken betekent dat je nadenkt over de volgorde van openmaken.

**De eerste aanblik:** Wat ziet de klant als de tape eraf gaat? Is het een rommeltje, of ligt het product daar als een cadeautje?

**Kiezen met je handen:** Grafisch ontwerp is meer dan alleen kijken. De keuze voor mat papier, een ruwe kartonstructuur of een zacht vloeipapiertje vertelt een verhaal over de kwaliteit van je merk. Je voelt de zorg die erin is gestoken.

**De persoonlijke touch:** Een klein kaartje met stylingtips of een bedankje in dezelfde huisstijl maakt het verschil. Het herinnert de klant eraan dat er een mens achter de webshop zit.

## Duurzaamheid is ook een designkeuze

Tegenwoordig is 'groen' geen extraatje meer, maar de standaard. Een merk dat in 2026 nog bergen onnodig plastic verstuurt, tast zijn eigen geloofwaardigheid aan.

**Maatwerk:** Gebruik verpakkingen die precies op maat zijn. Dit oogt niet alleen strakker en professioneler, het laat ook zien dat je nadenkt over je voetafdruk.

**Herbruikbaarheid:** Ontwerp je verzenddoos zo mooi dat mensen hem niet willen weggooien, maar gebruiken om iets anders in te bewaren. Elke keer dat ze die doos zien, denken ze weer even aan jouw merk.

## Conclusie: maak het tastbaar

Goede branding is een belofte die je doet op je website. De fysieke bezorging is het moment waarop je die belofte waarmaakt. Door je grafische identiteit door te trekken naar het tastbare pakketje, verander je een simpele aankoop in een echte ervaring.

Want laten we eerlijk zijn: we worden allemaal een beetje blij van een pakketje dat met aandacht is ontworpen, toch?`,
      en: `You've spent hours perfecting every pixel of your webshop. The buttons have the right shadow, the copy pops, and the user experience is flawless. But then, the order is placed. What happens next?

Often, there's a gap. The beautiful online experience makes way for a standard brown box and a dull packing slip. What a waste! In 2026, a strong brand isn't just about what you see on a screen; it's about the entire journey. Your brand story doesn't end at the 'Thank You' page; it's where it truly begins.

## The 'Hey, this fits!' Experience

The biggest mistake you can make is a break in style. If your webshop has a minimalist, luxury look, but your product arrives in a box full of messy plastic packing material, the feeling is gone. The customer is pulled out of the flow.

**Visual echo:** Subtly reflect patterns, fonts, or icons from your website on the packaging. It doesn't have to be big, a cool pattern on the inside of the box often works better than a massive logo on the outside.

**Tone-of-voice:** Is your website breezy and funny? Let that humor come back on the packing slip or a sticker sealing the box. A simple text like "Finally, I'm here!" does more for your brand than a standard invoice.

## The Unboxing Ritual (without the fuss)

We all know those over-the-top social media videos, but at its heart, it's simply about attention. Making a brand tangible means thinking about the order of opening.

**The first glance:** What does the customer see when the tape comes off? Is it a mess, or does the product lie there like a gift?

**Choosing with your hands:** Graphic design is more than just looking. The choice of matte paper, a rough cardboard texture, or soft tissue paper tells a story about the quality of your brand. You feel the care put into it.

**The personal touch:** A small card with styling tips or a thank-you note in the same house style makes a difference. It reminds the customer that a human is behind the webshop.

## Sustainability is also a Design Choice

Nowadays, 'green' isn't an extra; it's the standard. A brand that's still sending mountains of unnecessary plastic in 2026 damages its own credibility.

**Customization:** Use packaging that fits precisely. This looks cleaner and more professional, and shows you're thinking about your footprint.

**Reusability:** Design your shipping box so beautifully that people don't want to throw it away, but use it to store something else. Every time they see that box, they think of your brand.

## Conclusion: Make it Tangible

Good branding is a promise you make on your website. Physical delivery is the moment you fulfill that promise. By extending your graphic identity to the tangible package, you turn a simple purchase into a real experience.

Because let's be honest: we all get a little happy from a package that's designed with care, don't we?`
    },
    date: "2026-01-23",
    readingTime: 6
  },
  {
    slug: "replit-online-code-editor-ai",
    category: "Techniek en AI",
    image: blogIcon10,
    imageAlt: "Pictogram: een laptop met code in de cloud",
    imageWidth: 768,
    imageHeight: 432,
    title: {
      nl: "Replit: De Complete Gids voor Online Coderen met AI",
      en: "Replit: The Complete Guide to Online Coding with AI"
    },
    excerpt: {
      nl: "Ontdek alles over Replit: wat het is, hoe het werkt, prijzen, AI Agent functies en of het de juiste tool is voor jouw projecten in 2025.",
      en: "Discover everything about Replit: what it is, how it works, pricing, AI Agent features and whether it's the right tool for your projects in 2025."
    },
    content: {
      nl: `Wil je leren programmeren of snel een app bouwen zonder complexe setup? **Replit is een browser-based development platform dat de drempel naar coderen dramatisch verlaagt.**

In deze uitgebreide gids ontdek je alles over Replit: van de basis tot geavanceerde AI-functies, prijzen en praktische tips.

## Wat is Replit?

**Replit is een online integrated development environment (IDE)** die volledig in je browser draait. Je hebt geen installaties, geen configuratie en geen technische setup nodig.

### De kernfuncties van Replit

**1. Browser-based coding**
- Code schrijven in 50+ programmeertalen
- Python, JavaScript, TypeScript, Go, Rust, en meer
- Geen lokale installatie vereist
- Werkt op elk apparaat met een browser

**2. Instant deployment**
- Je code is direct live op internet
- Automatische hosting inbegrepen
- Custom domains mogelijk
- SSL certificaten standaard

**3. Real-time collaboration**
- Samen coderen met teamleden
- Google Docs-achtige samenwerking
- Live cursor tracking
- Geïntegreerde chat

**4. Replit AI**
- AI-powered code completion
- Replit Agent voor app building
- Ghostwriter voor code suggesties
- Debug assistance

> **Fun fact:** Replit heeft meer dan 30 miljoen gebruikers wereldwijd en wordt gebruikt door zowel beginners als professionele developers.

## Hoe werkt Replit?

Replit maakt coderen **toegankelijk en instant**. Hier is hoe het werkt:

### Stap 1: Maak een Repl aan

Een "Repl" is een project in Replit. Je kiest:
- De programmeertaal (Python, Node.js, etc.)
- Een template of blanco project
- De naam van je project

**Binnen seconden heb je een volledige development environment.**

### Stap 2: Schrijf je code

De Replit editor biedt:
- **Syntax highlighting** voor leesbaarheid
- **Auto-complete** voor sneller typen
- **Error detection** in real-time
- **File management** voor projectstructuur

### Stap 3: Run en test

- Klik op "Run" om je code uit te voeren
- Bekijk output direct in de console
- Test je applicatie in het preview venster
- Debug met ingebouwde tools

### Stap 4: Deploy en deel

- Je app krijgt automatisch een URL
- Deel met iedereen via de link
- Geen extra hosting setup nodig
- Custom domains voor Pro gebruikers

## Replit AI Agent: bouwen met prompts

**Dit is waar Replit echt interessant wordt.** De Replit AI Agent kan complete applicaties bouwen vanuit natuurlijke taal prompts.

### Wat kan Replit Agent?

**1. App generatie**
- Beschrijf wat je wilt bouwen
- Agent schrijft de code
- Maakt bestanden en structuur
- Installeert dependencies

**2. Code editing**
- Vraag om wijzigingen in plain text
- Agent past code aan
- Behoudt context van je project
- Iteratief verbeteren

**3. Debugging**
- Beschrijf het probleem
- Agent analyseert de code
- Stelt oplossingen voor
- Implementeert fixes

### Voorbeeld prompt voor Replit Agent

> Bouw een todo-app met de volgende features:
> - Taken toevoegen en verwijderen
> - Taken markeren als voltooid
> - Lokale opslag zodat taken bewaard blijven
> - Modern, donker design

**De Agent bouwt dit volledig voor je**, inclusief HTML, CSS, JavaScript en alle benodigde functionaliteit.

### Beperkingen van Replit Agent

- **Credits verbruik**: AI-functies kosten credits
- **Complexiteit**: Zeer complexe apps vereisen meer iteraties
- **Nauwkeurigheid**: Soms zijn aanpassingen nodig
- **Learning curve**: Goede prompts schrijven is een skill

## Replit prijzen 2025

Replit hanteert een **credit-based systeem** naast maandelijkse abonnementen.

### Gratis plan

**$0/maand**
- Basis IDE functionaliteit
- Beperkte compute resources
- Publieke Repls
- Community support

### Replit Core

**$20/maand** (of $15/maand jaarlijks)
- $25 aan AI credits inbegrepen
- 4 vCPUs, 8 GiB RAM per app
- 50 GiB storage
- Private Repls
- Custom domains

### Replit Teams

**$40/gebruiker/maand**
- Alles van Core
- Team collaboration features
- Centralized billing
- Priority support
- Advanced permissions

### Credit-based AI kosten

| Functie | Credit verbruik |
|---------|-----------------|
| Replit Agent | ~0.30-0.50 per interactie |
| Code completion | ~0.01 per suggestie |
| Debugging | ~0.10-0.20 per sessie |

> **Let op:** Credits kunnen snel op zijn bij intensief AI gebruik. Monitor je verbruik regelmatig.

## Voor- en nadelen van Replit

### Voordelen 
**1. Zero setup**
- Direct beginnen met coderen
- Geen installaties of configuratie
- Werkt op elk apparaat

**2. Learning-friendly**
- Perfect voor beginners
- Ingebouwde tutorials en templates
- Grote community voor hulp

**3. Collaboration**
- Real-time samenwerken
- Easy sharing via links
- Multiplayer coding

**4. AI-powered development**
- Agent voor rapid prototyping
- Code suggestions
- Debugging hulp

**5. Instant deployment**
- Je app is direct live
- Geen hosting gedoe
- SSL inbegrepen

### Nadelen 
**1. Performance limitaties**
- Beperkte resources op gratis plan
- Kan traag zijn voor grote projecten
- Wake-up time voor idle Repls

**2. Credit verbruik**
- AI features kosten snel credits
- Kan duur worden bij intensief gebruik
- Pricing kan verwarrend zijn

**3. Niet voor alles geschikt**
- Complexe enterprise apps beter lokaal
- Beperkte database opties
- Vendor lock-in risico

**4. Internet afhankelijk**
- Geen offline werken mogelijk
- Afhankelijk van Replit servers
- Latency bij trage verbinding

## Replit vs alternatieven

### Replit vs CodeSandbox

| Aspect | Replit | CodeSandbox |
|--------|--------|-------------|
| Talen | 50+ talen | Focus op web |
| AI | Replit Agent | Niet ingebouwd |
| Prijs | $20/maand Core | $12/maand Pro |
| Deployment | Ingebouwd | Via Vercel/Netlify |

**Verdict:** Replit voor polyglot development en AI, CodeSandbox voor pure frontend.

### Replit vs GitHub Codespaces

| Aspect | Replit | Codespaces |
|--------|--------|------------|
| Setup | Instant | VS Code based |
| AI | Replit Agent | Copilot (apart) |
| Prijs | $20/maand | Usage-based |
| Target | Beginners + snelle builds | Pro developers |

**Verdict:** Replit voor snelheid, Codespaces voor VS Code power users.

### Replit vs Lovable

| Aspect | Replit | Lovable |
|--------|--------|---------|
| Focus | General coding | Web apps |
| Output | Alle soorten code | React/TypeScript |
| AI | Agent | Volledig AI-native |
| Deployment | Ingebouwd | Ingebouwd |

**Verdict:** Replit voor diverse projecten, Lovable voor snelle web apps met AI.

### Replit vs Bolt.new

| Aspect | Replit | Bolt.new |
|--------|--------|----------|
| Snelheid | Snel | Zeer snel |
| Complexiteit | Hoog | Medium |
| Learning curve | Steiler | Eenvoudiger |
| Prijs | $20/maand | $20/maand |

**Verdict:** Replit voor meer controle, Bolt.new voor maximale snelheid.

## Voor wie is Replit geschikt?

### Perfect voor:

**Beginners**
- Leren programmeren zonder setup
- Tutorials direct uitproberen
- Fouten maken zonder gevolgen

**Studenten**
- Schoolprojecten snel maken
- Samenwerken aan opdrachten
- Portfolio bouwen

**Prototypers**
- Ideeën snel testen
- MVP's bouwen
- Proof of concepts

**Freelancers**
- Kleine projecten snel opleveren
- Klanten demos tonen
- Flexibel werken

### Minder geschikt voor:

- **Enterprise applicaties** (beter lokaal of cloud-native)
- **Data-intensieve projecten** (resource limieten)
- **Offline development** (internet vereist)
- **Teams met eigen infrastructure** (vendor lock-in)

## Tips voor effectief gebruik van Replit

### 1. Optimaliseer je Repls

- Verwijder ongebruikte dependencies
- Gebruik .replit config voor performance
- Clean up oude bestanden regelmatig

### 2. Beheer je credits slim

- Monitor verbruik in dashboard
- Gebruik AI strategisch
- Overweeg jaarabonnement voor korting

### 3. Leer goede prompts schrijven

- Wees specifiek in je requests
- Geef context over je project
- Itereer op basis van output

### 4. Gebruik templates

- Start met bestaande templates
- Bespaar tijd op setup
- Leer van best practices

## Conclusie

**Replit heeft de manier waarop we coderen fundamenteel veranderd.**

Het platform biedt:
- **Instant setup** voor direct beginnen
- **Krachtige AI** met Replit Agent
- **Collaboration** voor teamwerk
- **Deployment** zonder gedoe

**Is Replit de juiste keuze voor jou?**

- **Ja**, als je snel wilt prototypen, leren, of kleine projecten bouwen
- **Nee**, als je enterprise-grade applicaties bouwt of offline moet werken

### Aan de slag

1. **Maak een gratis account** op replit.com
2. **Probeer de AI Agent** met een simpel project
3. **Evalueer of Core** past bij je behoeften
4. **Vergelijk met alternatieven** zoals Lovable of Bolt.new

**De toekomst van development is browser-based, AI-powered en toegankelijk voor iedereen.**

## Heb je hulp nodig met je website?

**Replit is geweldig voor leren en prototypen**, maar voor een professionele, SEO-geoptimaliseerde website die écht resultaat oplevert, helpen wij je graag.

Bij Nieuwblik combineren we de nieuwste AI-tools met jarenlange expertise om websites te bouwen die:
- **Snel laden** en hoog scoren in Google
- **Conversie-geoptimaliseerd** zijn voor meer klanten
- **Professioneel** ogen en je merk versterken

**Klaar voor een website die werkt?**`,
      en: "Want to learn programming or quickly build an app without complex setup? Replit is a browser-based development platform that dramatically lowers the barrier to coding."
    },
    date: "2025-01-29",
    readingTime: 10
  },
  {
    slug: "cursor-ai-code-editor",
    category: "Techniek en AI",
    image: blogIcon11,
    imageAlt: "Pictogram: een aanwijzer tussen codehaakjes",
    imageWidth: 768,
    imageHeight: 432,
    title: {
      nl: "Cursor AI: De Slimste Code Editor van 2025",
      en: "Cursor AI: The Smartest Code Editor of 2025"
    },
    excerpt: {
      nl: "Ontdek alles over Cursor AI - de AI-powered code editor die developers helpt sneller en slimmer te coderen. Inclusief prijzen, features en vergelijkingen.",
      en: "Discover everything about Cursor AI - the AI-powered code editor that helps developers code faster and smarter. Including pricing, features and comparisons."
    },
    content: {
      nl: `Cursor AI is de **meest besproken code editor van 2025**. Maar wat maakt Cursor zo bijzonder? Waarom stappen duizenden developers over van VS Code naar Cursor? En is het de investering waard?

In deze uitgebreide gids ontdek je alles over Cursor AI - van **prijzen en features** tot **praktische tips** en eerlijke vergelijkingen.

## Wat is Cursor AI?

**Cursor is een AI-native code editor** gebouwd op de VS Code foundation. Het combineert de vertrouwde VS Code interface met **diep geïntegreerde AI-functionaliteit**.

### Waarom Cursor anders is

Waar tools zoals GitHub Copilot een **add-on** zijn voor bestaande editors, is Cursor **vanaf de grond opgebouwd** met AI in gedachten:

- **Native AI integratie** - geen plugins nodig
- **VS Code compatible** - je extensies werken gewoon
- **Codebase-aware** - AI begrijpt je hele project
- **Multi-model support** - kies je favoriete AI model

**Cursor is gebouwd door een team in San Francisco** en heeft al **miljoenen developers** aangetrokken sinds de lancering.

## Hoe werkt Cursor?

Cursor werkt als een **intelligente coding partner** die meekijkt terwijl je codeert:

### 1. Tab-autocomplete

De **Tab completion** van Cursor is veel slimmer dan traditionele autocomplete:

- **Multi-line suggestions** - hele functies in één keer
- **Context-aware** - begrijpt wat je probeert te bouwen
- **Learns your style** - past zich aan jouw code style aan

### 2. AI Chat (Cmd+L)

Chat direct met AI over je code:

- **Vraag uitleg** over complexe code
- **Debug problemen** door te beschrijven wat er mis gaat
- **Genereer code** op basis van beschrijvingen
- **Refactor** met natuurlijke taal instructies

### 3. Composer (Cmd+I)

De **Composer** is Cursor's krachtigste feature:

- **Multi-file editing** - wijzig meerdere bestanden tegelijk
- **Project-wide changes** - implementeer features across je codebase
- **Agentic mode** - laat AI zelfstandig complexe taken uitvoeren

### 4. Codebase-indexering

Cursor **indexeert je hele codebase** zodat AI:

- Relevante code kan vinden
- Consistent blijft met je patterns
- Accurate suggesties geeft

## Cursor prijzen en abonnementen

Cursor biedt **drie abonnementen** met verschillende limieten:

### Hobby (Gratis)

**€0/maand** - Perfect om te proberen

- 1 week Pro trial
- Beperkte Agent requests
- Beperkte Tab completions
- Geen Background Agents

### Pro

**$20/maand** ($192/jaar bij jaarabonnement)

- Extended Agent limits
- **Onbeperkte Tab completions**
- Background Agents
- Maximum context windows
- Alle premium models

### Ultra

**$200/maand** - Voor heavy users

- Alles van Pro
- **10x meer Agent requests**
- Onbeperkt gebruik van premium models
- Priority support

### Business

**$40/gebruiker/maand** - Voor teams

- Alles van Pro
- Centralized billing
- Admin dashboard
- Team analytics
- SSO/SAML support
- Enforce privacy mode

### Credits systeem (nieuw in 2025)

Cursor is overgestapt naar een **credit-based systeem**:

- Requests kosten credits afhankelijk van model en complexity
- Premium models (GPT-4, Claude) kosten meer credits
- Snelle models (GPT-4o mini) kosten minder

## Belangrijkste functies van Cursor

### Functie 1: AI-agent

De **AI Agent** kan zelfstandig complexe taken uitvoeren:

- Maak een complete feature van prompt tot PR
- Voer terminal commands uit
- Fix bugs automatisch
- Implementeer hele user stories

### Functie 2: achtergrondagents

**Background Agents** werken door terwijl jij andere dingen doet:

- Start een agent voor een lange taak
- Werk aan iets anders
- Krijg een notificatie als het klaar is
- Review en merge de wijzigingen

### Functie 3: meerdere AI-modellen

Kies uit **meerdere AI models**:

- **GPT-4o** - OpenAI's krachtigste
- **Claude 3.5 Sonnet** - Anthropic's beste voor coding
- **Gemini Pro** - Google's snelle model
- **cursor-small** - Cursor's eigen snelle model

### Functie 4: privacymodus

Voor gevoelige projecten:

- **Zero data retention** - je code wordt niet opgeslagen
- **SOC 2 certified** - enterprise security
- **GDPR compliant** - voldoet aan EU regelgeving

### Functie 5: @-vermeldingen

Reference specifieke context met **@ mentions**:

- @file - verwijs naar specifieke bestanden
- @folder - hele mappen als context
- @docs - documentatie doorzoeken
- @web - zoek op het internet

## Cursor vs VS Code vs GitHub Copilot

| Feature | Cursor | VS Code + Copilot | VS Code |
|---------|--------|-------------------|---------|
| **Prijs** | $0-200/mo | $10-19/mo | Gratis |
| **AI Chat** | Native | Via Copilot | Nee |
| **Multi-file edit** | Composer | Beperkt | Nee |
| **Codebase aware** | Ja | Beperkt | Nee |
| **Agent mode** | Ja | Preview | Nee |
| **Model keuze** | Veel | Alleen OpenAI | N/A |
| **VS Code extensies** | Ja | Ja | Ja |

### Wanneer Cursor kiezen?

- Je wilt de **meest geavanceerde AI coding** ervaring
- Je werkt aan **complexe projecten** waar codebase-aware AI helpt
- Je wilt **keuze in AI models**

### Wanneer VS Code + Copilot kiezen?

- Je hebt een **lager budget**
- Je wilt bij de **officiële Microsoft stack** blijven
- Simple autocomplete is voldoende

## Voor- en nadelen van Cursor

### Voordelen

**Beste AI integratie** - native, niet als plugin

**Codebase-aware** - begrijpt je hele project

**Multi-model** - kies je favoriete AI

**VS Code compatible** - easy switch

**Composer** - multi-file editing is baanbrekend

**Active development** - constant nieuwe features

### Nadelen

**Prijs** - $20/mo is duurder dan sommige alternatieven

**Credit systeem** - kan verwarrend zijn

**Internet vereist** - geen offline modus

**Learning curve** - maximaal profiteren kost tijd

**Resource heavy** - kan traag zijn op oudere machines

## Populaire zoekvragen over Cursor

### "Is Cursor gratis?"

**Ja en nee.** Er is een gratis Hobby tier met beperkte features en een 1-week Pro trial. Voor serieus gebruik heb je Pro ($20/mo) nodig.

### "Is Cursor beter dan Copilot?"

**Voor de meeste developers: ja.** Cursor biedt diepere AI integratie, codebase awareness en multi-file editing. Copilot is goedkoper en simpeler.

### "Cursor vs VS Code - wat is het verschil?"

Cursor **is gebaseerd op VS Code** maar met native AI features. Je kunt dezelfde extensies gebruiken, maar krijgt veel betere AI assistance.

### "Is Cursor veilig voor bedrijfscode?"

**Ja, met Privacy Mode.** In privacy mode wordt je code niet opgeslagen of gebruikt voor training. Cursor is SOC 2 certified.

### "Cursor student discount?"

**Ja!** Studenten krijgen **gratis Cursor Pro voor 1 jaar** met een geldige .edu email.

## Is Cursor geschikt voor jou?

### Cursor is perfect voor:

- **Professional developers** die sneller willen coderen
- **Freelancers** die meer projecten willen aannemen
- **Teams** die consistent willen werken
- **Learners** die willen begrijpen hoe code werkt

### Cursor is minder geschikt voor:

- **Beginners** zonder enige code kennis
- **Offline workers** zonder stabiele internet
- **Budget-conscious** users die $20/mo te veel vinden
- **Non-coders** - gebruik dan liever Lovable of Bolt.new

## Conclusie

**Cursor heeft de manier waarop we coderen veranderd.**

Het platform biedt:
- **Native AI** die écht begrijpt wat je doet
- **Multi-file editing** via Composer
- **Model keuze** voor verschillende use cases
- **VS Code compatibility** voor easy switching

**Is Cursor de juiste keuze voor jou?**

- **Ja**, als je serieus bent over productiviteit en bereid bent te investeren
- **Nee**, als je budget beperkt is of je geen code schrijft

### Aan de slag

1. **Download Cursor gratis** op cursor.com
2. **Importeer je VS Code settings** met één klik
3. **Probeer de Pro trial** van 1 week
4. **Evalueer of het je workflow verbetert**

**De toekomst van coding is AI-assisted, en Cursor loopt voorop.**

## Heb je hulp nodig met je website?

**Cursor is geweldig voor developers**, maar voor een professionele, SEO-geoptimaliseerde website die écht resultaat oplevert, helpen wij je graag.

Bij Nieuwblik combineren we de nieuwste AI-tools met jarenlange expertise om websites te bouwen die:
- **Snel laden** en hoog scoren in Google
- **Conversie-geoptimaliseerd** zijn voor meer klanten
- **Professioneel** ogen en je merk versterken

**Klaar voor een website die werkt?**`,
      en: "Cursor AI is the most talked about code editor of 2025. Discover everything about Cursor AI - from pricing and features to practical tips and honest comparisons."
    },
    date: "2025-01-30",
    readingTime: 12
  },
  {
    slug: "supabase",
    category: "Techniek en AI",
    image: blogIcon12,
    imageAlt: "Pictogram: een database met een bliksemschicht",
    imageWidth: 768,
    imageHeight: 432,
    title: {
      nl: "Supabase: de open-source Firebase alternatief die developers verkiezen",
      en: "Supabase: the open-source Firebase alternative developers prefer"
    },
    excerpt: {
      nl: "Ontdek alles over Supabase - de snelst groeiende open-source backend-as-a-service. Van database tot authenticatie, storage en realtime functies.",
      en: "Discover everything about Supabase - the fastest growing open-source backend-as-a-service. From database to authentication, storage and realtime features."
    },
    content: {
      nl: `Ben je op zoek naar een **krachtige, schaalbare backend** voor je web- of mobiele applicatie? Dan is **Supabase** waarschijnlijk precies wat je nodig hebt.

Supabase is een open-source alternatief voor Firebase dat in razend tempo de harten van developers wereldwijd verovert. **Maar wat maakt Supabase zo bijzonder?** En hoe kun je het gebruiken voor jouw projecten?

## Wat is Supabase?

**Supabase** is een open-source Backend-as-a-Service (BaaS) platform dat je alle tools geeft om snel een volledige backend te bouwen. Het is gebouwd bovenop bewezen technologieën zoals **PostgreSQL**, de krachtigste open-source database ter wereld.

### De visie van Supabase

> "We're building the features of Firebase using enterprise-grade, open source tools."

Supabase wil developers de kracht geven van enterprise-niveau tools, maar dan:
- **Open-source** - geen vendor lock-in
- **Betaalbaar** - genereus gratis tier
- **Schaalbaar** - van prototype tot miljoenen gebruikers
- **Flexibel** - direct SQL toegang tot je data

### Wie gebruikt Supabase?

Supabase wordt gebruikt door:
- **Startups** die snel willen bouwen
- **Solo developers** en indie hackers
- **Enterprises** die zoeken naar schaalbare oplossingen
- **Agencies** die client projecten efficiënt willen leveren

## De kernfuncties van Supabase

Supabase biedt een complete suite van backend-tools:

### 1. Database (PostgreSQL)

De kern van Supabase is een **volledig beheerde PostgreSQL database**:

**Kenmerken:**
- Volledige SQL functionaliteit
- Row Level Security (RLS) voor data beveiliging
- Realtime subscriptions
- Database functies en triggers
- Automatische API generatie

**Voordelen van PostgreSQL:**
- 30+ jaar ontwikkeling en stabiliteit
- ACID compliant transacties
- JSON/JSONB ondersteuning
- Full-text search ingebouwd
- Extensies zoals PostGIS voor geo-data

### 2. Authentication

**Out-of-the-box authenticatie** die gewoon werkt:

**Ondersteunde methodes:**
- Email/wachtwoord
- Magic links (passwordless)
- Social logins (Google, GitHub, Apple, etc.)
- Phone/SMS authenticatie
- SAML en SSO voor enterprises

**Features:**
- JWT tokens automatisch beheerd
- Session management
- Multi-factor authenticatie (MFA)
- Custom claims en metadata
- Row Level Security integratie

### 3. Storage

**Bestandsopslag** voor alle types content:

**Mogelijkheden:**
- Upload afbeeldingen, video's, documenten
- Public en private buckets
- Image transformaties (resize, crop, format)
- CDN caching voor snelle levering
- Resumable uploads voor grote bestanden

**Beveiligingsopties:**
- Per-bucket access policies
- Signed URLs voor tijdelijke toegang
- Size en type restricties
- Integratie met RLS policies

### 4. Realtime

**Live updates** via WebSocket subscriptions:

**Use cases:**
- Chat applicaties
- Live dashboards
- Collaborative editing
- Notificaties
- Gaming leaderboards

**Hoe het werkt:**
\`\`\`javascript
// Luister naar database veranderingen
supabase
  .channel('public:messages')
  .on('postgres_changes', 
    { event: 'INSERT', schema: 'public', table: 'messages' },
    (payload) => console.log('Nieuw bericht:', payload.new)
  )
  .subscribe()
\`\`\`

### 5. Edge Functions

**Serverless functies** dichtbij je gebruikers:

**Kenmerken:**
- Geschreven in TypeScript/JavaScript
- Draaien op Deno runtime
- Global edge deployment
- Sub-milliseconde cold starts
- Volledige API toegang

**Wanneer te gebruiken:**
- Custom business logic
- Third-party integraties
- Webhooks verwerking
- Betalingsafhandeling
- AI/ML endpoints

### 6. Vector Database (AI Ready)

**Ingebouwde vector embeddings** voor AI applicaties:

**Features:**
- pgvector extensie geïntegreerd
- Similarity search
- AI embeddings opslag
- RAG (Retrieval Augmented Generation) ondersteuning

## Supabase prijzen en plannen

Supabase biedt transparante, voorspelbare prijzen:

### Free Plan - €0/maand

Perfect voor:
- Hobby projecten
- Prototypes
- Leren en experimenteren

**Wat je krijgt:**
- 500 MB database
- 1 GB file storage
- 50.000 monthly active users
- 500.000 edge function invocations
- 2 GB bandwidth

### Pro Plan - $25/maand

Voor productie applicaties:

**Wat je krijgt:**
- 8 GB database
- 100 GB file storage
- Onbeperkte monthly active users
- 2 miljoen edge function invocations
- 250 GB bandwidth
- Daily backups (7 dagen)
- Email support

### Team Plan - $599/maand

Voor teams en grotere projecten:

**Extra features:**
- 28 dagen backup retentie
- SOC2 compliance
- Priority support
- SSO voor dashboard
- Hogere limieten

### Enterprise

Custom pricing voor:
- SLA garanties
- Dedicated support
- Custom contracts
- On-premise opties

## Voordelen en nadelen

### Voordelen van Supabase

**1. Open-source vrijheid**
- Geen vendor lock-in
- Self-hosting mogelijk
- Transparante codebase
- Community contributions

**2. PostgreSQL power**
- Volledige SQL toegang
- Bewezen technologie
- Extensies ecosysteem
- Geen NoSQL beperkingen

**3. Developer experience**
- Intuïtieve dashboard
- Uitstekende documentatie
- Type-safe client libraries
- Real-time out-of-the-box

**4. Genereuze free tier**
- Meer dan genoeg voor prototypes
- Geen credit card nodig
- Onbeperkt pauseren mogelijk
- Gratis SSL certificaten

**5. All-in-one platform**
- Database, auth, storage, functions
- Alles geïntegreerd
- Minder complexiteit
- Snellere development

### Nadelen van Supabase

**1. Nog relatief jong**
- Minder mature dan Firebase
- Sommige features in beta
- Kleinere community (groeit snel)

**2. PostgreSQL learning curve**
- SQL kennis vereist
- Complexer dan NoSQL voor beginners
- RLS kan verwarrend zijn

**3. Region beperkingen**
- Minder regio's dan grote cloud providers
- Latency kan issue zijn voor sommige locaties

**4. Vendor-specifieke features**
- Sommige tools zijn Supabase-specifiek
- Migratie naar andere platforms kan werk zijn

## Supabase vs Firebase vergelijking

| Feature | Supabase | Firebase |
|---------|----------|----------|
| **Database** | PostgreSQL (SQL) | Firestore (NoSQL) |
| **Open-source** | Ja | Nee |
| **Self-hosting** | Ja | Nee |
| **Realtime** | Ja | Ja |
| **Authentication** | Ja | Ja |
| **Storage** | Ja | Ja |
| **Functions** | Edge Functions | Cloud Functions |
| **Gratis tier** | Genereus | Genereus |
| **Pricing model** | Voorspelbaar | Usage-based |
| **Vendor lock-in** | Minimaal | Significant |

### Wanneer kies je Supabase?

Kies Supabase als je:
- SQL en relationele data prefereert
- Open-source waardeert
- Vendor lock-in wilt vermijden
- Complex queries nodig hebt
- Self-hosting overweegt

### Wanneer kies je Firebase?

Kies Firebase als je:
- Al in het Google ecosysteem zit
- NoSQL prefereert
- Uitgebreide mobile SDK's nodig hebt
- Machine Learning features wilt gebruiken

## Aan de slag met Supabase

### Stap 1: Account aanmaken

Ga naar [supabase.com](https://supabase.com) en maak een gratis account aan. Je kunt inloggen met GitHub.

### Stap 2: Project aanmaken

1. Klik op "New Project"
2. Kies een naam en wachtwoord
3. Selecteer een regio (kies dichtbij je gebruikers)
4. Wacht tot je database klaar is (~2 minuten)

### Stap 3: Tabellen aanmaken

Gebruik de Table Editor of SQL:

\`\`\`sql
CREATE TABLE posts (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  title TEXT NOT NULL,
  content TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
\`\`\`

### Stap 4: Client library installeren

\`\`\`bash
npm install @supabase/supabase-js
\`\`\`

### Stap 5: Verbinden met je app

\`\`\`javascript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  'YOUR_SUPABASE_URL',
  'YOUR_SUPABASE_ANON_KEY'
)

// Data ophalen
const { data, error } = await supabase
  .from('posts')
  .select('*')

// Data toevoegen
const { data, error } = await supabase
  .from('posts')
  .insert({ title: 'Mijn eerste post', content: 'Hallo wereld!' })
\`\`\`

## Conclusie

**Supabase is een game-changer** voor moderne web development. Het combineert de kracht van PostgreSQL met een developer-friendly platform dat alles biedt wat je nodig hebt voor een volledige backend.

Of je nu een **startup bent die snel wil lanceren**, een **developer die een side project bouwt**, of een **enterprise die zoekt naar schaalbare oplossingen** - Supabase verdient een serieuze overweging.

**De open-source aanpak**, gecombineerd met **enterprise-grade technologie** en een **genereuze free tier**, maakt Supabase tot een van de meest interessante platforms in de moderne development stack.

## Hulp nodig met je backend?

Bij Nieuwblik hebben we uitgebreide ervaring met Supabase en bouwen we schaalbare, veilige backends voor onze klanten.

**Wij helpen je met:**
- Database architectuur en optimalisatie
- Row Level Security configuratie
- Edge Functions development
- Authenticatie implementatie
- Realtime features

**Klaar om te starten?**`,
      en: "Discover everything about Supabase - the fastest growing open-source backend-as-a-service. From database to authentication, storage and realtime features."
    },
    date: "2025-02-15",
    readingTime: 10
  },
  {
    slug: "claude-ai-anthropic-complete-gids",
    category: "Techniek en AI",
    image: blogIcon13,
    imageAlt: "Pictogram: een ai-assistent met een gesprekswolk",
    imageWidth: 768,
    imageHeight: 432,
    title: {
      nl: "Claude AI: De complete gids voor Anthropic's AI-assistent",
      en: "Claude AI: The Complete Guide to Anthropic's AI Assistant"
    },
    excerpt: {
      nl: "Ontdek alles over Claude AI van Anthropic: wat het is, hoe het werkt, prijzen en waarom het een van de beste AI-assistenten is.",
      en: "Discover everything about Claude AI from Anthropic: what it is, how it works, pricing and capabilities."
    },
    content: {
      nl: `In de wereld van AI-assistenten is er één naam die steeds vaker opduikt: **Claude**. Gebouwd door Anthropic, een van de meest vooraanstaande AI-bedrijven ter wereld.

## Wat is Claude AI?

**Claude is een AI-assistent ontwikkeld door Anthropic**, een bedrijf opgericht door voormalige OpenAI-onderzoekers. De naam "Claude" is een verwijzing naar Claude Shannon, de vader van de informatietheorie.

### De filosofie achter Claude

- **Veiligheid eerst** - Constitutional AI voor ethisch gedrag
- **Eerlijkheid** - Claude geeft toe wanneer het iets niet weet
- **Behulpzaamheid** - Maximaal nuttig binnen veilige grenzen

### De Claude modellen

**Claude 3.5 Sonnet** - Beste balans tussen snelheid en intelligentie
**Claude 3 Opus** - Het krachtigste model voor complexe taken
**Claude 3 Haiku** - Snelste en goedkoopste model

## Hoe werkt Claude?

**Claude is een Large Language Model (LLM)** getraind met Constitutional AI - een set principes die het model moet volgen voor veilig en eerlijk gedrag.

### Context Window

Claude heeft een enorm geheugen van **200.000 tokens** - equivalent aan 150.000+ woorden. Upload complete documenten, analyseer grote codebases, of voer lange gesprekken.

### Multimodal

**Afbeeldingen analyseren**
**Documenten lezen** (PDF's, spreadsheets)
**Code begrijpen** in 50+ talen

## De belangrijkste mogelijkheden

### 1. Schrijven en content
Blogartikelen, marketing copy, e-mails, vertalingen in 100+ talen.

### 2. Programmeren
Code schrijven, bugs oplossen, code reviewen in Python, JavaScript, TypeScript, React, en meer.

### 3. Analyse en onderzoek
Documenten samenvatten, data analyseren, bronnen vergelijken.

### 4. Brainstormen
Ideeën genereren, problemen structureren, strategieën ontwikkelen.

## Claude prijzen 2025

### Claude.ai (Consument)

**Gratis plan** - Beperkt aantal berichten per dag
**Claude Pro - $20/maand** - 5x meer berichten, prioriteit

### Claude API (Developers)

| Model | Input/1M tokens | Output/1M tokens |
|-------|-----------------|------------------|
| Claude 3.5 Sonnet | $3 | $15 |
| Claude 3 Opus | $15 | $75 |
| Claude 3 Haiku | $0.25 | $1.25 |

## Waarvoor wordt Claude gebruikt?

- **Softwareontwikkeling** - Code genereren, debuggen, documentatie
- **Content marketing** - Blogs, social media, email campaigns
- **Onderzoek** - Literatuur reviews, data interpretatie
- **Zakelijk** - Klantenservice, document analyse, meeting summaries

## Conclusie

**Claude is een van de meest capabele AI-assistenten beschikbaar** met uitgebreide context window, Constitutional AI voor veiligheid, en sterke code mogelijkheden.

**Probeer Claude gratis op claude.ai** en ontdek wat AI voor jou kan betekenen.`,
      en: "Discover everything about Claude AI from Anthropic - one of the most powerful and safe AI assistants available."
    },
    date: "2025-12-17",
    readingTime: 12
  }
];
