import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-pottstown-october-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-pottstown-october-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-pottstown-october-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-pottstown-october-2021",
  title: "A Cheerful Family Colonial — Pottstown",
  description:
    "Photography of a two-story colonial in Pottstown, PA, with a bright open kitchen, a navy-panelled sunroom and a large fenced yard, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-25",
      source: { system: "hdphotohub", siteId: 411657 },
    },
  ],

  locality: "Pottstown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Pottstown home in October 2021. The photos show a white living room with a fireplace, a kitchen with red bar stools, a navy beadboard sunroom and a deck with a gazebo overlooking a big green yard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White living room with a fireplace and grey sectional"),
    image("main", "02-photo-02.jpg", "Kitchen with red bar stools and sliding doors to the deck"),
    image("main", "03-photo-03.jpg", "Dining area with a chandelier and an arched doorway"),
    image("main", "04-photo-04.jpg", "Pink vanity room with a Hollywood-style mirror"),
    image("main", "05-photo-05.jpg", "Sunroom with navy beadboard walls and hardwood floors"),
    image("main", "06-photo-06.jpg", "Deck with a grill and a red gazebo behind the home"),
    image("main", "07-photo-07.jpg", "Aerial view of the home and large fenced yard"),
    image("main", "08-photo-08.jpg", "Aerial view of the neighbourhood and yard"),
  ],
};
