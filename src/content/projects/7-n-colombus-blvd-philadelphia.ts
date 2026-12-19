import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-n-colombus-blvd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-n-colombus-blvd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-n-colombus-blvd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-n-colombus-blvd-philadelphia",
  title: "7 N Colombus Blvd, Philadelphia",
  description:
    "7 N Colombus Blvd in Philadelphia — listing photography for Allen Kravitz, February 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-25",
      source: { system: "hdphotohub", siteId: 212596 },
    },
  ],

  address: "7 N Colombus Blvd, Philadelphia, NJ",
  locality: "Philadelphia, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Allen Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Allen Kravitz's listing in February 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "7 N Colombus Blvd, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "7 N Colombus Blvd, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "7 N Colombus Blvd, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "7 N Colombus Blvd, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "7 N Colombus Blvd, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "7 N Colombus Blvd, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "7 N Colombus Blvd, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "7 N Colombus Blvd, Philadelphia — photo 8"),
  ],
};
