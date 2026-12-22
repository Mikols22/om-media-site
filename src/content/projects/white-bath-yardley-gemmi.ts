import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/white-bath-yardley-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/white-bath-yardley-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/white-bath-yardley-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "white-bath-yardley-gemmi",
  title: "A Bright White Shiplap Bath — Yardley",
  description:
    "Photography of a renovated white bathroom in Yardley, PA, built by Gemmi Construction, with shiplap walls, a glass shower and nickel fittings, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2024",
      date: "2024-11-15",
      source: { system: "hdphotohub", siteId: 1841940 },
    },
  ],

  locality: "Yardley, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Yardley bath for Gemmi Construction in November 2024.",
    "The photos highlight shiplap walls, a frameless glass shower, white cabinetry, honed stone and hexagon tile, crisp millwork and black hardware.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White bathroom with a double vanity and a frameless glass shower"),
    image("main", "02-photo-02.jpg", "Glass shower beside a window with a small stool"),
    image("main", "03-photo-03.jpg", "Shower with glass panels and light stone tile"),
    image("main", "04-photo-04.jpg", "Close-up of a stone countertop against hexagon tile"),
    image("main", "05-photo-05.jpg", "Close-up of white crown molding and a shower head"),
    image("main", "06-photo-06.jpg", "Close-up of black cabinet pulls on white cabinetry"),
    image("main", "07-photo-07.jpg", "Tall white linen cabinet with a towel"),
    image("main", "08-photo-08.jpg", "Decorative wall clock on white shiplap"),
  ],
};
