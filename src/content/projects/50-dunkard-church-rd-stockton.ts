import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/50-dunkard-church-rd-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/50-dunkard-church-rd-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/50-dunkard-church-rd-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "50-dunkard-church-rd-stockton",
  title: "50 Dunkard Church Rd, Stockton",
  description:
    "A shingle-style estate in Stockton on open land — a two-storey library, a big white kitchen, a games room and a riding ring.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-08-01",
      source: { system: "hdphotohub", siteId: 1619962 },
    },
  ],

  address: "50 Dunkard Church Rd, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Set in farmland with a riding ring and open fields, the house is grand but bright: a two-storey library with a ladder, a white kitchen with a big island, a great room with a stone fireplace, and a games room. The aerials show the land around it.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The estate from the air"),
    image("main", "02-rear.jpg", "The back of the house over its fields"),
    image("main", "03-foyer.jpg", "The foyer"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-library.jpg", "The two-storey library"),
    image("main", "06-great-room.jpg", "The great room"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-games-room.jpg", "The games room"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-riding-ring.jpg", "The riding ring"),
  ],
};
