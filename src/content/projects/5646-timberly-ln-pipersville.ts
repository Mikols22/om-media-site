import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5646-timberly-ln-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5646-timberly-ln-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5646-timberly-ln-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5646-timberly-ln-pipersville",
  title: "5646 Timberly Ln, Pipersville",
  description:
    "5646 Timberly Ln in Pipersville — listing photography for Stacy Hilman, August 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-28",
      source: { system: "hdphotohub", siteId: 1665349 },
    },
  ],

  address: "5646 Timberly Ln, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Stacy Hilman's listing in August 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "5646 Timberly Ln, Pipersville — photo 1"),
    image("main", "02-photo-02.jpg", "5646 Timberly Ln, Pipersville — photo 2"),
    image("main", "03-photo-03.jpg", "5646 Timberly Ln, Pipersville — photo 3"),
    image("main", "04-photo-04.jpg", "5646 Timberly Ln, Pipersville — photo 4"),
    image("main", "05-photo-05.jpg", "5646 Timberly Ln, Pipersville — photo 5"),
    image("main", "06-photo-06.jpg", "5646 Timberly Ln, Pipersville — photo 6"),
    image("main", "07-photo-07.jpg", "5646 Timberly Ln, Pipersville — photo 7"),
    image("main", "08-photo-08.jpg", "5646 Timberly Ln, Pipersville — photo 8"),
  ],
};
