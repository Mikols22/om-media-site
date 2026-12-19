import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/213-douglass-ave-haddonfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/213-douglass-ave-haddonfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/213-douglass-ave-haddonfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "213-douglass-ave-haddonfield",
  title: "213 Douglass Ave, Haddonfield",
  description:
    "213 Douglass Ave in Haddonfield — listing photography for Allen Kravitz, November 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2021",
      date: "2021-11-30",
      source: { system: "hdphotohub", siteId: 427318 },
    },
  ],

  address: "213 Douglass Ave, Haddonfield, NJ",
  locality: "Haddonfield, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Allen Kravitz's listing in November 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "213 Douglass Ave, Haddonfield — photo 1"),
    image("main", "02-photo-02.jpg", "213 Douglass Ave, Haddonfield — photo 2"),
    image("main", "03-photo-03.jpg", "213 Douglass Ave, Haddonfield — photo 3"),
    image("main", "04-photo-04.jpg", "213 Douglass Ave, Haddonfield — photo 4"),
    image("main", "05-photo-05.jpg", "213 Douglass Ave, Haddonfield — photo 5"),
    image("main", "06-photo-06.jpg", "213 Douglass Ave, Haddonfield — photo 6"),
    image("main", "07-photo-07.jpg", "213 Douglass Ave, Haddonfield — photo 7"),
    image("main", "08-photo-08.jpg", "213 Douglass Ave, Haddonfield — photo 8"),
  ],
};
