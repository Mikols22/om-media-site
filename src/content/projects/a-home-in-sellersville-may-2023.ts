import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-sellersville-may-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-sellersville-may-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-sellersville-may-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-sellersville-may-2023",
  title: "A Colourful Family Home with Bold Accent Rooms — Sellersville",
  description:
    "Photography of a family home with a covered porch, curved breakfast bar and boldly coloured rooms in Sellersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-09",
      source: { system: "hdphotohub", siteId: 967497 },
    },
  ],

  locality: "Sellersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Sellersville home in May 2023.",
    "The photos show the house among leafy trees, a covered porch, a bright sunroom, a kitchen with a curved wood breakfast bar and cheerful rooms in sunny yellow and cobalt blue.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home among leafy trees with driveway"),
    image("main", "02-photo-02.jpg", "Covered porch with brick steps"),
    image("main", "03-photo-03.jpg", "Sunroom with ceiling fan and windows"),
    image("main", "04-photo-04.jpg", "Kitchen with curved wood breakfast bar"),
    image("main", "05-photo-05.jpg", "Bathroom with cobalt-blue walls"),
    image("main", "06-photo-06.jpg", "Yellow room with staircase and hardwood floors"),
    image("main", "07-photo-07.jpg", "Cobalt-blue room with hardwood floors"),
    image("main", "08-photo-08.jpg", "Yellow room with staircase and windows"),
  ],
};
