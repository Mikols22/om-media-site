import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1109-brian-s-way-wayne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1109-brian-s-way-wayne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1109-brian-s-way-wayne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1109-brian-s-way-wayne",
  title: "1109 Brian's Way, Wayne",
  description:
    "Real estate photography of 1109 Brian's Way, a carriage-style home with skylights, a rear deck and a finished lower level in Wayne, PA, listed by Carol Ogelsby. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-08",
      source: { system: "hdphotohub", siteId: 223457 },
    },
  ],

  address: "1109 Brian's Way, Wayne, PA",
  locality: "Wayne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Carol Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1109 Brian's Way for Carol Ogelsby in March 2021.",
    "The photos show an open dining area with a fireplace, a vaulted room with skylights and glass doors, and a deck backed by tall evergreens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White home with a two-car garage and dormer windows"),
    image("main", "02-photo-02.jpg", "Dining area with a round table, fireplace and staircase"),
    image("main", "03-photo-03.jpg", "Vaulted room with skylights, hardwood floors and glass doors"),
    image("main", "04-photo-04.jpg", "Rear deck with white railings and tall evergreens"),
    image("main", "05-photo-05.jpg", "Bedroom with an arched window and soft neutral tones"),
    image("main", "06-photo-06.jpg", "Living area with a grey sofa and modern coffee table"),
    image("main", "07-photo-07.jpg", "Breakfast bar with stools and a chandelier"),
    image("main", "08-photo-08.jpg", "Finished lower level with a sofa, carpet and staircase"),
  ],
};
