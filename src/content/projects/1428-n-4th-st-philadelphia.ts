import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1428-n-4th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1428-n-4th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1428-n-4th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1428-n-4th-st-philadelphia",
  title: "1428 N 4th St, Philadelphia",
  description:
    "1428 N 4th St in Philadelphia — listing photography for Juliana Martell, August 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-13",
      source: { system: "hdphotohub", siteId: 1657599 },
    },
  ],

  address: "1428 N 4th St, Philadelphia, PA",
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
    "Photographed for Juliana Martell's listing in August 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1428 N 4th St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1428 N 4th St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1428 N 4th St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1428 N 4th St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1428 N 4th St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1428 N 4th St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1428 N 4th St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1428 N 4th St, Philadelphia — photo 8"),
  ],
};
