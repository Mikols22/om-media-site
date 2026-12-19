import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/114-devonshire-way-sellersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/114-devonshire-way-sellersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/114-devonshire-way-sellersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "114-devonshire-way-sellersville",
  title: "114 Devonshire Way, Sellersville",
  description:
    "114 Devonshire Way in Sellersville — listing photography for Caryn Black, October 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-04",
      source: { system: "hdphotohub", siteId: 380791 },
    },
  ],

  address: "114 Devonshire Way, Sellersville, PA",
  locality: "Sellersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Caryn Black's listing in October 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "114 Devonshire Way, Sellersville — photo 1"),
    image("main", "02-photo-02.jpg", "114 Devonshire Way, Sellersville — photo 2"),
    image("main", "03-photo-03.jpg", "114 Devonshire Way, Sellersville — photo 3"),
    image("main", "04-photo-04.jpg", "114 Devonshire Way, Sellersville — photo 4"),
    image("main", "05-photo-05.jpg", "114 Devonshire Way, Sellersville — photo 5"),
    image("main", "06-photo-06.jpg", "114 Devonshire Way, Sellersville — photo 6"),
    image("main", "07-photo-07.jpg", "114 Devonshire Way, Sellersville — photo 7"),
    image("main", "08-photo-08.jpg", "114 Devonshire Way, Sellersville — photo 8"),
  ],
};
