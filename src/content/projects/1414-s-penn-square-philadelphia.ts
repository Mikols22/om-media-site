import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1414-s-penn-square-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1414-s-penn-square-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1414-s-penn-square-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1414-s-penn-square-philadelphia",
  title: "1414 S Penn Square, Philadelphia",
  description:
    "1414 S Penn Square in Philadelphia — listing photography for Katerina Dimitriadis, January 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-12",
      source: { system: "hdphotohub", siteId: 830226 },
    },
    {
      id: "s215047",
      label: "February 2021",
      date: "2021-02-25",
      source: { system: "hdphotohub", siteId: 215047 },
    },
  ],

  address: "1414 S Penn Square, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katerina Dimitriadis",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katerina Dimitriadis's listing in January 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1414 S Penn Square, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1414 S Penn Square, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1414 S Penn Square, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1414 S Penn Square, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1414 S Penn Square, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1414 S Penn Square, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1414 S Penn Square, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1414 S Penn Square, Philadelphia — photo 8"),
    image("s215047", "01-photo-01.jpg", "1414 S Penn Square, Philadelphia — photo 1"),
    image("s215047", "02-photo-02.jpg", "1414 S Penn Square, Philadelphia — photo 2"),
    image("s215047", "03-photo-03.jpg", "1414 S Penn Square, Philadelphia — photo 3"),
    image("s215047", "04-photo-04.jpg", "1414 S Penn Square, Philadelphia — photo 4"),
    image("s215047", "05-photo-05.jpg", "1414 S Penn Square, Philadelphia — photo 5"),
    image("s215047", "06-photo-06.jpg", "1414 S Penn Square, Philadelphia — photo 6"),
    image("s215047", "07-photo-07.jpg", "1414 S Penn Square, Philadelphia — photo 7"),
    image("s215047", "08-photo-08.jpg", "1414 S Penn Square, Philadelphia — photo 8"),
  ],
};
