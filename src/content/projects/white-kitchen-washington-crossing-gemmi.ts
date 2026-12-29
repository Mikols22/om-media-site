import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/white-kitchen-washington-crossing-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/white-kitchen-washington-crossing-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/white-kitchen-washington-crossing-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "white-kitchen-washington-crossing-gemmi",
  title: "A White Kitchen — Washington Crossing",
  description:
    "Interior photography of a renovated white kitchen with a dark island, a brick fireplace and a new staircase in Washington Crossing, PA, built by Gemmi Construction. Photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-16",
      source: { system: "hdphotohub", siteId: 509671 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Gemmi Construction renovation in March 2022.",
    "The photos show white shaker cabinetry with subway tile, a black island with a quartz top, a brick fireplace with a timber mantel and a bright breakfast area.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Timber mantel shelf above a brick fireplace"),
    image("main", "02-photo-02.jpg", "White farmhouse sink below a window"),
    image("main", "03-photo-03.jpg", "Wood-trimmed cabinet beside white subway tile"),
    image("main", "04-photo-04.jpg", "White cabinetry with a glass-front upper"),
    image("main", "05-photo-05.jpg", "Fireplace and living area seen from the hallway"),
    image("main", "06-photo-06.jpg", "Living room with a brick fireplace, round mirror and plantation shutters"),
    image("main", "07-photo-07.jpg", "White kitchen with a dark island, pendant lights and stainless range"),
    image("main", "08-photo-08.jpg", "Kitchen island with a quartz top beside the breakfast table"),
  ],
};
