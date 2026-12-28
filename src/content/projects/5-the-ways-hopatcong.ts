import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-the-ways-hopatcong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-the-ways-hopatcong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-the-ways-hopatcong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5-the-ways-hopatcong",
  title: "5 The Ways, Hopatcong",
  description:
    "Real estate photography of 5 The Ways, a renovated home in a wooded setting in Hopatcong, NJ, listed by Evelyn Tilney and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-07",
      source: { system: "hdphotohub", siteId: 610658 },
    },
  ],

  address: "5 The Ways, Hopatcong, NJ",
  locality: "Hopatcong, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Evelyn Tilney",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 5 The Ways in June 2022.",
    "The photos show a light-sided home among trees, a renovated bath with a glass shower, bright rooms with wood-look floors and ceiling fans, a white kitchen with a mosaic backsplash and fresh finishes throughout.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home at the end of a tree-lined drive"),
    image("main", "02-photo-02.jpg", "Home and lawn framed by trees"),
    image("main", "03-photo-03.jpg", "Bathroom with a double vanity and glass shower"),
    image("main", "04-photo-04.jpg", "Room with a ceiling fan and wood-look floors"),
    image("main", "05-photo-05.jpg", "Entry with a staircase and white doors"),
    image("main", "06-photo-06.jpg", "Bedroom with a ceiling fan and two windows"),
    image("main", "07-photo-07.jpg", "Kitchen with white cabinets and a mosaic backsplash"),
    image("main", "08-photo-08.jpg", "Hallway with an open doorway"),
  ],
};
