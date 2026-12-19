import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1010-river-rd-ewing-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1010-river-rd-ewing-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1010-river-rd-ewing-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1010-river-rd-ewing-township",
  title: "1010 River Rd, Ewing Township",
  description:
    "A Cape Cod in Ewing on a wooded lot — a living room with a fireplace and a beamed great room with a stone hearth.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-05-03",
      source: { system: "hdphotohub", siteId: 261890 },
    },
  ],

  address: "1010 River Rd, Ewing Township, NJ",
  locality: "Ewing Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A classic Cape on a deep, wooded lot near the river, with a cosy living room, a sunny dining room and a big timber-ceilinged room with a stone fireplace off the back.",
  ],

  images: [
    image("main", "01-front.jpg", "The Cape on its lawn"),
    image("main", "02-living-room.jpg", "The living room and fireplace"),
    image("main", "03-great-room.jpg", "The beamed music room"),
    image("main", "04-fireplace.jpg", "The music room's stone fireplace"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-bedroom.jpg", "A bedroom"),
    image("main", "08-woods.jpg", "The woods behind the house"),
  ],
};
