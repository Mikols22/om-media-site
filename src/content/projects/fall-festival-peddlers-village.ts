import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/fall-festival-peddlers-village";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/fall-festival-peddlers-village/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/fall-festival-peddlers-village.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "fall-festival-peddlers-village",
  title: "Fall Festival — Peddler's Village",
  description:
    "The autumn festival at Peddler's Village — crowds, vendors and the village in season.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-04",
      source: { system: "hdphotohub", siteId: 1121632 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["events", "hospitality"],
  services: ["Event photography"],

  credits: [
    {
      name: "Peddler's Village",
      role: "Client",
    },
  ],

  intro: [
    "Peddler's Village packs out for its fall weekends, and these photographs were made for the village to promote the next one: the crowds on the paths, the stalls and the colour.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Fall Festival — Peddler's Village — photo 1"),
    image("main", "02-photo-02.jpg", "Fall Festival — Peddler's Village — photo 2"),
    image("main", "03-photo-03.jpg", "Fall Festival — Peddler's Village — photo 3"),
    image("main", "04-photo-04.jpg", "Fall Festival — Peddler's Village — photo 4"),
    image("main", "05-photo-05.jpg", "Fall Festival — Peddler's Village — photo 5"),
    image("main", "06-photo-06.jpg", "Fall Festival — Peddler's Village — photo 6"),
    image("main", "07-photo-07.jpg", "Fall Festival — Peddler's Village — photo 7"),
    image("main", "08-photo-08.jpg", "Fall Festival — Peddler's Village — photo 8"),
  ],
};
