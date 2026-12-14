export interface PhoneChannel {
  readonly label: string;
  readonly display: string;
  readonly international: string;
  readonly telHref: string;
}

export const COMPANY = {
  legalName: "Stoneworks House Investment Limited",
  displayLine1: "STONEWORKS HOUSE",
  displayLine2: "INVESTMENT LIMITED",
  shortName: "Stoneworks House",
  rcNumber: "RC: 1102286",
  rcDigits: "1102286",
  incorporatedDate: "March 14, 2013",
  incorporatedIso: "2013-03-14",
  incorporatedYear: 2013,
  address:
    "Suite 403 Ammah Plaza, Plot 308 Cadastral Zone, Ahmadu Bello Way, Kado District, FCT - Abuja, Nigeria",
  shortAddress: "Suite 403 Ammah Plaza, Kado District, FCT - Abuja",
  streetAddress: "Suite 403 Ammah Plaza, Plot 308 Cadastral Zone, Ahmadu Bello Way",
  district: "Kado District",
  city: "Abuja",
  region: "FCT",
  country: "Nigeria",
  countryCode: "NG",
  phones: [
    {
      label: "Primary Line",
      display: "07065327077",
      international: "+234 706 532 7077",
      telHref: "tel:+2347065327077",
    },
    {
      label: "Direct Desk Line",
      display: "09097202045",
      international: "+234 909 720 2045",
      telHref: "tel:+2349097202045",
    },
  ] as readonly PhoneChannel[],
  emails: [
    "stoneworksinvestmentltd@gmail.com",
    "dizaova@gmail.com",
  ] as readonly string[],
  primaryEmail: "stoneworksinvestmentltd@gmail.com",
  secondaryEmail: "dizaova@gmail.com",
  directors: ["Hadiza Ova", "Khadijat Ova", "Ismaila Ova"] as readonly string[],
  boardNationality: "All Nigerian",
  description:
    "Stoneworks House Investment Limited (RC: 1102286) — Abuja-based Nigerian corporate enterprise incorporated in 2013, delivering road & building construction, erosion control, medical equipment supply, general contracts, consultancy, and community empowerment programs.",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Ammah+Plaza,+Ahmadu+Bello+Way,+Kado+District,+Abuja,+Nigeria&t=&z=15&ie=UTF8&iwloc=&output=embed",
  mapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Suite+403+Ammah+Plaza+Plot+308+Ahmadu+Bello+Way+Kado+District+Abuja+Nigeria",
} as const;
