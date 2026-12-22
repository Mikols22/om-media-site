import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/902-bayard-st-bristol";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/902-bayard-st-bristol/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/902-bayard-st-bristol.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "902-bayard-st-bristol",
  title: "902 Bayard St, Bristol",
  description:
    "Real estate photography of 902 Bayard St, a brick ranch with hardwood floors and a wide yard in Bristol, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-24",
      source: { system: "hdphotohub", siteId: 1744009 },
    },
  ],

  address: "902 Bayard St, Bristol, PA",
  locality: "Bristol, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 902 Bayard St in September 2024.",
    "The photos show a brick ranch on a broad lawn, sunny rooms with hardwood floors and arched doorways, a kitchen with wood cabinets, a retro pink-and-turquoise bath and a wood-paneled laundry room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick ranch home with a wide front lawn under a blue sky"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors and a picture window"),
    image("main", "03-photo-03.jpg", "Room with an arched doorway and hardwood floors"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets and white appliances"),
    image("main", "05-photo-05.jpg", "Bedroom with pale blue walls and hardwood floors"),
    image("main", "06-photo-06.jpg", "Retro bathroom with pink tile and turquoise walls"),
    image("main", "07-photo-07.jpg", "Wood-paneled laundry room with a washer and dryer"),
    image("main", "08-photo-08.jpg", "Side yard and the back of the house on a sunny day"),
  ],
};
