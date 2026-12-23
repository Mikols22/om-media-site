import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/chefs-kitchen-doylestown-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/chefs-kitchen-doylestown-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/chefs-kitchen-doylestown-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "chefs-kitchen-doylestown-zaveta",
  title: "A Chef's Kitchen — Doylestown",
  description:
    "Interior photography of a white chef's kitchen in Doylestown, PA, built by Zaveta Custom Homes and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-01",
      source: { system: "hdphotohub", siteId: 1336695 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Zaveta Custom Homes kitchen in March 2024.",
    "The photos show crisp white cabinetry with glass-front uppers, a large island with seating, warm wood floors, a professional range, a built-in beverage station and a farmhouse sink beneath a window.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White chef's kitchen with a large island and wood floors"),
    image("main", "02-photo-02.jpg", "Kitchen island with seating beneath pendant lights"),
    image("main", "03-photo-03.jpg", "Breakfast table and island with glass-front cabinets beyond"),
    image("main", "04-photo-04.jpg", "Professional range set into white cabinetry"),
    image("main", "05-photo-05.jpg", "Built-in beverage station with a wine fridge"),
    image("main", "06-photo-06.jpg", "Wood-topped island beside white cabinetry"),
    image("main", "07-photo-07.jpg", "Farmhouse sink beneath a window with a pendant light"),
    image("main", "08-photo-08.jpg", "White cabinetry with a black faucet and brass pendant"),
  ],
};
