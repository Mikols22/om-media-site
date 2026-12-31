import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-newtown-september-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-newtown-september-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-newtown-september-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-newtown-september-2021",
  title: "A Fresh, Bright Townhome — Newtown",
  description:
    "Real estate photography of a freshly updated townhome with hardwood floors, a white kitchen and a private deck in Newtown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-17",
      source: { system: "hdphotohub", siteId: 374843 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Newtown townhome in September 2021. The photos show gleaming hardwood floors, a white kitchen with stainless appliances, built-in shelving and a private deck framed by greenery.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-storey townhomes with manicured shrubs and a parking court"),
    image("main", "02-photo-02.jpg", "Private wood deck with a privacy fence and lush hedge"),
    image("main", "03-photo-03.jpg", "Open room with hardwood floors and blue built-in shelving"),
    image("main", "04-photo-04.jpg", "White kitchen with stainless appliances and a window over the sink"),
    image("main", "05-photo-05.jpg", "Bathroom with a wood vanity, large mirror and bright window"),
    image("main", "06-photo-06.jpg", "Bedroom with hardwood floors, a ceiling fan and built-in shelves"),
    image("main", "07-photo-07.jpg", "Laundry area with a washer, dryer and wood cabinets"),
    image("main", "08-photo-08.jpg", "Shared green lawn with mature trees and a walking path"),
  ],
};
