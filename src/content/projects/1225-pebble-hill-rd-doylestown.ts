import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1225-pebble-hill-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1225-pebble-hill-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1225-pebble-hill-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1225-pebble-hill-rd-doylestown",
  title: "1225 Pebble Hill Rd, Doylestown",
  description:
    "Real estate photography of 1225 Pebble Hill Rd, a farmhouse-style home with a screened porch, original stonework and rolling grounds in Doylestown, PA, listed by Linda Danese. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-26",
      source: { system: "hdphotohub", siteId: 228919 },
    },
  ],

  address: "1225 Pebble Hill Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1225 Pebble Hill Rd for Linda Danese in March 2021.",
    "The photos feature a sunny screened porch overlooking the fields, a pink powder room, exposed stone and beams in the lower level and a wide lawn with mature trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Sunroom with white French doors and windows onto the lawn"),
    image("main", "02-photo-02.jpg", "Screened porch with a white beadboard ceiling overlooking green fields"),
    image("main", "03-photo-03.jpg", "Powder room with pink walls and an ornate mirror"),
    image("main", "04-photo-04.jpg", "Room with hardwood floors, a writing desk and a patterned rug"),
    image("main", "05-photo-05.jpg", "Lower level with exposed stone walls, beams and wood stairs"),
    image("main", "06-photo-06.jpg", "White louvred shutter opening into a wood-floored room"),
    image("main", "07-photo-07.jpg", "Lawn with mature trees and a red outbuilding"),
    image("main", "08-photo-08.jpg", "Farmhouse set on a broad lawn with tall trees"),
  ],
};
