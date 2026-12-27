import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-cherry-hill-january-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-cherry-hill-january-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-cherry-hill-january-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-cherry-hill-january-2023",
  title: "A Classic Brick Cape Cod — Cherry Hill",
  description:
    "Real estate photography of a red-brick Cape Cod with dormers, a finished lower level and a rear deck in Cherry Hill, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-21",
      source: { system: "hdphotohub", siteId: 839459 },
    },
  ],

  locality: "Cherry Hill, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Cherry Hill, NJ home in January 2023.",
    "Highlights include a red-brick facade with three dormers, a white kitchen, a home office, a walk-in closet and a spacious finished lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick Cape Cod with three dormers and a brick front walk"),
    image("main", "02-photo-02.jpg", "Living room with a grey sofa, patterned rug and hardwood floors"),
    image("main", "03-photo-03.jpg", "White kitchen with stainless appliances and a round white table"),
    image("main", "04-photo-04.jpg", "Home office with a glass desk and window shades"),
    image("main", "05-photo-05.jpg", "Upstairs hallway with white railing and a closet"),
    image("main", "06-photo-06.jpg", "Walk-in closet with shelves of folded sweaters and hanging clothes"),
    image("main", "07-photo-07.jpg", "Finished lower level with grey flooring and a large rug"),
    image("main", "08-photo-08.jpg", "Rear of the brick home with a white deck over the lawn"),
  ],
};
