import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3385-woodbridge-cir-bethlehem";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3385-woodbridge-cir-bethlehem/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3385-woodbridge-cir-bethlehem.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3385-woodbridge-cir-bethlehem",
  title: "3385 Woodbridge Cir, Bethlehem",
  description:
    "Real estate photography of 3385 Woodbridge Cir, a contemporary wood-sided home with a green kitchen and a garden setting in Bethlehem, PA, listed by Petrina Unger and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-24",
      source: { system: "hdphotohub", siteId: 1015607 },
    },
  ],

  address: "3385 Woodbridge Cir, Bethlehem, PA",
  locality: "Bethlehem, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Petrina Unger",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Bethlehem listing in June 2023.",
    "The photos show a contemporary home with landscaped beds, a sunken living room with a black fireplace wall, a green-cabinet kitchen, a modern bath with gold accents and aerial views of the wooded lot.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Wood-sided contemporary home with landscaped garden"),
    image("main", "02-photo-02.jpg", "Open-plan interior seen from above"),
    image("main", "03-photo-03.jpg", "Kitchen with green cabinets and stainless fridge"),
    image("main", "04-photo-04.jpg", "Bright living area with windows and wood floors"),
    image("main", "05-photo-05.jpg", "Living room with black fireplace wall and orange chair"),
    image("main", "06-photo-06.jpg", "Bathroom with double vanity and round mirrors"),
    image("main", "07-photo-07.jpg", "Home on a wooded lot with brick patio"),
    image("main", "08-photo-08.jpg", "Aerial view of the house among trees"),
  ],
};
