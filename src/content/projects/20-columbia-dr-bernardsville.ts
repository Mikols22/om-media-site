import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/20-columbia-dr-bernardsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/20-columbia-dr-bernardsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/20-columbia-dr-bernardsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "20-columbia-dr-bernardsville",
  title: "20 Columbia Dr, Bernardsville",
  description:
    "20 Columbia Dr in Bernardsville — listing photography for Devon LeCompte, February 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-20",
      source: { system: "hdphotohub", siteId: 865581 },
    },
  ],

  address: "20 Columbia Dr, Bernardsville, NJ",
  locality: "Bernardsville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Devon LeCompte's listing in February 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "20 Columbia Dr, Bernardsville — photo 1"),
    image("main", "02-photo-02.jpg", "20 Columbia Dr, Bernardsville — photo 2"),
    image("main", "03-photo-03.jpg", "20 Columbia Dr, Bernardsville — photo 3"),
    image("main", "04-photo-04.jpg", "20 Columbia Dr, Bernardsville — photo 4"),
    image("main", "05-photo-05.jpg", "20 Columbia Dr, Bernardsville — photo 5"),
    image("main", "06-photo-06.jpg", "20 Columbia Dr, Bernardsville — photo 6"),
    image("main", "07-photo-07.jpg", "20 Columbia Dr, Bernardsville — photo 7"),
    image("main", "08-photo-08.jpg", "20 Columbia Dr, Bernardsville — photo 8"),
  ],
};
