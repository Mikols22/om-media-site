import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-coatesville-october-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-coatesville-october-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-coatesville-october-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-coatesville-october-2024",
  title: "A Fresh White Cape with a Long Deck — Coatesville",
  description:
    "Real estate photography of a freshly renovated white Cape Cod home with a long side deck in Coatesville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-10",
      source: { system: "hdphotohub", siteId: 1775703 },
    },
  ],

  locality: "Coatesville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Coatesville home in October 2024.",
    "The photos show a crisp white exterior, light-filled rooms with wood-look floors, an open kitchen with stainless appliances, a ceiling-fan bedroom and a long deck along the side of the house.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White Cape Cod home with a front lawn under a blue sky"),
    image("main", "02-photo-02.jpg", "Living room with a dark front door, light floors and two windows"),
    image("main", "03-photo-03.jpg", "Open kitchen with white cabinets, stainless appliances and an island"),
    image("main", "04-photo-04.jpg", "Hallway with white doors and light wood-look floors"),
    image("main", "05-photo-05.jpg", "Bedroom with a ceiling fan and light floors"),
    image("main", "06-photo-06.jpg", "Long gray deck running along the side of the house"),
    image("main", "07-photo-07.jpg", "Attic bedroom with sloped ceilings and light floors"),
    image("main", "08-photo-08.jpg", "Rear of the home with a covered porch and lawn"),
  ],
};
