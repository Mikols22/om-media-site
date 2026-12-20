import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/christmas-trees-product";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/christmas-trees-product/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/christmas-trees-product.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "christmas-trees-product",
  title: "Product Photography — Handmade Christmas Trees",
  description:
    "Product photography of handmade paper Christmas trees on white, shot in OM Media’s Doylestown studio.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2025",
      date: "2025-11-07",
      source: { system: "hdphotohub", siteId: 2645475 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Product photography"],


  intro: [
    "OM Media photographed this collection of handmade Christmas trees in November 2025.",
    "Clean white-background frames show the folded layers and natural bases for online sales.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Handmade paper Christmas tree on white"),
    image("main", "02-photo-02.jpg", "Small folded paper tree on a wood base"),
    image("main", "03-photo-03.jpg", "Paper tree on a black-trimmed base"),
    image("main", "04-photo-04.jpg", "Large handmade tree on a wood base"),
    image("main", "05-photo-05.jpg", "Tree on a square wood base"),
    image("main", "06-photo-06.jpg", "Folded paper tree with a natural base"),
  ],
};
