import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-w-bells-mill-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-w-bells-mill-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-w-bells-mill-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-w-bells-mill-rd-philadelphia",
  title: "30 W Bells Mill Rd, Philadelphia",
  description:
    "30 W Bells Mill Rd in Philadelphia — listing photography for Team Whetzel, October 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-18",
      source: { system: "hdphotohub", siteId: 396992 },
    },
  ],

  address: "30 W Bells Mill Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Team Whetzel's listing in October 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "30 W Bells Mill Rd, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "30 W Bells Mill Rd, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "30 W Bells Mill Rd, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "30 W Bells Mill Rd, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "30 W Bells Mill Rd, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "30 W Bells Mill Rd, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "30 W Bells Mill Rd, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "30 W Bells Mill Rd, Philadelphia — photo 8"),
  ],
};
