import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-havertown-march-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-havertown-march-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-havertown-march-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-havertown-march-2022",
  title: "A Charming Cottage with a Knotty-Pine Sunroom — Havertown",
  description:
    "Photography of a charming cottage-style home with a knotty-pine sunroom, a bright dining room and a green, tree-lined backyard in Havertown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-21",
      source: { system: "hdphotohub", siteId: 511683 },
    },
  ],

  locality: "Havertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Havertown home in March 2022.",
    "Standouts include a light-filled dining room, a white-tiled bath and a sunroom wrapped in knotty-pine paneling and windows that looks out to a lush lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Lamp post and house sign in front of spring shrubs"),
    image("main", "02-photo-02.jpg", "Front of the cottage-style home with a gabled roof"),
    image("main", "03-photo-03.jpg", "Dining room with a long table and white chairs by tall windows"),
    image("main", "04-photo-04.jpg", "White tiled shower with chrome fixtures"),
    image("main", "05-photo-05.jpg", "Knotty-pine sunroom with windows on three sides"),
    image("main", "06-photo-06.jpg", "Green backyard lawn lined with tall evergreens"),
    image("main", "07-photo-07.jpg", "Rear of the home across the lawn"),
    image("main", "08-photo-08.jpg", "Knotty-pine sunroom furnished with a cushioned sofa"),
  ],
};
