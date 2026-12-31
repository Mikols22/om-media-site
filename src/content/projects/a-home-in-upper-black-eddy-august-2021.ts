import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-upper-black-eddy-august-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-upper-black-eddy-august-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-upper-black-eddy-august-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-upper-black-eddy-august-2021",
  title: "A Knotty-Pine Tavern Property — Upper Black Eddy",
  description:
    "Photography of a property with a knotty-pine bar room, booth seating and a commercial kitchen beside a creek in Upper Black Eddy, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-04",
      source: { system: "hdphotohub", siteId: 339078 },
    },
  ],

  locality: "Upper Black Eddy, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Upper Black Eddy property in August 2021. The photos show the white building on its corner lot, warm knotty-pine bar and dining rooms, a stainless commercial kitchen and a creek on the grounds.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White building on a corner lot under a blue sky"),
    image("main", "02-photo-02.jpg", "Side view of the building and lot"),
    image("main", "03-photo-03.jpg", "Knotty-pine bar room with high-top tables and stools"),
    image("main", "04-photo-04.jpg", "Wood booth seating beneath framed pictures"),
    image("main", "05-photo-05.jpg", "Washroom with white panelling and a pedestal sink"),
    image("main", "06-photo-06.jpg", "Vaulted knotty-pine bar with stools and a long bar counter"),
    image("main", "07-photo-07.jpg", "Commercial kitchen with stainless equipment and checkerboard floor"),
    image("main", "08-photo-08.jpg", "Creek bordered by trees on the property"),
  ],
};
