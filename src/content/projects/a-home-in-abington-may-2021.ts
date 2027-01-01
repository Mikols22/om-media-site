import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-abington-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-abington-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-abington-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-abington-may-2021",
  title: "A Cheerful Blue Cottage with a Covered Patio — Abington",
  description:
    "Photography of a blue cottage-style home with a covered patio, white kitchen and colourful bedroom in Abington, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-04",
      source: { system: "hdphotohub", siteId: 260786 },
    },
  ],

  locality: "Abington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Abington home in May 2021.",
    "A blue-sided cottage with a long driveway, a covered patio with teal walls, a white kitchen and a bright blue bedroom stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Blue cottage-style home with a long driveway"),
    image("main", "02-photo-02.jpg", "Blue home with a landscaped front"),
    image("main", "03-photo-03.jpg", "Covered patio with teal walls and a dining set"),
    image("main", "04-photo-04.jpg", "Backyard lawn with a detached garage"),
    image("main", "05-photo-05.jpg", "White kitchen with a breakfast table"),
    image("main", "06-photo-06.jpg", "Bedroom with bright blue walls"),
    image("main", "07-photo-07.jpg", "Bathroom with a dark vanity and tile"),
    image("main", "08-photo-08.jpg", "Blue cottage framed by trees and lawn"),
  ],
};
