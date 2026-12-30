import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-birdsboro-january-2022";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-birdsboro-january-2022/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-birdsboro-january-2022.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-birdsboro-january-2022",
  title: "A Fresh Two-Story Colonial — Birdsboro",
  description:
    "Photography of a two-story colonial home in Birdsboro, PA, with new wood-look floors, bright white rooms and a staged dining room, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-28",
      source: { system: "hdphotohub", siteId: 458748 },
    },
  ],

  locality: "Birdsboro, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Birdsboro home in January 2022. The photos show a dormered colonial facade, freshly painted white rooms with new flooring and an open dining area under a modern rectangular pendant.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story colonial with dormers, a red front door and a light dusting of snow"),
    image("main", "02-photo-02.jpg", "Empty dining room with wood-look flooring and a rectangular pendant"),
    image("main", "03-photo-03.jpg", "Dining room with a door to the backyard and a view into the kitchen"),
    image("main", "04-photo-04.jpg", "Walk-in closet with white walls and grey carpet"),
    image("main", "05-photo-05.jpg", "Bedroom with grey carpet and white closet doors"),
    image("main", "06-photo-06.jpg", "Staged dining room with a dark table and white chairs open to the kitchen"),
    image("main", "07-photo-07.jpg", "Walk-in closet with hanging rods on both sides"),
    image("main", "08-photo-08.jpg", "Finished attic room with a sloped ceiling and grey carpet"),
  ],
};
