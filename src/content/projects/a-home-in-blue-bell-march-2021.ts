import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-blue-bell-march-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-blue-bell-march-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-blue-bell-march-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-blue-bell-march-2021",
  title: "A Stone Ranch with a Poolside Retreat — Blue Bell",
  description:
    "Photography of a stone-and-siding ranch home with a sunroom, finished game room and in-ground pool in Blue Bell, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-23",
      source: { system: "hdphotohub", siteId: 231941 },
    },
  ],

  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Blue Bell home in March 2021.",
    "The photos show a long stone ranch on a wide lawn, a glass-walled shower, a wood-ceilinged sunroom and a backyard with a pool and pavilion.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone ranch home set back on a wide lawn"),
    image("main", "02-photo-02.jpg", "Side view of the ranch with stone walls and landscaping"),
    image("main", "03-photo-03.jpg", "Bathroom with a frameless glass shower and white tile"),
    image("main", "04-photo-04.jpg", "Sunroom with a wood ceiling, ceiling fan and patterned seating"),
    image("main", "05-photo-05.jpg", "Bathroom with a dark dresser and pale yellow walls"),
    image("main", "06-photo-06.jpg", "Finished lower-level room with an air hockey table"),
    image("main", "07-photo-07.jpg", "Backyard pool under a cover beside a pavilion"),
    image("main", "08-photo-08.jpg", "Side entry with stone chimney and landscaped beds"),
  ],
};
