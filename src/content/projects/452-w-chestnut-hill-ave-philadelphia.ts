import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/452-w-chestnut-hill-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/452-w-chestnut-hill-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/452-w-chestnut-hill-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "452-w-chestnut-hill-ave-philadelphia",
  title: "452 W Chestnut Hill Ave, Philadelphia",
  description:
    "A stone house in Chestnut Hill shot at dusk — a glass conservatory, a sunken pool and a curving stair under old timber beams.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-10-02",
      source: { system: "hdphotohub", siteId: 2568736 },
    },
  ],

  address: "452 W Chestnut Hill Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Twilight photography", "Interior photography"],

  credits: [
    {
      name: "Rob Lamb and Associates",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Chestnut Hill stone at twilight is about as good as house photography gets, so the exteriors are taken in that window with the lamps on inside: the front with its dormers, the courtyard and garage, and the back where a terrace opens out of the house under a glass-roofed conservatory.",
    "Inside, the rooms are bright and mostly empty, so the frames lean on what the house was built with — the curved stair seen straight up the well, the beams in the hall, the fireplaces, and a panelled lower level with its own bar.",
  ],

  images: [
    image("main", "01-front-twilight.jpg", "The stone front at twilight, every window lit"),
    image("main", "02-courtyard.jpg", "The courtyard and garage at dusk"),
    image("main", "03-terrace.jpg", "A dining terrace at dusk beside the open door"),
    image("main", "04-conservatory.jpg", "The glass conservatory against the stone"),
    image("main", "05-pool.jpg", "The pool and pool house in the garden"),
    image("main", "06-gable.jpg", "The stone gable and chimney"),
    image("main", "07-living-room.jpg", "Living room with a fireplace and French doors"),
    image("main", "08-family-room.jpg", "A family room around the fireplace"),
    image("main", "09-hall.jpg", "The hall under timber beams beside the stair"),
    image("main", "10-stair-well.jpg", "Looking up the curving stair"),
    image("main", "11-kitchen.jpg", "The kitchen and breakfast bar"),
    image("main", "12-lower-level.jpg", "The panelled lower level and its bar"),
  ],
};
