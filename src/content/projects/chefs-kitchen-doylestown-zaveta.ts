import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/chefs-kitchen-doylestown-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/chefs-kitchen-doylestown-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/chefs-kitchen-doylestown-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "chefs-kitchen-doylestown-zaveta",
  title: "A Chef's Kitchen — Doylestown",
  description:
    "A white chef's kitchen in Doylestown by Zaveta Custom Homes.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-01",
      source: { system: "hdphotohub", siteId: 1336695 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "A big working kitchen with a pro range and a deep island, photographed bright.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Chef's Kitchen — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Chef's Kitchen — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Chef's Kitchen — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Chef's Kitchen — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Chef's Kitchen — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Chef's Kitchen — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Chef's Kitchen — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Chef's Kitchen — Doylestown — photo 8"),
  ],
};
