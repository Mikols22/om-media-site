import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-dresher-june-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-dresher-june-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-dresher-june-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-dresher-june-2021",
  title: "A Split-Level Home with a Marble Bath — Dresher",
  description:
    "Photography of a split-level home with a hillside lawn, bright living space and marble-tiled bathrooms in Dresher, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-14",
      source: { system: "hdphotohub", siteId: 293484 },
    },
  ],

  locality: "Dresher, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Dresher home in June 2021.",
    "A white hanging egg chair on the porch, an open kitchen and living area, and two marble-tiled bathrooms stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Split-level home above a sloping green lawn"),
    image("main", "02-photo-02.jpg", "White hanging egg chair on the porch"),
    image("main", "03-photo-03.jpg", "Kitchen with light cabinets, stainless appliances and an armchair"),
    image("main", "04-photo-04.jpg", "Stairway with wood treads and white railings"),
    image("main", "05-photo-05.jpg", "Walk-in shower with marble tile and a niche"),
    image("main", "06-photo-06.jpg", "Side view of the home among mature trees"),
    image("main", "07-photo-07.jpg", "Living room with a grey sofa, wall TV and light wood floors"),
    image("main", "08-photo-08.jpg", "Bathroom with marble tile and a pedestal sink"),
  ],
};
