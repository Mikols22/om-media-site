import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-laundry-newtown-kate-lee";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-laundry-newtown-kate-lee/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-laundry-newtown-kate-lee.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-laundry-newtown-kate-lee",
  title: "A Kitchen and Laundry — Newtown",
  description:
    "Interior design photography of a white kitchen, laundry room and den in Newtown, PA, designed by Kate Lee Designs and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-18",
      source: { system: "hdphotohub", siteId: 1071981 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kate Lee",
      role: "Interior Designer",
      company: "Kate Lee Designs",
    },
  ],

  intro: [
    "OM Media photographed this Newtown project for Kate Lee Designs in September 2023.",
    "The photos show a white kitchen with a natural-wood island, a laundry room with oak cabinets, a den with a white sectional and patterned pillows, brushed-gold faucets on marble and a built-in white bar.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with a natural-wood island and bar stools"),
    image("main", "02-photo-02.jpg", "Kitchen counter with a plant and white cabinets"),
    image("main", "03-photo-03.jpg", "Laundry room with oak cabinets and front-loading machines"),
    image("main", "04-photo-04.jpg", "Den with a white sectional, patterned pillows and open shelving"),
    image("main", "05-photo-05.jpg", "Brushed-gold faucet on a marble counter"),
    image("main", "06-photo-06.jpg", "Grey console cabinet beneath a framed green artwork"),
    image("main", "07-photo-07.jpg", "Built-in white bar with open shelves"),
    image("main", "08-photo-08.jpg", "White vase of greenery on a marble counter"),
  ],
};
