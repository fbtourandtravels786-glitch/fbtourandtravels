export interface DestinationItem {
  id: string;
  name: string;
  subtitle: string;
  startingPrice?: string;
  image: string;
  imageAlt: string;
  href: string;
  shortDesc: string;
}

export const destinations: DestinationItem[] = [
  {
    id: "kashmir",
    name: "Kashmir",
    subtitle: "Srinagar · Gulmarg · Pahalgam",
    image: "/images/kashmir-destination.webp",
    imageAlt:
      "Shikara ride on Dal Lake Srinagar at sunset – Kashmir destinations by FB Tour & Travels",
    href: "/destinations/kashmir",
    shortDesc:
      "Dal Lake houseboats, Mughal Gardens, snow peaks of Gulmarg, and lush valleys of Pahalgam & Sonamarg.",
  },
  {
    id: "leh-ladakh",
    name: "Leh Ladakh",
    subtitle: "Leh · Pangong · Nubra",
    image: "/images/leh-ladakh-destination.webp",
    imageAlt:
      "Turquoise Pangong Lake and mountain passes – Leh Ladakh destinations by FB Tour & Travels",
    href: "/destinations/leh-ladakh",
    shortDesc:
      "High-altitude passes, Pangong Tso, Nubra Valley dunes, and serene Buddhist monasteries.",
  },
  {
    id: "srinagar",
    name: "Srinagar",
    subtitle: "Dal Lake & Houseboats",
    image: "/images/srinagar-dal-lake-destination.jpg",
    imageAlt:
      "Srinagar Dal Lake houseboats and surrounding Zabarwan hills – FB Tour & Travels",
    href: "/destinations/kashmir#srinagar",
    shortDesc:
      "Iconic Dal & Nigeen Lake houseboats, Shalimar & Nishat Gardens, and Old City heritage.",
  },
  {
    id: "gulmarg",
    name: "Gulmarg",
    subtitle: "Meadow of Flowers & Snow",
    image: "/images/gulmarg-holiday-package.webp",
    imageAlt:
      "Snow at Gulmarg with Himalayan peaks – Gulmarg holiday package by FB Tour & Travels",
    href: "/destinations/kashmir#gulmarg",
    shortDesc:
      "World-famous Gulmarg Gondola, winter ski slopes, and summer alpine meadows.",
  },
  {
    id: "pahalgam",
    name: "Pahalgam",
    subtitle: "Valley of Shepherds",
    image: "/images/pahalgam-destination.webp",
    imageAlt:
      "Lidder River and green pine valleys in Pahalgam – Kashmir sightseeing by FB Tour & Travels",
    href: "/destinations/kashmir#pahalgam",
    shortDesc:
      "Betaab Valley, Aru Valley, Baisaran meadows, and tranquil walks along the Lidder River.",
  },
  {
    id: "sonamarg",
    name: "Sonamarg",
    subtitle: "Meadow of Gold",
    image: "/images/sonamarg-destination.webp",
    imageAlt:
      "Thajiwas Glacier and alpine valley in Sonamarg – Kashmir tour package by FB Tour & Travels",
    href: "/destinations/kashmir#sonamarg",
    shortDesc:
      "Thajiwas Glacier, Sindh River vistas, and gateway to Zoji La and Leh Ladakh.",
  },
  {
    id: "doodhpathri",
    name: "Doodhpathri",
    subtitle: "Valley of Milk",
    image: "/images/doodhpathri-destination.jpg",
    imageAlt:
      "Emerald alpine meadows and sparkling streams in Doodhpathri – Kashmir day excursion by FB Tour & Travels",
    href: "/destinations/kashmir#doodhpathri",
    shortDesc:
      "Untouched emerald meadows, Shaliganga mountain stream, and peaceful pine forests near Srinagar.",
  },
  {
    id: "manali",
    name: "Manali",
    subtitle: "Solang Valley · Atal Tunnel · Kullu",
    image: "/images/manali-tour-package.jpg",
    imageAlt:
      "Snow-dusted peaks and Beas River valley in Manali – Manali destinations by FB Tour & Travels",
    href: "/destinations/manali",
    shortDesc:
      "Solang Valley snow adventures, Atal Tunnel, Rohtang Pass, Hadimba Temple, Kullu & Kasol getaways.",
  },
  {
    id: "vaishno-devi",
    name: "Vaishno Devi",
    subtitle: "Katra · Bhawan · Patnitop",
    image: "/images/vaishno-devi-tour-package.jpg",
    imageAlt:
      "Trikuta Mountains and Mata Vaishno Devi pilgrimage pathway in Katra – FB Tour & Travels",
    href: "/destinations/vaishno-devi",
    shortDesc:
      "Peaceful Katra stays, Mata Vaishno Devi Bhawan darshan, Shiv Khori & Patnitop family tours.",
  },
];
