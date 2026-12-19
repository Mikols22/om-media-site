import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/357-avis-mill-rd-pilesgrove";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/357-avis-mill-rd-pilesgrove/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/357-avis-mill-rd-pilesgrove.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "357-avis-mill-rd-pilesgrove",
  title: "357 Avis Mill Rd, Pilesgrove",
  description:
    "357 Avis Mill Rd in Pilesgrove — listing photography for Juliana Martell, July 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-19",
      source: { system: "hdphotohub", siteId: 321079 },
    },
  ],

  address: "357 Avis Mill Rd, Pilesgrove, NJ",
  locality: "Pilesgrove, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in July 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "357 Avis Mill Rd, Pilesgrove — photo 1"),
    image("main", "02-photo-02.jpg", "357 Avis Mill Rd, Pilesgrove — photo 2"),
    image("main", "03-photo-03.jpg", "357 Avis Mill Rd, Pilesgrove — photo 3"),
    image("main", "04-photo-04.jpg", "357 Avis Mill Rd, Pilesgrove — photo 4"),
    image("main", "05-photo-05.jpg", "357 Avis Mill Rd, Pilesgrove — photo 5"),
    image("main", "06-photo-06.jpg", "357 Avis Mill Rd, Pilesgrove — photo 6"),
    image("main", "07-photo-07.jpg", "357 Avis Mill Rd, Pilesgrove — photo 7"),
    image("main", "08-photo-08.jpg", "357 Avis Mill Rd, Pilesgrove — photo 8"),
  ],
};
