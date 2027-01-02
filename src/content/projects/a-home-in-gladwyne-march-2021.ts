import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-gladwyne-march-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-gladwyne-march-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-gladwyne-march-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-gladwyne-march-2021",
  title: "A Stately Colonial Estate — Gladwyne",
  description:
    "Photography of a stately colonial estate with a circular drive, bluestone patio and lit entrance gates in Gladwyne, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-30",
      source: { system: "hdphotohub", siteId: 227286 },
    },
  ],

  locality: "Gladwyne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Gladwyne estate in March 2021.",
    "The photos show a sweeping lawn and circular drive, a fireplace living room with built-ins, a home theatre and a twilight view of the gated entrance.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a circular driveway and expansive front lawn"),
    image("main", "02-photo-02.jpg", "Bluestone patio beside the house with open glass doors"),
    image("main", "03-photo-03.jpg", "White built-in shelving with decorative pieces"),
    image("main", "04-photo-04.jpg", "Living room with a fireplace, built-in bookcases and blue armchairs"),
    image("main", "05-photo-05.jpg", "Home theatre with a projector, screen and reclining sofa"),
    image("main", "06-photo-06.jpg", "Bright room with built-in white desks and cabinetry under dormer windows"),
    image("main", "07-photo-07.jpg", "Rear view of the home across a wide green lawn"),
    image("main", "08-photo-08.jpg", "Lit stone gateposts at the driveway entrance at twilight"),
  ],
};
