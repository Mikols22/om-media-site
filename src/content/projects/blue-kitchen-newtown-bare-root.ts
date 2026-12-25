import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/blue-kitchen-newtown-bare-root";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/blue-kitchen-newtown-bare-root/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/blue-kitchen-newtown-bare-root.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "blue-kitchen-newtown-bare-root",
  title: "A Soft-Blue Kitchen with a Walnut Island — Newtown",
  description:
    "Interior design photography of a soft-blue kitchen with a walnut island, brass lighting and a breakfast nook in Newtown, PA, designed by Bare Root Designs and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-11",
      source: { system: "hdphotohub", siteId: 938166 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Designs",
    },
  ],

  intro: [
    "OM Media photographed this Newtown kitchen for Bare Root Designs in May 2023.",
    "The photos show pale-blue cabinetry, a warm walnut island, brass pendants, a breakfast table by the windows and thoughtful built-in details.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with soft-blue cabinets and walnut island"),
    image("main", "02-photo-02.jpg", "Breakfast table with black hutch and pendant light"),
    image("main", "03-photo-03.jpg", "Walnut island under brass pendants"),
    image("main", "04-photo-04.jpg", "Island with counter stools and blue cabinetry"),
    image("main", "05-photo-05.jpg", "Arched doorway into the kitchen"),
    image("main", "06-photo-06.jpg", "Breakfast nook with round table by windows"),
    image("main", "07-photo-07.jpg", "Close-up of drawers with brass pulls"),
    image("main", "08-photo-08.jpg", "Kitchen corner with oranges and shelving"),
  ],
};
