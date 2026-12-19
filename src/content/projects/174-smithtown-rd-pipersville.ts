import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/174-smithtown-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/174-smithtown-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/174-smithtown-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "174-smithtown-rd-pipersville",
  title: "174 Smithtown Rd, Pipersville",
  description:
    "A colonial on open acreage in Pipersville — a pond, a barn, rolling lawns, and a family room with a stone fireplace.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-09-04",
      source: { system: "hdphotohub", siteId: 2492293 },
    },
  ],

  address: "174 Smithtown Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Tina Kennedy",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A property sold on its land: striped lawns, a pond, an outbuilding and views across the Bucks County farmland, all clearest from the air. Inside, the family room, sunroom and kitchen open to the views.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The house and its fields from the air"),
    image("main", "02-front.jpg", "The house across its lawn"),
    image("main", "03-porch.jpg", "The stone front porch"),
    image("main", "04-rear.jpg", "The back of the house and patio"),
    image("main", "05-pond.jpg", "The pond"),
    image("main", "06-land.jpg", "The house in the surrounding farmland"),
    image("main", "07-dining.jpg", "The dining room"),
    image("main", "08-kitchen.jpg", "The kitchen"),
    image("main", "09-family-room.jpg", "The family room and stone fireplace"),
    image("main", "10-sunroom.jpg", "The sunroom"),
  ],
};
