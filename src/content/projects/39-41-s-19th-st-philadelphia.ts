import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/39-41-s-19th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/39-41-s-19th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/39-41-s-19th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "39-41-s-19th-st-philadelphia",
  title: "39-41 S 19th St, Philadelphia",
  description:
    "39-41 S 19th St in Philadelphia — listing photography for Juliana Martell, March 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-07",
      source: { system: "hdphotohub", siteId: 885047 },
    },
  ],

  address: "39-41 S 19th St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in March 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "39-41 S 19th St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "39-41 S 19th St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "39-41 S 19th St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "39-41 S 19th St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "39-41 S 19th St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "39-41 S 19th St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "39-41 S 19th St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "39-41 S 19th St, Philadelphia — photo 8"),
  ],
};
