/**
 * Verified company details — sourced from https://www.maximthermalengg.com/contact-us/.
 * Do not add contact details here unless they are published by the company.
 */
export const company = {
  name: "Maxim Thermal Engineering",
  tagline: "Radiators, coils & heat exchanger solutions",
  description:
    "Industrial radiators, heat exchangers and custom thermal solutions for power, process and manufacturing industries.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.maximthermalengg.com",
  phone: { display: "+92 331 2448064", href: "tel:+923312448064", whatsapp: "923312448064" },
  locations: [
    { label: "Head Office", address: "Plot #257, Sector 5, Korangi Industrial Area, Karachi, Pakistan" },
    { label: "Workshop (Karachi)", address: "L-68, Sector 48 “C”, near Coast Guard, Korangi, Karachi" },
    { label: "Factory (Faisalabad)", address: "3 km 76 R.B Rasool Pur, Sheikhupura Road, Faisalabad" },
    { label: "Workshop (Lahore)", address: "Babu Sabu Band Road, Shera Kot, Lahore" },
  ],
  address: {
    street: "Plot #257, Sector 5, Korangi Industrial Area",
    city: "Karachi",
    country: "PK",
  },
} as const;
