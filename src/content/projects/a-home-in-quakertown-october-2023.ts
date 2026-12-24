import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-quakertown-october-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-quakertown-october-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-quakertown-october-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-quakertown-october-2023",
  title: "A Freshly Refreshed Colonial — Quakertown",
  description:
    "Photography of a freshly refreshed colonial with a red front door, a white kitchen and a fenced backyard in Quakertown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-12",
      source: { system: "hdphotohub", siteId: 1160052 },
    },
  ],

  locality: "Quakertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Quakertown home in October 2023.",
    "The photos show a colonial with a red front door, bright rooms with new grey plank floors, a white kitchen with stainless appliances, a clean bathroom and a fenced lawn with a shed.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial home with a red front door at golden hour"),
    image("main", "02-photo-02.jpg", "Living room with grey plank floors and white trim"),
    image("main", "03-photo-03.jpg", "Bright room with a laundry area and grey flooring"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances and grey floors"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity and light fixture"),
    image("main", "06-photo-06.jpg", "Hallway with grey walls and white doors"),
    image("main", "07-photo-07.jpg", "Side of the home with a laundry door and siding"),
    image("main", "08-photo-08.jpg", "Fenced backyard lawn with a shed"),
  ],
};
