import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/510-laurel-hill-rd-bangor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/510-laurel-hill-rd-bangor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/510-laurel-hill-rd-bangor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "510-laurel-hill-rd-bangor",
  title: "510 Laurel Hill Rd, Bangor",
  description:
    "510 Laurel Hill Rd in Bangor — listing photography for Devon LeCompte, August 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-11",
      source: { system: "hdphotohub", siteId: 1082429 },
    },
  ],

  address: "510 Laurel Hill Rd, Bangor, PA",
  locality: "Bangor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Devon LeCompte's listing in August 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "510 Laurel Hill Rd, Bangor — photo 1"),
    image("main", "02-photo-02.jpg", "510 Laurel Hill Rd, Bangor — photo 2"),
    image("main", "03-photo-03.jpg", "510 Laurel Hill Rd, Bangor — photo 3"),
    image("main", "04-photo-04.jpg", "510 Laurel Hill Rd, Bangor — photo 4"),
    image("main", "05-photo-05.jpg", "510 Laurel Hill Rd, Bangor — photo 5"),
    image("main", "06-photo-06.jpg", "510 Laurel Hill Rd, Bangor — photo 6"),
    image("main", "07-photo-07.jpg", "510 Laurel Hill Rd, Bangor — photo 7"),
    image("main", "08-photo-08.jpg", "510 Laurel Hill Rd, Bangor — photo 8"),
  ],
};
