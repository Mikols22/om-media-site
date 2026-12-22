import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/navy-kitchen-lambertville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/navy-kitchen-lambertville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/navy-kitchen-lambertville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "navy-kitchen-lambertville",
  title: "A Crisp Navy-and-White Kitchen — Lambertville",
  description:
    "Interior photography of a navy and white kitchen in Lambertville, NJ, with open shelving, a large range and a breakfast bar, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-13",
      source: { system: "hdphotohub", siteId: 1526328 },
    },
  ],

  locality: "Lambertville, NJ",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Lambertville kitchen in June 2024.",
    "The photos show navy lower cabinets with white uppers, open shelving, a stainless range, wood floors and a breakfast bar with stools.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Navy and white kitchen with a stainless range and wood floors"),
    image("main", "02-photo-02.jpg", "Kitchen with a navy island and bar stools"),
    image("main", "03-photo-03.jpg", "Breakfast bar with stools beside navy cabinetry"),
    image("main", "04-photo-04.jpg", "Navy island with a white countertop and stools"),
    image("main", "05-photo-05.jpg", "Kitchen corner with open shelving and navy cabinets"),
    image("main", "06-photo-06.jpg", "Kitchen with navy lower cabinets and a stainless range"),
  ],
};
