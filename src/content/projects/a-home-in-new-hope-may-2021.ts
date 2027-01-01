import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-may-2021",
  title: "A Stone-Accented Manor on Rolling Lawns — New Hope",
  description:
    "Photography of a stone-accented manor home set on broad green lawns with a paver patio in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-11",
      source: { system: "hdphotohub", siteId: 249343 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in May 2021.",
    "Wide front lawns, a stone-and-siding facade with multiple gables, a Palladian window above the rear patio and a three-car garage stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Manor home across a wide green front lawn"),
    image("main", "02-photo-02.jpg", "Front facade with stone accents and multiple gables"),
    image("main", "03-photo-03.jpg", "Closer view of the stone-and-siding front"),
    image("main", "04-photo-04.jpg", "Side of the home framed by leafy trees"),
    image("main", "05-photo-05.jpg", "Rear paver patio beneath a tall Palladian window"),
    image("main", "06-photo-06.jpg", "Rear lawn with mature trees and the home behind"),
    image("main", "07-photo-07.jpg", "Three-car garage and driveway"),
    image("main", "08-photo-08.jpg", "Front corner of the home with evergreen landscaping"),
  ],
};
