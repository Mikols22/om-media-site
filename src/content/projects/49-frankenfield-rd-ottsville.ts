import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/49-frankenfield-rd-ottsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/49-frankenfield-rd-ottsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/49-frankenfield-rd-ottsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "49-frankenfield-rd-ottsville",
  title: "49 Frankenfield Rd, Ottsville",
  description:
    "Real estate photography of 49 Frankenfield Rd, a stone farmhouse with a large equipment barn and open acreage in Ottsville, PA, listed by Cary Simons.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-14",
      source: { system: "hdphotohub", siteId: 282996 },
    },
  ],

  address: "49 Frankenfield Rd, Ottsville, PA",
  locality: "Ottsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 49 Frankenfield Rd in Ottsville in June 2021.",
    "A stone-and-stucco farmhouse, a spacious pole barn, open fields and a landscaped lawn under a mature shade tree stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone and stucco farmhouse with a path across the front lawn"),
    image("main", "02-photo-02.jpg", "Living room with built-in shelving and a large picture window"),
    image("main", "03-photo-03.jpg", "Bedroom with hardwood floors, a yellow bedspread and a dark dresser"),
    image("main", "04-photo-04.jpg", "Interior of a large pole barn with tractors and equipment"),
    image("main", "05-photo-05.jpg", "Open field with a large barn under a blue sky"),
    image("main", "06-photo-06.jpg", "Sitting area with a grey sofa and hardwood floors"),
    image("main", "07-photo-07.jpg", "Walk-in closet with white shelving"),
    image("main", "08-photo-08.jpg", "Landscaped lawn beneath a mature shade tree with a red barn beyond"),
  ],
};
