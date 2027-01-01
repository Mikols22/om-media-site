import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-jamison-june-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-jamison-june-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-jamison-june-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-jamison-june-2021",
  title: "A Classic Colonial with a Stone Fireplace — Jamison",
  description:
    "Photography of a classic colonial home with a stone fireplace, knotty-pine family room and wooded lot in Jamison, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-16",
      source: { system: "hdphotohub", siteId: 296444 },
    },
  ],

  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Jamison home in June 2021.",
    "Aerial views of the leafy lot, a knotty-pine family room, a fitness room and a living room anchored by a stone fireplace stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Overhead aerial of the home on a green lot in a leafy neighbourhood"),
    image("main", "02-photo-02.jpg", "White siding and side entry beside a landscaped path"),
    image("main", "03-photo-03.jpg", "Aerial of the home tucked among mature trees"),
    image("main", "04-photo-04.jpg", "Family room with knotty-pine panelling and leather sofas"),
    image("main", "05-photo-05.jpg", "Lower-level room with a home gym and kitchenette"),
    image("main", "06-photo-06.jpg", "Bathroom with a light vanity and a patterned shower curtain"),
    image("main", "07-photo-07.jpg", "Living room with hardwood floors, a sofa and a piano"),
    image("main", "08-photo-08.jpg", "Stone fireplace with a wood mantel and white built-in cabinets"),
  ],
};
