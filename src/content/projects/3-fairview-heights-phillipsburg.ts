import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3-fairview-heights-phillipsburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3-fairview-heights-phillipsburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3-fairview-heights-phillipsburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3-fairview-heights-phillipsburg",
  title: "3 Fairview Heights, Phillipsburg",
  description:
    "Real estate photography of 3 Fairview Heights, a classic home with a fireplace living room and Delaware River views in Phillipsburg, NJ, listed by Devon LeCompte and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-15",
      source: { system: "hdphotohub", siteId: 1137803 },
    },
  ],

  address: "3 Fairview Heights, Phillipsburg, NJ",
  locality: "Phillipsburg, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 3 Fairview Heights in September 2023.",
    "The photos show an aerial view over the river and bridge, a wood staircase, a living room with a white fireplace and leather sectional, a kitchen with a gas range and tiled hood, bright bedrooms and the home on its hillside lot.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home with the Delaware River and a bridge beyond"),
    image("main", "02-photo-02.jpg", "Entry with a wood staircase and radiator"),
    image("main", "03-photo-03.jpg", "Living room with a white fireplace and leather sectional"),
    image("main", "04-photo-04.jpg", "Kitchen with a gas range, tiled hood and windows"),
    image("main", "05-photo-05.jpg", "Bedroom with a dark dresser and window"),
    image("main", "06-photo-06.jpg", "Bedroom with gold curtains and wood floors"),
    image("main", "07-photo-07.jpg", "Aerial view of the home on its hillside"),
    image("main", "08-photo-08.jpg", "Detached garage with an arched window"),
  ],
};
