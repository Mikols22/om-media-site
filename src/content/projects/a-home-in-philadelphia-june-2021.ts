import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-june-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-june-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-june-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-june-2021",
  title: "A Modern Townhome with a Rooftop Deck — Philadelphia",
  description:
    "Photography of a modern Philadelphia townhome with a Juliet balcony, a white-and-cherry kitchen and a furnished rooftop deck, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-18",
      source: { system: "hdphotohub", siteId: 295532 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia townhome in June 2021.",
    "Tall windows with a wrought-iron Juliet balcony, warm hardwood floors and a styled rooftop deck above a planted back garden stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Sunlit room with tall windows opening onto a wrought-iron Juliet balcony"),
    image("main", "02-photo-02.jpg", "Open room with hardwood floors, a pendant light and a white staircase rail"),
    image("main", "03-photo-03.jpg", "Kitchen with cherry cabinets and a stainless steel French-door refrigerator"),
    image("main", "04-photo-04.jpg", "Hallway with hardwood floors leading to a bright window"),
    image("main", "05-photo-05.jpg", "Rooftop deck beside the townhome's tan siding and large windows"),
    image("main", "06-photo-06.jpg", "Unfinished lower level with the home's utilities and ductwork"),
    image("main", "07-photo-07.jpg", "Rooftop deck furnished with a white sectional, lounge chair and striped rug"),
    image("main", "08-photo-08.jpg", "Rear view of the townhome row above a fenced garden with young plantings"),
  ],
};
