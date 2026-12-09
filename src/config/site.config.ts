export const siteConfig = {
  brandName: "FB Tour & Travels",
  alternateName: "F. B Tour and Travels",
  tagline: "Always Touch the Sky",
  founder: "Rifat Mir",
  experienceYears: "15+",
  experienceBadge: "15 Years of Trust. Quality. Commitment.",
  domain: "https://www.fbtourandtravels.com",
  locale: "en_IN",
  themeColor: "#1E40C8",

  // Contact details (Primary Call & WhatsApp: 8899411183 | Secondary: 7889841806)
  callPhoneDisplay: "+91 88994 11183",
  callPhoneHref: "tel:+918899411183",
  callPhoneRaw: "918899411183",

  phone1Display: "+91 88994 11183",
  phone1Href: "tel:+918899411183",
  phone1Raw: "918899411183",

  phone2Display: "+91 78898 41806",
  phone2Href: "tel:+917889841806",
  phone2Raw: "917889841806",

  whatsappNumber: "918899411183",
  whatsappDisplay: "+91 88994 11183",
  whatsappDefaultMessage:
    "Hi FB Tour & Travels, I want details about a tour package",
  whatsappUrl:
    "https://wa.me/918899411183?text=Hi%20FB%20Tour%20%26%20Travels%2C%20I%20want%20details%20about%20a%20tour%20package",

  email: "fbtourandtravels786@gmail.com",
  emailHref: "mailto:fbtourandtravels786@gmail.com",

  address: {
    street: "MD Complex, Karan Nagar, Near National School",
    city: "Srinagar",
    state: "Jammu & Kashmir",
    postalCode: "190010",
    country: "India",
    countryCode: "IN",
    full: "MD Complex, Karan Nagar, Near National School, Srinagar, Jammu & Kashmir 190010, India",
  },

  geo: {
    latitude: 34.0837,
    longitude: 74.7973,
  },

  officeHours: "24/7 Customer Support",

  // Replace this embed URL with the exact Google Maps pin when ready
  googleMapEmbedUrl:
    "https://www.google.com/maps?q=Karan+Nagar,+Near+National+School,+Srinagar,+Jammu+and+Kashmir+190010,+India&output=embed",
  googleMapDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=MD+Complex,+Karan+Nagar,+Near+National+School,+Srinagar,+Jammu+%26+Kashmir+190010,+India",

  // Social links
  social: {
    facebook: "https://www.facebook.com/share/1ASY29VSq1/",
    instagram:
      "https://www.instagram.com/fbtourandtravels?hvrq=MXY3bmZ0MWFoNnJxdA==",
  },

  // Analytics slots (leave empty until ready; rendered cleanly with no visible stray text)
  analytics: {
    ga4MeasurementId: "",
    gtmContainerId: "",
  },

  // Logos & SEO Images
  logo: {
    main: "/images/fb-tour-and-travels-logo.webp",
    png: "/images/fb-tour-and-travels-logo.png",
    white: "/images/fb-tour-and-travels-logo-white.webp",
    ogImage: "/images/og-fb-tour-and-travels.jpg",
  },

  // Footer credit
  credit: {
    label: "Designed & Developed by Deenx Consultancy",
    company: "Deenx Consultancy",
    url: "https://deenxconsultancy.com",
  },

  copyrightYear: 2026,
} as const;

export function buildWhatsAppLink(message: string): string {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
