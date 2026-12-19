import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/gadwall-lane-new-hope-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/gadwall-lane-new-hope-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/gadwall-lane-new-hope-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "gadwall-lane-new-hope-zaveta",
  title: "A Farmhouse on Gadwall Lane — New Hope",
  description:
    "A modern farmhouse in New Hope by Zaveta Custom Homes, photographed in winter and again as the interiors were finished.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-17",
      source: { system: "hdphotohub", siteId: 2609489 },
    },
    {
      id: "s1899349",
      label: "February 2025",
      date: "2025-02-10",
      source: { system: "hdphotohub", siteId: 1899349 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Two visits: the white farmhouse in the snow with the Zaveta van out front, then the black-and-white kitchen and stair inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 8"),
    image("s1899349", "01-photo-01.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 1"),
    image("s1899349", "02-photo-02.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 2"),
    image("s1899349", "03-photo-03.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 3"),
    image("s1899349", "04-photo-04.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 4"),
    image("s1899349", "05-photo-05.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 5"),
    image("s1899349", "06-photo-06.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 6"),
    image("s1899349", "07-photo-07.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 7"),
    image("s1899349", "08-photo-08.jpg", "A Farmhouse on Gadwall Lane — New Hope — photo 8"),
  ],
};
