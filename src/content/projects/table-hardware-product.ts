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
    "Product photography of stainless steel table base hardware, shot on white in OM Media’s Doylestown studio.",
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
    "OM Media photographed this table hardware for its manufacturer in January 2026.",
    "Clean, evenly lit studio frames show the finish and engineering of each piece for catalogue and web use.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stainless steel table base hub on white"),
    image("main", "02-photo-02.jpg", "Radial steel table base from above"),
    image("main", "03-photo-03.jpg", "Steel table leg and mount detail"),
  ],
};
