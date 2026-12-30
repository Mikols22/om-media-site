import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-jenkintown-october-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-jenkintown-october-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-jenkintown-october-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-jenkintown-october-2021",
  title: "A Mid-Century Modern Retreat — Jenkintown",
  description:
    "Photography of a mid-century modern stone home with a fireplace, a jetted tub and wooded gardens in Jenkintown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-14",
      source: { system: "hdphotohub", siteId: 393301 },
    },
  ],

  locality: "Jenkintown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Jenkintown home in October 2021. The photos show a low stone and wood house among mature trees, a living room with a picture window and fireplace, a spa-style bath and a starburst door detail.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Low stone and wood home with a driveway"),
    image("main", "02-photo-02.jpg", "House number plaque on a stone wall"),
    image("main", "03-photo-03.jpg", "Garden path between trees and shrubs"),
    image("main", "04-photo-04.jpg", "Living room with a picture window, fireplace and wood panelling"),
    image("main", "05-photo-05.jpg", "Bathroom with a jetted tub and wood cabinetry"),
    image("main", "06-photo-06.jpg", "Kitchen sink beneath a window with hanging plants"),
    image("main", "07-photo-07.jpg", "Utility room with mechanical equipment"),
    image("main", "08-photo-08.jpg", "Wood door with a starburst ornament"),
  ],
};
