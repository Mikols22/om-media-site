import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/338-n-ithan-ave-bryn-mawr";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/338-n-ithan-ave-bryn-mawr/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/338-n-ithan-ave-bryn-mawr.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "338-n-ithan-ave-bryn-mawr",
  title: "338 N Ithan Ave, Bryn Mawr",
  description:
    "Real estate photography of 338 N Ithan Ave, a stone home with a white kitchen and patio in Bryn Mawr, PA, listed by Ali Ogelsby and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-06",
      source: { system: "hdphotohub", siteId: 756074 },
    },
  ],

  address: "338 N Ithan Ave, Bryn Mawr, PA",
  locality: "Bryn Mawr, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Ogelsby",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 338 N Ithan Ave in October 2022.",
    "The photos show a stone home with a driveway, a brick patio, a white kitchen with an island, a walk-in closet and a dining room with a red rug.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone home with a driveway and landscaping"),
    image("main", "02-photo-02.jpg", "Brick patio with seating beneath trees"),
    image("main", "03-photo-03.jpg", "Entry with a black front door and console"),
    image("main", "04-photo-04.jpg", "White kitchen with a center island and stools"),
    image("main", "05-photo-05.jpg", "Room with a black ceiling and modern decor"),
    image("main", "06-photo-06.jpg", "Walk-in closet filled with clothing"),
    image("main", "07-photo-07.jpg", "White bathroom with a tub"),
    image("main", "08-photo-08.jpg", "Dining room with a red rug seen through a doorway"),
  ],
};
