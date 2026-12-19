import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/golden-plough-inn-peddlers-village";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/golden-plough-inn-peddlers-village/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/golden-plough-inn-peddlers-village.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "golden-plough-inn-peddlers-village",
  title: "Guest Rooms — Peddler's Village",
  description:
    "Guest rooms at the inn at Peddler's Village — beamed ceilings, soaking tubs and fireside sitting areas.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-28",
      source: { system: "hdphotohub", siteId: 1754878 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["hospitality"],
  services: ["Hotel photography", "Interior photography"],

  credits: [
    {
      name: "Peddler's Village",
      role: "Client",
    },
  ],

  intro: [
    "Romantic, cottage-style rooms photographed for the village's inn: four-posters under timber beams, rose-petal baths and quiet corners.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Guest Rooms — Peddler's Village — photo 1"),
    image("main", "02-photo-02.jpg", "Guest Rooms — Peddler's Village — photo 2"),
    image("main", "03-photo-03.jpg", "Guest Rooms — Peddler's Village — photo 3"),
    image("main", "04-photo-04.jpg", "Guest Rooms — Peddler's Village — photo 4"),
    image("main", "05-photo-05.jpg", "Guest Rooms — Peddler's Village — photo 5"),
    image("main", "06-photo-06.jpg", "Guest Rooms — Peddler's Village — photo 6"),
    image("main", "07-photo-07.jpg", "Guest Rooms — Peddler's Village — photo 7"),
    image("main", "08-photo-08.jpg", "Guest Rooms — Peddler's Village — photo 8"),
  ],
};
