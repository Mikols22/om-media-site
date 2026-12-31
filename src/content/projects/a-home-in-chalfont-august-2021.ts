import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-chalfont-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-chalfont-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-chalfont-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-chalfont-august-2021",
  title: "A Stone-Front New Construction Home — Chalfont",
  description:
    "Real estate photography of a stone-front home with an open-plan kitchen, built-in bar and patio in Chalfont, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-05",
      source: { system: "hdphotohub", siteId: 333483 },
    },
  ],

  locality: "Chalfont, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Chalfont home in August 2021. The photos show a stone-and-siding facade, a living room with a statement chandelier, an open kitchen and dining area, a built-in bar and a back patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone and siding home with a landscaped front lawn"),
    image("main", "02-photo-02.jpg", "Living room with a chandelier, staircase and warm furnishings"),
    image("main", "03-photo-03.jpg", "Open kitchen and dining area with a large island"),
    image("main", "04-photo-04.jpg", "Built-in bar with glass shelves and white cabinetry"),
    image("main", "05-photo-05.jpg", "Bathroom with double vanities and white cabinets"),
    image("main", "06-photo-06.jpg", "Nursery with pink accents and a large window"),
    image("main", "07-photo-07.jpg", "Rear of the home with a deck and green lawn"),
    image("main", "08-photo-08.jpg", "Back patio with outdoor furniture"),
  ],
};
