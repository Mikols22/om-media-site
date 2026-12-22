import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/warm-modern-interior-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/warm-modern-interior-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/warm-modern-interior-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "warm-modern-interior-villanova",
  title: "A Warm Modern Interior — Villanova",
  description:
    "Interior design photography of a warm modern home in Villanova, PA, by Stephanie Kraus Designs, featuring oak, plaster and a moody dining room, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-02",
      source: { system: "hdphotohub", siteId: 1694117 },
    },
  ],

  locality: "Villanova, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stephanie Kraus Designs",
      role: "Interior Designer",
    },
  ],

  intro: [
    "OM Media photographed this Villanova interior for Stephanie Kraus Designs in October 2024.",
    "The photos show an oak kitchen with bar seating, an open living area, a dramatic navy room with a stone sink, a calm bedroom and a styled tabletop detail.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen with an oak island, bar stools and a blue-gray wall"),
    image("main", "02-photo-02.jpg", "Oak kitchen island with a faucet and pendant light"),
    image("main", "03-photo-03.jpg", "Open living area with a fireplace and wood beams"),
    image("main", "04-photo-04.jpg", "Navy powder room with a stone vessel sink and pendant"),
    image("main", "05-photo-05.jpg", "Bedroom with soft neutral bedding and a nightstand"),
    image("main", "06-photo-06.jpg", "Wood pepper mill and a dish of olives on a white board"),
  ],
};
