import type { AzureLatitudeContent } from "@/types/azure-latitude";
import type { LandingImage } from "@/types/landing";

function latitudeImage(file: `${string}.webp`, alt: string, width: number, height: number): LandingImage {
  return { src: `/media/latitude/${file}`, alt, width, height };
}

const latitude: AzureLatitudeContent = {
  title: "Latitude Wayanad",
  place: "Mananthavady, Kerala",
  overview:
    "Set amid Wayanad’s greenery, Latitude brings apartments, villas and duplex row houses together with a clubhouse, an infinity pool and landscaped outdoor spaces.",
  homes: [
    { count: 52, label: "Apartments" },
    { count: 10, label: "Villas" },
    { count: 5, label: "Duplex row houses" },
  ],
  images: {
    aerial: latitudeImage(
      "aerial.webp",
      "Aerial rendering of Latitude Wayanad’s apartments and rows of homes surrounded by forest",
      2200, 1279,
    ),
    foliage: latitudeImage("monstera.webp", "", 398, 759),
    foliageOutline: latitudeImage("monstera-outline.webp", "", 479, 767),
    exterior: latitudeImage(
      "exterior.webp",
      "Front elevation rendering of Latitude Wayanad at dusk",
      2200, 976,
    ),
    exteriorMobile: latitudeImage(
      "exterior-mobile.webp",
      "Front elevation rendering of Latitude Wayanad at dusk",
      960, 1389,
    ),
    amenitiesBackdrop: latitudeImage("amenities-forest.webp", "", 1600, 925),
    pool: latitudeImage(
      "pool.webp",
      "Rendering of Latitude’s infinity pool and landscaped terrace",
      1500, 1034,
    ),
    clubhouse: latitudeImage(
      "clubhouse.webp",
      "Exterior rendering of Latitude’s timber and glass clubhouse",
      1440, 1278,
    ),
    villa: latitudeImage(
      "villa.webp",
      "Street-level rendering of Latitude’s villas with timber screens and private entrances",
      1740, 704,
    ),
    masterPlan: latitudeImage(
      "master-plan.webp",
      "Latitude master plan showing the apartments, villas, row houses, clubhouse and recreation areas",
      2280, 1137,
    ),
    construction: latitudeImage(
      "construction.webp",
      "Portfolio photograph showing concrete columns under construction at Latitude Wayanad",
      1620, 912,
    ),
  },
  plans: [
    {
      id: "2bhk",
      label: "2 BHK apartment",
      builtUpSqFt: 1120,
      carpetSqFt: 995,
      image: latitudeImage("plan-2bhk.webp", "Floor plan for Latitude’s 2 BHK apartment", 1550, 1485),
    },
    {
      id: "3bhk",
      label: "3 BHK apartment",
      builtUpSqFt: 2030,
      carpetSqFt: 1818,
      image: latitudeImage("plan-3bhk.webp", "Floor plan for Latitude’s 3 BHK apartment", 1600, 1199),
    },
    {
      id: "villa-a",
      label: "Villa A",
      builtUpSqFt: 2510,
      carpetSqFt: 2220,
      image: latitudeImage("plan-villa-a.webp", "Floor plans for Latitude’s Villa A", 2180, 1182),
    },
    {
      id: "villa-b",
      label: "Villa B",
      builtUpSqFt: 2122,
      carpetSqFt: 1787,
      image: latitudeImage("plan-villa-b.webp", "Floor plans for Latitude’s Villa B", 1740, 1542),
    },
    {
      id: "duplex",
      label: "Duplex row house",
      builtUpSqFt: 2330,
      carpetSqFt: 1992,
      image: latitudeImage("plan-duplex.webp", "Floor plans for Latitude’s duplex row house", 1740, 1716),
    },
  ],
  amenities: [
    {
      title: "Comfort & wellness",
      items: [
        "Infinity pool",
        "Fitness centre",
        "Spa",
        "Yoga deck",
        "Meditation deck",
        "Jogging track",
        "Outdoor workout area",
      ],
    },
    {
      title: "Leisure",
      items: [
        "Café and refreshments",
        "Guest suites",
        "Multipurpose recreation room",
        "Indoor games",
        "Children’s play area",
        "Open-air theatre",
        "Terrace party area",
        "Badminton court",
        "Conference room",
        "Performance platform",
        "Barbecue pit",
        "Pool shack",
        "Informal meeting lounge",
      ],
    },
    {
      title: "Eco features",
      items: [
        "Natural green spaces",
        "Landscaped garden",
        "Rainwater harvesting",
        "Grid-connected solar system",
        "EV charging point",
        "Waste management",
        "Solar street lighting",
      ],
    },
    {
      title: "Community",
      items: [
        "Common lobby and living area",
        "Passenger lift and bed lift",
        "Accessible entry",
        "24-hour security, water and power",
        "Doctor on call",
        "Maintenance on call",
        "Driver’s restroom",
      ],
    },
    {
      title: "Digital features",
      items: [
        "Digital cable TV connections",
        "Intercom",
        "CCTV monitoring",
        "Shared mini theatre",
        "USB charging ports",
      ],
    },
  ],
  location: {
    address: "Vincent Giri, Bangalore–Mysore Highway, Mananthavady, Wayanad, Kerala",
    directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=11.819361%2C76.018444",
    mapImage: latitudeImage(
      "location-map.webp",
      "Map showing the route from Mananthavady to Latitude Wayanad, marked Azure Sky",
      1400, 1450,
    ),
    landmarks: [
      "Vincent Hospital",
      "White Fort Hotel",
      "Day Mart Hypermarket",
      "Indian Coffee House",
      "St Joseph Hospital",
    ],
  },
};

export function getAzureLatitude(): AzureLatitudeContent {
  return latitude;
}
