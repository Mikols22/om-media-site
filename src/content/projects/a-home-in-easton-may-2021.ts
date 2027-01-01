import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-easton-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-easton-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-easton-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-easton-may-2021",
  title: "A Classic Home with a Pergola Porch — Easton",
  description:
    "Photography of a classic white home with a columned pergola porch, curved staircase and wooded hillside grounds in Easton, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-19",
      source: { system: "hdphotohub", siteId: 265662 },
    },
  ],

  locality: "Easton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Easton home in May 2021.",
    "A columned pergola porch, a curving wood staircase, stone steps up a green hillside and lush woodland views stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home framed by mature trees and gardens"),
    image("main", "02-photo-02.jpg", "Kitchen with white cabinets and whimsical wall art"),
    image("main", "03-photo-03.jpg", "Wooded view through lush green trees"),
    image("main", "04-photo-04.jpg", "Upstairs hallway with a curved wood railing"),
    image("main", "05-photo-05.jpg", "Columned pergola porch surrounded by greenery"),
    image("main", "06-photo-06.jpg", "Stone steps rising up the lawn to the house"),
    image("main", "07-photo-07.jpg", "Home above a sloping green hillside"),
    image("main", "08-photo-08.jpg", "Bright room with hardwood floors and radiators under the windows"),
  ],
};
