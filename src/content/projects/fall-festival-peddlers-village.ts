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
    "Event photography of the autumn festival at Peddler's Village in New Hope, PA, photographed by OM Media.",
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
    "OM Media photographed the Peddler's Village fall festival in November 2023.",
    "The photos capture crowds lining the shops, artisans at work, stilt-walking performers, families playing on the lawn and a band performing in the village.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Crowd lined up outside a Peddler's Village shop"),
    image("main", "02-photo-02.jpg", "Artisan at work during the festival"),
    image("main", "03-photo-03.jpg", "Families strolling along a brick path"),
    image("main", "04-photo-04.jpg", "Festival-goers crowding the village walkways"),
    image("main", "05-photo-05.jpg", "Stilt walker greeting the crowd"),
    image("main", "06-photo-06.jpg", "Stilt walker performing on the lawn beside American flags"),
    image("main", "07-photo-07.jpg", "Children playing on the lawn"),
    image("main", "08-photo-08.jpg", "Band in blue jackets performing outdoors"),
  ],
};
