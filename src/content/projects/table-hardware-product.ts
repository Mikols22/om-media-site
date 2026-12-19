import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/table-hardware-product";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/table-hardware-product/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/table-hardware-product.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "table-hardware-product",
  title: "Product Photography — Table Hardware",
  description:
    "Studio product photography of steel table hardware and kits, shot on white.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2026",
      date: "2026-01-13",
      source: { system: "hdphotohub", siteId: 2727075 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Product photography"],


  intro: [
    "Technical product shots for a hardware maker: each component isolated on white for the catalogue and web store.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Product Photography — Table Hardware — photo 1"),
    image("main", "02-photo-02.jpg", "Product Photography — Table Hardware — photo 2"),
    image("main", "03-photo-03.jpg", "Product Photography — Table Hardware — photo 3"),
  ],
};
