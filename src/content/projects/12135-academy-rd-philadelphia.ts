import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/12135-academy-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/12135-academy-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/12135-academy-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "12135-academy-rd-philadelphia",
  title: "12135 Academy Rd, Philadelphia",
  description:
    "Real estate photography of 12135 Academy Rd, a brick townhome with a white kitchen and warm-toned living spaces in Philadelphia, PA, listed by Martin Millner.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-18",
      source: { system: "hdphotohub", siteId: 272001 },
    },
  ],

  address: "12135 Academy Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 12135 Academy Rd in Philadelphia in May 2021.",
    "A brick townhome row with a green front lawn, a white kitchen with stainless appliances and warm tan living spaces stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome row behind a green lawn"),
    image("main", "02-photo-02.jpg", "Townhome entry with front walk and landscaping"),
    image("main", "03-photo-03.jpg", "Bathroom with tile walls and a pedestal sink"),
    image("main", "04-photo-04.jpg", "Bedroom with a wood dresser and closet"),
    image("main", "05-photo-05.jpg", "White kitchen with stainless appliances"),
    image("main", "06-photo-06.jpg", "Room with a desk beneath a bright window"),
    image("main", "07-photo-07.jpg", "Living area with a leather sofa and stairs"),
    image("main", "08-photo-08.jpg", "Living room with a TV and warm tan walls"),
  ],
};
