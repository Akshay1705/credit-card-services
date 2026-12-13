export type Business = {
  name: string;
  tagline: string;
  description: string;
  city: string;
  area: string;
  region: string;
  postalCode: string;
  address: string;
  hours: string;
  openingHours: string[]; // schema.org format, for Google
  mapUrl: string;
  socials: string[]; // full profile URLs, optional
  disclaimer: string;
};

export const business: Business = {
  name: "Akshay Enterprises",
  tagline: "Credit card payment services in Vadodara",
  description:
    "Credit card bill payment and bank transfer services with clear charges and a receipt for every transaction.",
  city: "Vadodara",
  area: "Tarsali, Vadodara",
  region: "Gujarat",
  postalCode: "390009",
  address: "Shop no., Building name, Area, Vadodara, Gujarat 390009",
  hours: "Mon to Sat, 10:00 AM to 7:00 PM",
  openingHours: ["Mo-Sa 10:00-19:00"],
  mapUrl: "", // Google Maps embed URL (optional)
  socials: [], // for example ["https://www.instagram.com/clientname"]
  disclaimer:
    "Services are provided through authorized partners. Charges and timelines may vary by card, bank and amount. Please confirm all details before paying.",
};