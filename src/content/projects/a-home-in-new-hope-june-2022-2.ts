import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-june-2022-2";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-june-2022-2/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-june-2022-2.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-june-2022-2",
  title: "A Glass-Walled Woodland Contemporary — New Hope",
  description:
    "Interior and exterior photography of a contemporary home with walls of glass in a wooded setting in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-08",
      source: { system: "hdphotohub", siteId: 604733 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in June 2022.",
    "The photos show an open living space wrapped in windows, a dining room with teal walls, a glass shower, a wood staircase, a bedroom with woodland views, a freestanding tub and the home among tall trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Living room wrapped in floor-to-ceiling windows"),
    image("main", "02-photo-02.jpg", "Dining area with teal walls and wood floors"),
    image("main", "03-photo-03.jpg", "Bathroom with a glass shower"),
    image("main", "04-photo-04.jpg", "Wood staircase beside teal walls"),
    image("main", "05-photo-05.jpg", "Bedroom with windows facing the woods"),
    image("main", "06-photo-06.jpg", "Freestanding tub with a towel warmer"),
    image("main", "07-photo-07.jpg", "Home and driveway among tall trees"),
    image("main", "08-photo-08.jpg", "Woodland garden around the property"),
  ],
};
