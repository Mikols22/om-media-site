import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/123-nightingale-rd-blairstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/123-nightingale-rd-blairstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/123-nightingale-rd-blairstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "123-nightingale-rd-blairstown",
  title: "123 Nightingale Rd, Blairstown",
  description:
    "A new farmhouse-style home in Blairstown on a wooded hilltop — a vaulted great room with walls of glass, a long farm table and a beamed studio.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-09-20",
      source: { system: "hdphotohub", siteId: 369870 },
    },
  ],

  address: "123 Nightingale Rd, Blairstown, NJ",
  locality: "Blairstown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Evelyn Tilney",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big new house high in the Kittatinny foothills, shot at sunset and through the day. A vaulted great room with a wall of glass and a dramatic chandelier, a kitchen with two islands, and a timber-ceilinged studio.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house and its circular drive at dusk"),
    image("main", "02-aerial.jpg", "The house in the hills from the air"),
    image("main", "03-rear.jpg", "The back terrace"),
    image("main", "04-great-room.jpg", "The great room and its windows"),
    image("main", "05-chandelier.jpg", "The great room chandelier"),
    image("main", "06-dining.jpg", "The dining table"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-kitchen-island.jpg", "The long island"),
    image("main", "09-studio.jpg", "The beamed studio"),
    image("main", "10-entry.jpg", "The entry"),
  ],
};
