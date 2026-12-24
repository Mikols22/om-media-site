import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-washington-crossing-september-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-washington-crossing-september-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-washington-crossing-september-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-washington-crossing-september-2023",
  title: "A Classic Brick Colonial — Washington Crossing",
  description:
    "Photography of a classic brick colonial with a white kitchen, a brick-walled patio and an outdoor fireplace in Washington Crossing, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-21",
      source: { system: "hdphotohub", siteId: 1137279 },
    },
  ],

  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Washington Crossing home in September 2023.",
    "The photos show a brick colonial behind a garden wall, a staircase with built-in shelves, a white kitchen with stainless appliances, a family room with a brick fireplace and wood cabinetry and a patio with an outdoor fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial behind a low brick garden wall"),
    image("main", "02-photo-02.jpg", "Staircase beside built-in white shelves"),
    image("main", "03-photo-03.jpg", "White kitchen with stainless appliances"),
    image("main", "04-photo-04.jpg", "Bathroom vanity with a granite top and wood mirror"),
    image("main", "05-photo-05.jpg", "Family room with a brick fireplace and colourful sofa"),
    image("main", "06-photo-06.jpg", "Bathroom with a wood vanity and towel bar"),
    image("main", "07-photo-07.jpg", "Bedroom with a sloped ceiling and patterned rug"),
    image("main", "08-photo-08.jpg", "Stone patio with a brick outdoor fireplace among trees"),
  ],
};
