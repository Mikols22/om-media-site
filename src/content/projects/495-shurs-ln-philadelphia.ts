import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/495-shurs-ln-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/495-shurs-ln-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/495-shurs-ln-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "495-shurs-ln-philadelphia",
  title: "495 Shurs Ln, Philadelphia",
  description:
    "495 Shurs Ln in Philadelphia — listing photography for Juliana Martell, July 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-29",
      source: { system: "hdphotohub", siteId: 678943 },
    },
  ],

  address: "495 Shurs Ln, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in July 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "495 Shurs Ln, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "495 Shurs Ln, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "495 Shurs Ln, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "495 Shurs Ln, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "495 Shurs Ln, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "495 Shurs Ln, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "495 Shurs Ln, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "495 Shurs Ln, Philadelphia — photo 8"),
  ],
};
