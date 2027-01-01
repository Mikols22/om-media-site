import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-newtown-april-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-newtown-april-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-newtown-april-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-newtown-april-2021",
  title: "An Estate Home with a Pool and Panelled Library — Newtown",
  description:
    "Photography of a grand estate home with a circular drive, wood-panelled library and inground pool in Newtown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-27",
      source: { system: "hdphotohub", siteId: 246630 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Newtown home in April 2021.",
    "A circular drive around a flower bed, a richly panelled library with a coffered ceiling, a kitchen with a copper hood and a lit pool at twilight stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Estate home with a circular drive and flower garden"),
    image("main", "02-photo-02.jpg", "Library with wood panelling, coffered ceiling and fireplace"),
    image("main", "03-photo-03.jpg", "Kitchen with a copper range hood and cream cabinets"),
    image("main", "04-photo-04.jpg", "Primary bath with a jetted tub and chandelier"),
    image("main", "05-photo-05.jpg", "Bedroom with blue walls and a wood bed"),
    image("main", "06-photo-06.jpg", "Kitchen sink beneath a window valance"),
    image("main", "07-photo-07.jpg", "Inground pool with a gazebo behind the home"),
    image("main", "08-photo-08.jpg", "Home and pool lit at twilight"),
  ],
};
