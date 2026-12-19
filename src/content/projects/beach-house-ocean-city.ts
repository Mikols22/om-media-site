import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/beach-house-ocean-city";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/beach-house-ocean-city/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/beach-house-ocean-city.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "beach-house-ocean-city",
  title: "A Beach House — Ocean City",
  description:
    "A new house on the beach in Ocean City, built by McLaughlin Construction and furnished by Outside Interiors — white oak, green marble, and a deck straight onto the dunes.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-11-06",
      source: { system: "hdphotohub", siteId: 2653328 },
    },
  ],

  locality: "Ocean City, NJ",

  industries: ["interior-design", "commercial"],
  services: ["Interior photography", "Architectural photography", "Detail photography"],

  credits: [
    {
      name: "McLaughlin Construction",
      role: "Builder",
    },
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
  ],

  intro: [
    "The main floor is one long room with the ocean at the far end, and the whole house is built in white oak — the kitchen cabinetry, the stair, the panelling around the doors. The risk with that much of one wood is that every frame looks the same, so the set keeps changing scale: the kitchen wide, the stair from below and then from straight above, and the knots and fittings close.",
    "The deck is shot with the sliding wall fully open, because that is the point of the house. Inside, the light off the water is bright enough to flatten everything, so the interiors are held back to keep the colour in the green marble and the blue upholstery the designer used to tie the rooms to the view.",
  ],

  images: [
    image("main", "01-kitchen.jpg", "White oak kitchen and island with tan leather stools, the stair rising behind"),
    image("main", "02-living-room.jpg", "Living room under timber beams, the glass wall open to the deck"),
    image("main", "03-deck.jpg", "The deck looking over the dunes to the ocean"),
    image("main", "04-dining.jpg", "Oval dining table beside glass-fronted cabinets"),
    image("main", "05-guest-bedroom.jpg", "A bedroom with sliding doors to a balcony over the beach"),
    image("main", "06-primary-bedroom.jpg", "Primary bedroom under a vaulted ceiling, teal chairs either side"),
    image("main", "07-stair-hall.jpg", "The oak stair and a sculptural mirror in the entry hall"),
    image("main", "08-stair-from-above.jpg", "Looking straight down the stairwell past an oak-panelled wall"),
    image("main", "09-stair-underside.jpg", "The underside of the oak stair"),
    image("main", "10-knot-wall.jpg", "Ceramic knots mounted on the wall beside the stair"),
    image("main", "11-marble-sink.jpg", "A sink set into green-veined marble"),
    image("main", "12-powder-room.jpg", "A yellow vanity on blue and white hexagon tile"),
  ],
};
