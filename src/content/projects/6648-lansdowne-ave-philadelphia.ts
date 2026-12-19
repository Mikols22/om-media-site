import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6648-lansdowne-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6648-lansdowne-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6648-lansdowne-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6648-lansdowne-ave-philadelphia",
  title: "6648 Lansdowne Ave, Philadelphia",
  description:
    "6648 Lansdowne Ave in Philadelphia — listing photography for Juliana Martell, May 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-09",
      source: { system: "hdphotohub", siteId: 1458364 },
    },
  ],

  address: "6648 Lansdowne Ave, Philadelphia, PA",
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
    "Photographed for Juliana Martell's listing in May 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6648 Lansdowne Ave, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "6648 Lansdowne Ave, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "6648 Lansdowne Ave, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "6648 Lansdowne Ave, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "6648 Lansdowne Ave, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "6648 Lansdowne Ave, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "6648 Lansdowne Ave, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "6648 Lansdowne Ave, Philadelphia — photo 8"),
  ],
};
