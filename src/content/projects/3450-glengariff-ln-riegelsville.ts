import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3450-glengariff-ln-riegelsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3450-glengariff-ln-riegelsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3450-glengariff-ln-riegelsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3450-glengariff-ln-riegelsville",
  title: "3450 Glengariff Ln, Riegelsville",
  description:
    "3450 Glengariff Ln in Riegelsville — listing photography for Petrina Unger, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-05",
      source: { system: "hdphotohub", siteId: 221795 },
    },
  ],

  address: "3450 Glengariff Ln, Riegelsville, PA",
  locality: "Riegelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Petrina Unger",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Petrina Unger's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3450 Glengariff Ln, Riegelsville — photo 1"),
    image("main", "02-photo-02.jpg", "3450 Glengariff Ln, Riegelsville — photo 2"),
    image("main", "03-photo-03.jpg", "3450 Glengariff Ln, Riegelsville — photo 3"),
    image("main", "04-photo-04.jpg", "3450 Glengariff Ln, Riegelsville — photo 4"),
    image("main", "05-photo-05.jpg", "3450 Glengariff Ln, Riegelsville — photo 5"),
    image("main", "06-photo-06.jpg", "3450 Glengariff Ln, Riegelsville — photo 6"),
    image("main", "07-photo-07.jpg", "3450 Glengariff Ln, Riegelsville — photo 7"),
    image("main", "08-photo-08.jpg", "3450 Glengariff Ln, Riegelsville — photo 8"),
  ],
};
