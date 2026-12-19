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
    "Studio product photography of handmade wooden Christmas trees on white.",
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
    "Clean, shadow-free product shots for an online shop — each tree photographed front-on and in detail.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Product Photography — Handmade Christmas Trees — photo 1"),
    image("main", "02-photo-02.jpg", "Product Photography — Handmade Christmas Trees — photo 2"),
    image("main", "03-photo-03.jpg", "Product Photography — Handmade Christmas Trees — photo 3"),
    image("main", "04-photo-04.jpg", "Product Photography — Handmade Christmas Trees — photo 4"),
    image("main", "05-photo-05.jpg", "Product Photography — Handmade Christmas Trees — photo 5"),
    image("main", "06-photo-06.jpg", "Product Photography — Handmade Christmas Trees — photo 6"),
  ],
};
