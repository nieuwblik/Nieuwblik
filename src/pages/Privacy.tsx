import { companyInfo } from "@/config/company";
import JuridischePagina from "@/components/nieuw/JuridischePagina";

const SEO = {
  title: "Privacyverklaring | Nieuwblik Webdesign Enkhuizen",
  description: "Lees onze privacyverklaring. Hoe Nieuwblik uit Enkhuizen omgaat met persoonsgegevens conform de AVG. Uw privacy is belangrijk voor ons.",
  keywords: "privacyverklaring, AVG, persoonsgegevens, privacy Nieuwblik, webdesign Enkhuizen",
};

const SECTIES = [
  {
    title: "1. Algemeen",
    content: (
      <>
        <p>
          {companyInfo.name}, gevestigd aan {companyInfo.address.full}, is verantwoordelijk voor de verwerking van persoonsgegevens zoals weergegeven in deze privacyverklaring.
        </p>
        <p>
          <strong>Contactgegevens:</strong><br />
          <a href={companyInfo.address.googleMapsUrl} target="_blank" rel="noopener noreferrer">
            {companyInfo.address.full}
          </a><br />
          KVK: {companyInfo.kvk}<br />
          BTW: {companyInfo.btw}
        </p>
      </>
    )
  },
  {
    title: "2. Persoonsgegevens die wij verwerken",
    content: (
      <>
        <p>
          {companyInfo.name} verwerkt uw persoonsgegevens doordat u gebruik maakt van onze diensten en/of omdat u deze zelf aan ons verstrekt. Hieronder vindt u een overzicht van de persoonsgegevens die wij verwerken:
        </p>
        <ul>
          <li>Voor- en achternaam</li>
          <li>E-mailadres</li>
          <li>Telefoonnummer</li>
          <li>Bedrijfsnaam</li>
          <li>IP-adres</li>
          <li>Gegevens over uw activiteiten op onze website</li>
          <li>Internetbrowser en apparaat type</li>
        </ul>
      </>
    )
  },
  {
    title: "3. Waarom we gegevens nodig hebben",
    content: (
      <>
        <p>
          {companyInfo.name} verwerkt uw persoonsgegevens voor de volgende doelen:
        </p>
        <ul>
          <li>Het afhandelen van uw contactaanvraag</li>
          <li>U te kunnen bellen of e-mailen indien dit nodig is om onze dienstverlening uit te kunnen voeren</li>
          <li>U te informeren over wijzigingen van onze diensten en producten</li>
          <li>Om goederen en diensten bij u af te leveren</li>
          <li>{companyInfo.name} analyseert uw gedrag op de website om daarmee de website te verbeteren en het aanbod af te stemmen op uw voorkeuren</li>
        </ul>
      </>
    )
  },
  {
    title: "4. Hoe lang we gegevens bewaren",
    content: (
      <>
        <p>
          {companyInfo.name} bewaart uw persoonsgegevens niet langer dan strikt nodig is om de doelen te realiseren waarvoor uw gegevens worden verzameld. Wij hanteren de volgende bewaartermijnen:
        </p>
        <ul>
          <li>Contactgegevens en correspondentie: maximaal 2 jaar na laatste contact</li>
          <li>Factuurgegevens: 7 jaar (wettelijke bewaarplicht)</li>
          <li>Nieuwsbriefabonnees: tot u zich uitschrijft</li>
        </ul>
      </>
    )
  },
  {
    title: "5. Delen met derden",
    content: (
      <p>
        {companyInfo.name} verstrekt uitsluitend aan derden en alleen als dit nodig is voor de uitvoering van onze overeenkomst met u of om te voldoen aan een wettelijke verplichting.
      </p>
    )
  },
  {
    title: "6. Cookies",
    content: (
      <p>
        {companyInfo.name} gebruikt functionele, analytische en tracking cookies. Een cookie is een klein tekstbestand dat bij het eerste bezoek aan deze website wordt opgeslagen in de browser van uw computer, tablet of smartphone. Voor meer informatie over cookies, zie onze <a href="/cookies">cookieverklaring</a>.
      </p>
    )
  },
  {
    title: "7. Uw rechten",
    content: (
      <p>
        U heeft het recht om uw persoonsgegevens in te zien, te corrigeren of te verwijderen. Daarnaast heeft u het recht om uw eventuele toestemming voor de gegevensverwerking in te trekken of bezwaar te maken tegen de verwerking van uw persoonsgegevens door {companyInfo.name}.
      </p>
    )
  },
  {
    title: "8. Beveiliging",
    content: (
      <p>
        {companyInfo.name} neemt de bescherming van uw gegevens serieus en neemt passende maatregelen om misbruik, verlies, onbevoegde toegang, ongewenste openbaarmaking en ongeoorloofde wijziging tegen te gaan.
      </p>
    )
  }
];

const Privacy = () => <JuridischePagina woord="Privacyverklaring" pad="/privacy" seo={SEO} secties={SECTIES} />;

export default Privacy;
