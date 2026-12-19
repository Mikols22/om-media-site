import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/208-s-spring-mill-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/208-s-spring-mill-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/208-s-spring-mill-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "208-s-spring-mill-rd-villanova",
  title: "208 S Spring Mill Rd, Villanova",
  description:
    "208 S Spring Mill Rd in Villanova — listing photography for Cary Simons, May 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-17",
      source: { system: "hdphotohub", siteId: 569312 },
    },
  ],

  address: "208 S Spring Mill Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in May 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "208 S Spring Mill Rd, Villanova — photo 1"),
    image("main", "02-photo-02.jpg", "208 S Spring Mill Rd, Villanova — photo 2"),
    image("main", "03-photo-03.jpg", "208 S Spring Mill Rd, Villanova — photo 3"),
    image("main", "04-photo-04.jpg", "208 S Spring Mill Rd, Villanova — photo 4"),
    image("main", "05-photo-05.jpg", "208 S Spring Mill Rd, Villanova — photo 5"),
    image("main", "06-photo-06.jpg", "208 S Spring Mill Rd, Villanova — photo 6"),
    image("main", "07-photo-07.jpg", "208 S Spring Mill Rd, Villanova — photo 7"),
    image("main", "08-photo-08.jpg", "208 S Spring Mill Rd, Villanova — photo 8"),
  ],
};
