import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/53-haystack-cir-phoenixville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/53-haystack-cir-phoenixville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/53-haystack-cir-phoenixville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "53-haystack-cir-phoenixville",
  title: "53 Haystack Cir, Phoenixville",
  description:
    "A colonial on a big, open lot in Phoenixville — a bright kitchen and breakfast room, a deck, and rolling lawns.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-08-18",
      source: { system: "hdphotohub", siteId: 2450285 },
    },
  ],

  address: "53 Haystack Cir, Phoenixville, PA",
  locality: "Phoenixville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house sold on its space — a big kitchen with an island and breakfast room, a deck over the lawn, and a lot that the aerials show sitting among fields and woods.",
  ],

  images: [
    image("main", "01-front.jpg", "The house across its lawn"),
    image("main", "02-foyer.jpg", "The foyer"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-family-room.jpg", "The family room and fireplace"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-breakfast.jpg", "The breakfast area"),
    image("main", "07-deck.jpg", "The deck over the yard"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-aerial.jpg", "The house in the countryside from the air"),
    image("main", "10-rear.jpg", "The back of the house and lawn"),
  ],
};
