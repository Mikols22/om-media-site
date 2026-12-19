import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1134-upper-state-rd-chalfont";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1134-upper-state-rd-chalfont/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1134-upper-state-rd-chalfont.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1134-upper-state-rd-chalfont",
  title: "1134 Upper State Rd, Chalfont",
  description:
    "A contemporary in the woods at Chalfont, beside a stream — a glass-gabled great room under skylights, a big kitchen and decks among the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-05-04",
      source: { system: "hdphotohub", siteId: 251485 },
    },
  ],

  address: "1134 Upper State Rd, Chalfont, PA",
  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Georgi Sensing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A modern house hidden in spring woodland at the end of a long drive, with a creek running past. Inside, a skylit great room with walls of glass, a chef's kitchen with two islands, and decks that step out into the canopy. Shot at dusk and through the day.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house in the woods at dusk"),
    image("main", "02-aerial.jpg", "The house in the trees from above"),
    image("main", "03-glass-gable.jpg", "The glass gable"),
    image("main", "04-creek.jpg", "The creek"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-great-room.jpg", "The great room"),
    image("main", "07-living-room.jpg", "The living room and its windows"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-deck.jpg", "The deck in the trees"),
    image("main", "10-house-creek.jpg", "The house above the stream"),
  ],
};
