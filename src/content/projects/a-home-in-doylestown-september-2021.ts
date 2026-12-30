import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-september-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-september-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-september-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-september-2021",
  title: "A Bright Office Suite in Downtown Doylestown",
  description:
    "Photography of a bright office suite in a brick building in downtown Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-30",
      source: { system: "hdphotohub", siteId: 385741 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this downtown Doylestown office suite in September 2021. The photos show the brick building on a busy corner of the historic town centre and its fresh interiors with hardwood floors, navy carpet and big windows over the street.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Downtown Doylestown corner with brick buildings and a traffic light"),
    image("main", "02-photo-02.jpg", "Red-brick building along the street"),
    image("main", "03-photo-03.jpg", "Office with hardwood floors and white walls"),
    image("main", "04-photo-04.jpg", "Glass storefront entrance looking out to the street"),
    image("main", "05-photo-05.jpg", "Office room with navy carpet"),
    image("main", "06-photo-06.jpg", "Office with navy carpet and windows over the street"),
    image("main", "07-photo-07.jpg", "Corner office with a row of windows"),
    image("main", "08-photo-08.jpg", "Office suite with navy carpet and a restroom"),
  ],
};
