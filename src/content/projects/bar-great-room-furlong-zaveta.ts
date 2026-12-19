import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/bar-great-room-furlong-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/bar-great-room-furlong-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/bar-great-room-furlong-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "bar-great-room-furlong-zaveta",
  title: "A Bar and Great Room — Furlong",
  description:
    "A house in Furlong by Zaveta Custom Homes — a blue-topped bar, a stone fireplace and a sweeping stair.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-06",
      source: { system: "hdphotohub", siteId: 1107046 },
    },
  ],

  locality: "Furlong, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Rich materials throughout: a bar with a blue counter, timber built-ins and a stone hearth.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Bar and Great Room — Furlong — photo 1"),
    image("main", "02-photo-02.jpg", "A Bar and Great Room — Furlong — photo 2"),
    image("main", "03-photo-03.jpg", "A Bar and Great Room — Furlong — photo 3"),
    image("main", "04-photo-04.jpg", "A Bar and Great Room — Furlong — photo 4"),
    image("main", "05-photo-05.jpg", "A Bar and Great Room — Furlong — photo 5"),
    image("main", "06-photo-06.jpg", "A Bar and Great Room — Furlong — photo 6"),
    image("main", "07-photo-07.jpg", "A Bar and Great Room — Furlong — photo 7"),
    image("main", "08-photo-08.jpg", "A Bar and Great Room — Furlong — photo 8"),
  ],
};
