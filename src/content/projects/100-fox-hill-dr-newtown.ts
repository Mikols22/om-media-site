import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/100-fox-hill-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/100-fox-hill-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/100-fox-hill-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "100-fox-hill-dr-newtown",
  title: "100 Fox Hill Dr, Newtown",
  description:
    "Real estate photography of 100 Fox Hill Dr, a brick colonial with a fireplace, finished basement and big backyard play area in Newtown, PA, listed by Gina Spaziano.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-12",
      source: { system: "hdphotohub", siteId: 242655 },
    },
  ],

  address: "100 Fox Hill Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 100 Fox Hill Dr in Newtown in April 2021.",
    "A brick colonial on a wide lawn, a white fireplace mantel, a mudroom with cubbies, a canopy nursery and a backyard with a playset stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial on a wide green lawn"),
    image("main", "02-photo-02.jpg", "White fireplace mantel with a screen"),
    image("main", "03-photo-03.jpg", "Dining room with grey walls and a large window"),
    image("main", "04-photo-04.jpg", "Mudroom with white cubbies and a bench"),
    image("main", "05-photo-05.jpg", "Upstairs hallway with an arched window and railing"),
    image("main", "06-photo-06.jpg", "Nursery with a canopy crib and grey walls"),
    image("main", "07-photo-07.jpg", "Finished basement with light wood-look floors"),
    image("main", "08-photo-08.jpg", "Backyard with a playset and trampoline"),
  ],
};
