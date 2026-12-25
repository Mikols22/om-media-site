import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9500-wheelpump-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9500-wheelpump-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9500-wheelpump-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9500-wheelpump-ln-philadelphia",
  title: "9500 Wheelpump Ln, Philadelphia",
  description:
    "Real estate photography of 9500 Wheelpump Ln, a stone Tudor with a library, leaded-glass windows and a spiral stair in Philadelphia, PA, listed by Valerie Patterson and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-08",
      source: { system: "hdphotohub", siteId: 999333 },
    },
  ],

  address: "9500 Wheelpump Ln, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in June 2023.",
    "The photos show a fieldstone Tudor with a tall chimney and slate roof, lush gardens, a library with floor-to-ceiling bookshelves and fireplace, leaded-glass casement windows and a spiralling iron stair.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Fieldstone Tudor façade with arched door"),
    image("main", "02-photo-02.jpg", "Garden bench beneath tall trees"),
    image("main", "03-photo-03.jpg", "Stone Tudor with tall chimney and steep roof"),
    image("main", "04-photo-04.jpg", "Library with built-in bookshelves and fireplace"),
    image("main", "05-photo-05.jpg", "Leaded-glass casement windows"),
    image("main", "06-photo-06.jpg", "White room with black-framed windows"),
    image("main", "07-photo-07.jpg", "Tiled bathroom with window"),
    image("main", "08-photo-08.jpg", "Spiral staircase with iron railing"),
  ],
};
