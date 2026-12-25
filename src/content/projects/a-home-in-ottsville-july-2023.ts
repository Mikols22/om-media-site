import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-ottsville-july-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-ottsville-july-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-ottsville-july-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-ottsville-july-2023",
  title: "A Versatile Commercial Property — Ottsville",
  description:
    "Aerial and interior photography of a commercial property with open flex space and drive-in garage bays set in the countryside of Ottsville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-13",
      source: { system: "hdphotohub", siteId: 1043092 },
    },
  ],

  locality: "Ottsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Ottsville property in July 2023.",
    "The drone views place it among rolling farmland, while the interiors show a bright window-lined room, clean utility spaces and garage bays with roll-up doors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the property among rolling green farmland"),
    image("main", "02-photo-02.jpg", "Aerial view of the buildings, parking area and road"),
    image("main", "03-photo-03.jpg", "Open room with drop ceiling and a wall of windows"),
    image("main", "04-photo-04.jpg", "Entry door and hallway with utility panel"),
    image("main", "05-photo-05.jpg", "Garage bay with white walls and roll-up door"),
    image("main", "06-photo-06.jpg", "Large garage interior with overhead doors open"),
    image("main", "07-photo-07.jpg", "Single-storey building with lawn beside the road"),
    image("main", "08-photo-08.jpg", "Brick garage building with three dark roll-up doors"),
  ],
};
