/**
 * De regiopagina's (/regio/...) en welke plaatspagina bij welke regio hoort. De plaatspagina's linken hiermee naar hun
 * regio en de regio's naar elkaar, nu de footer ze niet meer allemaal noemt.
 */
export const REGIOS = [
  {
    slug: "noord-holland",
    naam: "Noord-Holland",
    plaatsen: [
      "amsterdam",
      "haarlem",
      "alkmaar",
      "zaanstad",
      "enkhuizen",
      "heerhugowaard",
      "purmerend",
      "schagen",
      "den-helder",
      "medemblik",
    ],
  },
  {
    slug: "randstad",
    naam: "Randstad",
    plaatsen: [
      "rotterdam",
      "den-haag",
      "utrecht",
      "leiden",
      "delft",
      "dordrecht",
      "zoetermeer",
      "almere",
      "westland",
      "amersfoort",
    ],
  },
  {
    slug: "oost-nederland",
    naam: "Oost-Nederland",
    plaatsen: [
      "arnhem",
      "nijmegen",
      "apeldoorn",
      "enschede",
      "zwolle",
      "deventer",
      "ede",
    ],
  },
  {
    slug: "zuid-nederland",
    naam: "Zuid-Nederland",
    plaatsen: [
      "eindhoven",
      "tilburg",
      "breda",
      "den-bosch",
      "maastricht",
      "venlo",
    ],
  },
  {
    slug: "noord-nederland",
    naam: "Noord-Nederland",
    plaatsen: ["groningen", "leeuwarden", "emmen"],
  },
];

export const regioVanPlaats = (plaats: string) =>
  REGIOS.find((r) => r.plaatsen.includes(plaats));
