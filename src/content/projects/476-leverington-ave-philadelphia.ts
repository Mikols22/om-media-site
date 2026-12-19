import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/476-leverington-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/476-leverington-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/476-leverington-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "476-leverington-ave-philadelphia",
  title: "476 Leverington Ave, Philadelphia",
  description:
    "A newer house in Roxborough with a front porch, an open kitchen and dining floor, a roof deck and a deep back yard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-08-20",
      source: { system: "hdphotohub", siteId: 343684 },
    },
  ],

  address: "476 Leverington Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A newly built house on a tree-lined street: a covered front porch, an open plan with a big white kitchen island, bedrooms upstairs, a finished lower level, a roof deck and a rare deep yard.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its porch"),
    image("main", "02-porch.jpg", "The front porch"),
    image("main", "03-living-room.jpg", "The living room"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-lower-level.jpg", "The lower-level family room"),
    image("main", "08-roof-deck.jpg", "The roof deck"),
    image("main", "09-rear.jpg", "The house from the yard"),
    image("main", "10-yard.jpg", "The yard"),
  ],
};
