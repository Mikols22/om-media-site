import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-may-2021-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-may-2021-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-may-2021-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-may-2021-2",
  title: "A Bright, Flexible Office Space — Doylestown",
  description:
    "Photography of a blue-and-white commercial building with open, light-filled office and studio rooms in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-05",
      source: { system: "hdphotohub", siteId: 280949 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown commercial space in May 2021.",
    "A crisp blue-and-white exterior with parking, large open rooms with drop ceilings, a hardwood-floored studio and built-in storage stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Blue-and-white commercial building with a parking lot"),
    image("main", "02-photo-02.jpg", "Large open room with carpet and windows"),
    image("main", "03-photo-03.jpg", "Open office space with drop ceiling lights"),
    image("main", "04-photo-04.jpg", "Room with built-in shelving and a desk counter"),
    image("main", "05-photo-05.jpg", "Bright studio room with hardwood floors"),
    image("main", "06-photo-06.jpg", "Open room with a long wall of windows"),
    image("main", "07-photo-07.jpg", "Storage room with wood shelving"),
    image("main", "08-photo-08.jpg", "Hallway connecting carpeted rooms"),
  ],
};
