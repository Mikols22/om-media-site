import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1-dairy-farm-ln-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1-dairy-farm-ln-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1-dairy-farm-ln-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1-dairy-farm-ln-lambertville",
  title: "1 Dairy Farm Ln, Lambertville",
  description:
    "A colonial on open land in Lambertville with a long drive, a two-storey foyer, a stone-fireplace family room, a deck and a pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-04-13",
      source: { system: "hdphotohub", siteId: 929229 },
    },
  ],

  address: "1 Dairy Farm Ln, Lambertville, NJ",
  locality: "Lambertville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Octavia Clark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house set back on a long drive with open land around it. Inside: a two-storey foyer, a family room around a stone fireplace, a cherry kitchen. Outside: a deck and a pool overlooking the fields.",
  ],

  images: [
    image("main", "01-front.jpg", "The house across its lawn"),
    image("main", "02-drive.jpg", "The long drive"),
    image("main", "03-foyer.jpg", "The two-storey foyer"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-family-room.jpg", "The family room and stone fireplace"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-deck.jpg", "The deck"),
    image("main", "10-pool.jpg", "The pool"),
  ],
};
