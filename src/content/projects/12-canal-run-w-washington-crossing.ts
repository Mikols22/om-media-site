import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/12-canal-run-w-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/12-canal-run-w-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/12-canal-run-w-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "12-canal-run-w-washington-crossing",
  title: "12 Canal Run W, Washington Crossing",
  description:
    "12 Canal Run W in Washington Crossing — listing photography for Dave Marcolla, October 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-24",
      source: { system: "hdphotohub", siteId: 1162755 },
    },
  ],

  address: "12 Canal Run W, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Dave Marcolla's listing in October 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "12 Canal Run W, Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "12 Canal Run W, Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "12 Canal Run W, Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "12 Canal Run W, Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "12 Canal Run W, Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "12 Canal Run W, Washington Crossing — photo 6"),
    image("main", "07-photo-07.jpg", "12 Canal Run W, Washington Crossing — photo 7"),
    image("main", "08-photo-08.jpg", "12 Canal Run W, Washington Crossing — photo 8"),
  ],
};
