import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/porch-addition-lansdale-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/porch-addition-lansdale-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/porch-addition-lansdale-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "porch-addition-lansdale-gemmi",
  title: "A Fireside Screened Porch and Addition — Lansdale",
  description:
    "Construction photography of a new screened porch with stone fireplace and a home addition with a grey-and-white kitchen in Lansdale, PA, built by Gemmi Construction and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-31",
      source: { system: "hdphotohub", siteId: 948407 },
    },
  ],

  locality: "Lansdale, PA",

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
    "OM Media photographed this Lansdale project for Gemmi Construction in May 2023.",
    "The photos show a screened porch with a stone fireplace and wicker seating, a kitchen with grey cabinetry and a dark island, tidy mudroom details and drone views of the new roofline and chimney.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Rear of the house with new screened porch among trees"),
    image("main", "02-photo-02.jpg", "Kitchen with grey cabinets, dark island and stainless fridge"),
    image("main", "03-photo-03.jpg", "Doorway with white trim and tiled floor"),
    image("main", "04-photo-04.jpg", "Grey cabinetry with built-in microwave"),
    image("main", "05-photo-05.jpg", "Laundry nook with stone-look tile"),
    image("main", "06-photo-06.jpg", "Screened porch with stone fireplace and wicker seating"),
    image("main", "07-photo-07.jpg", "Aerial view of the new roof over the addition"),
    image("main", "08-photo-08.jpg", "Aerial view of the chimney cap and roof"),
  ],
};
