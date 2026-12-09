export interface ServiceItem {
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  icon:
    | "mountain"
    | "compass"
    | "plane"
    | "building"
    | "ship"
    | "car"
    | "planeLanding"
    | "camera"
    | "users"
    | "heart"
    | "usersRound"
    | "map"
    | "userCheck"
    | "briefcase";
  featuredShortcut?: boolean;
}

export const services: ServiceItem[] = [
  {
    id: "kashmir-tour-packages",
    title: "Kashmir Tour Packages",
    shortLabel: "Kashmir Tours",
    description:
      "Explore the beauty of Paradise on Earth with our customized Kashmir holiday packages, covering Srinagar, Gulmarg, Pahalgam, Sonamarg, Doodhpathri and other beautiful destinations.",
    icon: "mountain",
    featuredShortcut: true,
  },
  {
    id: "leh-ladakh-tour-packages",
    title: "Leh Ladakh Tour Packages",
    shortLabel: "Leh Ladakh",
    description:
      "Discover the breathtaking landscapes of Leh Ladakh with carefully planned tour packages, comfortable stays, transportation and sightseeing arrangements.",
    icon: "compass",
    featuredShortcut: true,
  },
  {
    id: "air-ticket-booking",
    title: "Air Ticket Booking",
    shortLabel: "Flights",
    description:
      "We provide domestic and international flight booking assistance at competitive fares, helping travellers find convenient flight options for their journeys.",
    icon: "plane",
    featuredShortcut: true,
  },
  {
    id: "hotel-booking",
    title: "Hotel Booking",
    shortLabel: "Hotels",
    description:
      "We arrange comfortable accommodation across Kashmir and Ladakh, offering hotel options to suit different preferences and budgets.",
    icon: "building",
    featuredShortcut: true,
  },
  {
    id: "houseboat-booking",
    title: "Houseboat Booking",
    shortLabel: "Houseboats",
    description:
      "Experience the charm of Kashmir with carefully selected deluxe and luxury houseboat stays on Dal Lake, offering comfort and traditional Kashmiri hospitality.",
    icon: "ship",
    featuredShortcut: true,
  },
  {
    id: "taxi-transportation-services",
    title: "Taxi & Transportation Services",
    shortLabel: "Taxi",
    description:
      "Enjoy comfortable and reliable transportation with our range of vehicles, including Sedan, Innova and Tempo Traveller for local sightseeing and outstation journeys.",
    icon: "car",
    featuredShortcut: true,
  },
  {
    id: "airport-transfers",
    title: "Airport Transfers",
    shortLabel: "Airport Transfer",
    description:
      "We provide convenient airport pickup and drop services, ensuring smooth and hassle-free transfers for our guests.",
    icon: "planeLanding",
    featuredShortcut: true,
  },
  {
    id: "sightseeing-excursions",
    title: "Sightseeing & Excursions",
    shortLabel: "Sightseeing",
    description:
      "Explore popular tourist attractions with well-planned sightseeing arrangements, experienced drivers and convenient transportation.",
    icon: "camera",
    featuredShortcut: true,
  },
  {
    id: "family-holiday-packages",
    title: "Family Holiday Packages",
    shortLabel: "Family Holidays",
    description:
      "We design comfortable and enjoyable family holidays with customized itineraries, suitable accommodation and convenient travel arrangements.",
    icon: "users",
    featuredShortcut: false,
  },
  {
    id: "honeymoon-packages",
    title: "Honeymoon Packages",
    shortLabel: "Honeymoon",
    description:
      "Celebrate your special moments with romantic and customized honeymoon packages, featuring beautiful destinations, comfortable stays and memorable experiences.",
    icon: "heart",
    featuredShortcut: true,
  },
  {
    id: "group-tour-packages",
    title: "Group Tour Packages",
    shortLabel: "Group Tours",
    description:
      "We organize customized group tours for friends, families and larger travel groups, with suitable accommodation, transportation and sightseeing arrangements.",
    icon: "usersRound",
    featuredShortcut: true,
  },
  {
    id: "customized-tour-itineraries",
    title: "Customized Tour Itineraries",
    shortLabel: "Custom Itinerary",
    description:
      "Every traveller has different interests and requirements. We create personalized itineraries according to your travel dates, duration, preferences and budget.",
    icon: "map",
    featuredShortcut: true,
  },
  {
    id: "b2c-direct-customer-services",
    title: "B2C – Direct Customer Services",
    shortLabel: "B2C Travel",
    description:
      "We offer personalized travel solutions directly to individual travellers, couples, families and groups. From the initial enquiry to the completion of the journey, our team provides dedicated assistance and support.",
    icon: "userCheck",
    featuredShortcut: false,
  },
  {
    id: "b2b-ground-handling-travel-solutions",
    title: "B2B – Ground Handling & Travel Solutions",
    shortLabel: "B2B",
    description:
      "We work with travel agents and tour operators across India, offering reliable ground handling services, customized FIT and group packages, competitive net rates, hotel bookings, transportation and dedicated partner support.",
    icon: "briefcase",
    featuredShortcut: true,
  },
];

// Exactly the 12 service shortcuts in section 5.4
export const serviceShortcuts = services.filter((s) => s.featuredShortcut);
