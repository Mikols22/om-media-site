import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/104-joseph-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/104-joseph-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/104-joseph-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "104-joseph-dr-newtown",
  title: "104 Joseph Dr, Newtown",
  description:
    "Real estate photography of 104 Joseph Dr, a large colonial with an in-ground pool and patio in Newtown, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-20",
      source: { system: "hdphotohub", siteId: 839185 },
    },
  ],

  address: "104 Joseph Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 104 Joseph Dr in January 2023.",
    "Highlights include a sweeping front lawn, a backyard pool with a stone patio, a bright playroom, a family room with a sectional and a white kitchen under an arched window.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the colonial home and its broad lawn"),
    image("main", "02-photo-02.jpg", "Backyard pool with a stone patio and seating"),
    image("main", "03-photo-03.jpg", "Playroom with turquoise walls and large windows"),
    image("main", "04-photo-04.jpg", "Glass-enclosed shower with a pink accent wall"),
    image("main", "05-photo-05.jpg", "Family room with a grey sectional and hardwood floors"),
    image("main", "06-photo-06.jpg", "Bedroom with twin beds and blue bedding"),
    image("main", "07-photo-07.jpg", "White kitchen with a center island beneath an arched window"),
    image("main", "08-photo-08.jpg", "Bright room with turquoise walls and windows"),
  ],
};
