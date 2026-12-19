import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6629-fleecy-dale-rd-lumberville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6629-fleecy-dale-rd-lumberville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6629-fleecy-dale-rd-lumberville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6629-fleecy-dale-rd-lumberville",
  title: "6629 Fleecy Dale Rd, Lumberville",
  description:
    "6629 Fleecy Dale Rd in Lumberville — listing photography for Linda Danese, October 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-28",
      source: { system: "hdphotohub", siteId: 1195644 },
    },
  ],

  address: "6629 Fleecy Dale Rd, Lumberville, PA",
  locality: "Lumberville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Linda Danese's listing in October 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6629 Fleecy Dale Rd, Lumberville — photo 1"),
    image("main", "02-photo-02.jpg", "6629 Fleecy Dale Rd, Lumberville — photo 2"),
    image("main", "03-photo-03.jpg", "6629 Fleecy Dale Rd, Lumberville — photo 3"),
    image("main", "04-photo-04.jpg", "6629 Fleecy Dale Rd, Lumberville — photo 4"),
    image("main", "05-photo-05.jpg", "6629 Fleecy Dale Rd, Lumberville — photo 5"),
    image("main", "06-photo-06.jpg", "6629 Fleecy Dale Rd, Lumberville — photo 6"),
    image("main", "07-photo-07.jpg", "6629 Fleecy Dale Rd, Lumberville — photo 7"),
    image("main", "08-photo-08.jpg", "6629 Fleecy Dale Rd, Lumberville — photo 8"),
  ],
};
