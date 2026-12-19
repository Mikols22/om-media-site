import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/38-inverness-dr-delran";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/38-inverness-dr-delran/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/38-inverness-dr-delran.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "38-inverness-dr-delran",
  title: "38 Inverness Dr, Delran",
  description:
    "A colonial in Delran with an updated kitchen, a fireplace, a finished lower level and a patio.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-12-13",
      source: { system: "hdphotohub", siteId: 1230729 },
    },
  ],

  address: "38 Inverness Dr, Delran, NJ",
  locality: "Delran, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house with new floors, a white kitchen and a finished lower level, shown bright and lived-in.",
  ],

  images: [
    image("main", "01-front.jpg", "The house in winter"),
    image("main", "02-living-room.jpg", "The living room and fireplace"),
    image("main", "03-dining.jpg", "The dining area"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-lower-level.jpg", "The finished lower level"),
    image("main", "07-patio.jpg", "The patio"),
    image("main", "08-rear.jpg", "The back of the house"),
  ],
};
