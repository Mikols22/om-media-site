import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-stockton-may-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-stockton-may-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-stockton-may-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-stockton-may-2022",
  title: "A Stone Cottage in a Woodland Garden — Stockton",
  description:
    "Interior, exterior and aerial photography of a stone home with a pool and woodland gardens in Stockton, NJ, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-30",
      source: { system: "hdphotohub", siteId: 589165 },
    },
  ],

  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Stockton home in May 2022.",
    "The photos show the property tucked in the woods, a pool terrace, stone garden steps, a vaulted stone-walled great room, a dining room with a stone hearth, exposed beams and a bright sunroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home among the trees"),
    image("main", "02-photo-02.jpg", "Pool and stone terrace surrounded by greenery"),
    image("main", "03-photo-03.jpg", "Stone cottage with garden steps"),
    image("main", "04-photo-04.jpg", "Vaulted great room with stone walls and a fireplace"),
    image("main", "05-photo-05.jpg", "Dining room with a stone hearth and wood stove"),
    image("main", "06-photo-06.jpg", "Room with exposed beams and hardwood floors"),
    image("main", "07-photo-07.jpg", "Sunroom with windows and a long table"),
    image("main", "08-photo-08.jpg", "Lawn and gardens beside the home"),
  ],
};
