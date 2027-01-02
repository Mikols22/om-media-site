import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/116-cedarbrook-rd-ardmore";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/116-cedarbrook-rd-ardmore/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/116-cedarbrook-rd-ardmore.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "116-cedarbrook-rd-ardmore",
  title: "116 Cedarbrook Rd, Ardmore",
  description:
    "Real estate photography of 116 Cedarbrook Rd, a stone-and-siding colonial with a grand piano living room, open kitchen and landscaped yard in Ardmore, PA, listed by Carol Ogelsby. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-18",
      source: { system: "hdphotohub", siteId: 197979 },
    },
  ],

  address: "116 Cedarbrook Rd, Ardmore, PA",
  locality: "Ardmore, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Carol Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 116 Cedarbrook Rd for Carol Ogelsby in January 2021.",
    "The photos show a living room with a grand piano and blue velvet chairs, a kitchen with an island and pendants, and a charming stone entry with black shutters.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home on a corner lot with a front lawn"),
    image("main", "02-photo-02.jpg", "Aerial view of the home in its tree-lined neighbourhood"),
    image("main", "03-photo-03.jpg", "Living room with blue velvet seating and a grand piano"),
    image("main", "04-photo-04.jpg", "Kitchen with a long island, pendant lights and dining seating"),
    image("main", "05-photo-05.jpg", "Bedroom with a patterned rug and white bedding"),
    image("main", "06-photo-06.jpg", "Blue accent hallway with a view of the staircase"),
    image("main", "07-photo-07.jpg", "Rear of the home with a patio and lawn"),
    image("main", "08-photo-08.jpg", "Stone entry with black shutters and a white portico"),
  ],
};
