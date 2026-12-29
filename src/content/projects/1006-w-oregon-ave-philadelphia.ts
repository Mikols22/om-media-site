import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1006-w-oregon-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1006-w-oregon-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1006-w-oregon-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1006-w-oregon-ave-philadelphia",
  title: "1006 W Oregon Ave, Philadelphia",
  description:
    "Real estate photography of 1006 W Oregon Ave, a brick rowhome with wood floors, an updated kitchen and a rear deck in South Philadelphia, PA, listed by Juliana Martell. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-14",
      source: { system: "hdphotohub", siteId: 475316 },
    },
  ],

  address: "1006 W Oregon Ave, Philadelphia, PA",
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
    "OM Media photographed 1006 W Oregon Ave in February 2022.",
    "The photos show a brick facade, bright rooms with wood floors and rich red doors, a kitchen with black appliances and a deck overlooking the neighborhood.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome with a front garden and steps"),
    image("main", "02-photo-02.jpg", "Brick entry with a glass storm door"),
    image("main", "03-photo-03.jpg", "Empty living room with wood floors"),
    image("main", "04-photo-04.jpg", "Kitchen with black appliances and wood floors"),
    image("main", "05-photo-05.jpg", "Hallway with red wood doors"),
    image("main", "06-photo-06.jpg", "Bedroom with wood floors and a window"),
    image("main", "07-photo-07.jpg", "Rear deck with white railings overlooking rowhomes"),
    image("main", "08-photo-08.jpg", "Rear of the home with a deck"),
  ],
};
