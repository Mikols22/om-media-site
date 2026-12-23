import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/copper-hood-kitchen-devon-village-handcrafted";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/copper-hood-kitchen-devon-village-handcrafted/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/copper-hood-kitchen-devon-village-handcrafted.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "copper-hood-kitchen-devon-village-handcrafted",
  title: "A Copper-Hood Kitchen — Devon",
  description:
    "Interior photography of a kitchen with a copper range hood and walnut bar cabinet in Devon, PA, by Village Handcrafted Cabinetry, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2024",
      date: "2024-01-22",
      source: { system: "hdphotohub", siteId: 1275752 },
    },
  ],

  locality: "Devon, PA",

  industries: ["interior-design", "commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Village Handcrafted Cabinetry",
      role: "Cabinetmaker",
    },
  ],

  intro: [
    "OM Media photographed this Village Handcrafted Cabinetry kitchen in January 2024.",
    "The photos show a hammered copper hood above a professional range, crisp white cabinetry, a large island, a warm walnut bar cabinet with glass doors and a sunny breakfast area.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with a copper hood and wood floors"),
    image("main", "02-photo-02.jpg", "Copper hood above a professional range"),
    image("main", "03-photo-03.jpg", "Copper hood framed by white cabinetry"),
    image("main", "04-photo-04.jpg", "Close-up of a walnut drawer"),
    image("main", "05-photo-05.jpg", "White island with a window view"),
    image("main", "06-photo-06.jpg", "Walnut bar cabinet with glass doors"),
    image("main", "07-photo-07.jpg", "Breakfast area with a chandelier beside the walnut cabinet"),
    image("main", "08-photo-08.jpg", "Built-in refrigerator with white panels"),
  ],
};
