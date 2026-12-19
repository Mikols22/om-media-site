import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/ciocca-subaru-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/ciocca-subaru-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/ciocca-subaru-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "ciocca-subaru-philadelphia",
  title: "Ciocca Subaru of Philadelphia",
  description:
    "Ciocca Subaru of Philadelphia, built by Lutter, Inc. — the building from the air, the showroom and the multi-storey service bays.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-04",
      source: { system: "hdphotohub", siteId: 989344 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lutter, Inc.",
      role: "Builder",
    },
  ],

  intro: [
    "A dealership on the expressway with the skyline behind it, photographed for its builder from the air and inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Ciocca Subaru of Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "Ciocca Subaru of Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "Ciocca Subaru of Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "Ciocca Subaru of Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "Ciocca Subaru of Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "Ciocca Subaru of Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "Ciocca Subaru of Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "Ciocca Subaru of Philadelphia — photo 8"),
  ],
};
