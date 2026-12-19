import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lakeside-house-ocean-view";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lakeside-house-ocean-view/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lakeside-house-ocean-view.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "lakeside-house-ocean-view",
  title: "A Lakeside House — Ocean View",
  description:
    "A house above a lake in Ocean View, NJ, built by D.L. Miner Construction to a design by Asher Architects — oak kitchen, white baths and the water at sunset.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-14",
      source: { system: "hdphotohub", siteId: 563750 },
    },
    {
      id: "s543793",
      label: "May 2022",
      date: "2022-05-03",
      source: { system: "hdphotohub", siteId: 543793 },
    },
  ],

  locality: "Ocean View, NJ",

  industries: ["commercial", "architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "D.L. Miner Construction",
      role: "Builder",
    },
    {
      name: "Dimitri Armenakis",
      role: "Architect",
      company: "Asher Architects",
    },
  ],

  intro: [
    "Shot twice: interiors in the spring, then again for the architect at sunset from the air, with the lake glowing behind.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Lakeside House — Ocean View — photo 1"),
    image("main", "02-photo-02.jpg", "A Lakeside House — Ocean View — photo 2"),
    image("main", "03-photo-03.jpg", "A Lakeside House — Ocean View — photo 3"),
    image("main", "04-photo-04.jpg", "A Lakeside House — Ocean View — photo 4"),
    image("main", "05-photo-05.jpg", "A Lakeside House — Ocean View — photo 5"),
    image("main", "06-photo-06.jpg", "A Lakeside House — Ocean View — photo 6"),
    image("main", "07-photo-07.jpg", "A Lakeside House — Ocean View — photo 7"),
    image("main", "08-photo-08.jpg", "A Lakeside House — Ocean View — photo 8"),
    image("s543793", "01-photo-01.jpg", "A Lakeside House — Ocean View — photo 1"),
    image("s543793", "02-photo-02.jpg", "A Lakeside House — Ocean View — photo 2"),
    image("s543793", "03-photo-03.jpg", "A Lakeside House — Ocean View — photo 3"),
    image("s543793", "04-photo-04.jpg", "A Lakeside House — Ocean View — photo 4"),
    image("s543793", "05-photo-05.jpg", "A Lakeside House — Ocean View — photo 5"),
    image("s543793", "06-photo-06.jpg", "A Lakeside House — Ocean View — photo 6"),
    image("s543793", "07-photo-07.jpg", "A Lakeside House — Ocean View — photo 7"),
    image("s543793", "08-photo-08.jpg", "A Lakeside House — Ocean View — photo 8"),
  ],
};
