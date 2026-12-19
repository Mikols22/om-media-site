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
      label: "March 2022",
      date: "2022-03-15",
      source: { system: "hdphotohub", siteId: 497778 },
    },
    {
      id: "s343684",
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
    image("main", "01-photo-01.jpg", "476 Leverington Ave, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "476 Leverington Ave, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "476 Leverington Ave, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "476 Leverington Ave, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "476 Leverington Ave, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "476 Leverington Ave, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "476 Leverington Ave, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "476 Leverington Ave, Philadelphia — photo 8"),
    image("s343684", "01-front.jpg", "The house and its porch"),
    image("s343684", "02-porch.jpg", "The front porch"),
    image("s343684", "03-living-room.jpg", "The living room"),
    image("s343684", "04-dining.jpg", "The dining area"),
    image("s343684", "05-kitchen.jpg", "The kitchen"),
    image("s343684", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("s343684", "07-lower-level.jpg", "The lower-level family room"),
    image("s343684", "08-roof-deck.jpg", "The roof deck"),
    image("s343684", "09-rear.jpg", "The house from the yard"),
    image("s343684", "10-yard.jpg", "The yard"),
  ],
};
