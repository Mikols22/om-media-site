import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/newtown-residence-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/newtown-residence-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/newtown-residence-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "newtown-residence-ford-3",
  title: "A Residence — Newtown",
  description:
    "Architectural photography of a renovated residence in Newtown, PA, designed by Ford 3 Architects, featuring a navy kitchen island, quartz counters and light-filled rooms. Photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-21",
      source: { system: "hdphotohub", siteId: 539792 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Architect",
    },
  ],

  intro: [
    "OM Media photographed this Ford 3 Architects residence in April 2022.",
    "The photos highlight a crisp white kitchen with a navy island and blue tile backsplash, built-in double wall ovens, a sunny breakfast nook and a new stone patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with a navy island, quartz counters and a blue tile backsplash"),
    image("main", "02-photo-02.jpg", "Kitchen view with white cabinetry and a window over the sink"),
    image("main", "03-photo-03.jpg", "Built-in double wall ovens and stainless refrigerator beside navy cabinets"),
    image("main", "04-photo-04.jpg", "Bright laundry area with white cabinets"),
    image("main", "05-photo-05.jpg", "Wall sconce against a white mosaic tile wall"),
    image("main", "06-photo-06.jpg", "Sunny nook with a window seat and wood floors"),
    image("main", "07-photo-07.jpg", "Stone patio with a low stone wall and green lawn"),
    image("main", "08-photo-08.jpg", "Drum chandelier with a blue-and-white patterned shade"),
  ],
};
