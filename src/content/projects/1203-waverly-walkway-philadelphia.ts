import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1203-waverly-walkway-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1203-waverly-walkway-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1203-waverly-walkway-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1203-waverly-walkway-philadelphia",
  title: "1203 Waverly Walkway, Philadelphia",
  description:
    "Real estate photography of 1203 Waverly Walkway, a brick home on a quiet pedestrian walkway with red shutters and a private patio in Philadelphia, PA, listed by Ryan Cortez. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-11",
      source: { system: "hdphotohub", siteId: 220979 },
    },
  ],

  address: "1203 Waverly Walkway, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1203 Waverly Walkway for Ryan Cortez in March 2021.",
    "The photos show the brick-paved walkway, red-shuttered entry, a kitchen with wood cabinetry and a colourful, cheerful bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick-paved walkway lined with brick homes and greenery"),
    image("main", "02-photo-02.jpg", "Brick home with red shuttered doors and a dormer"),
    image("main", "03-photo-03.jpg", "Red door and house number plaque on the brick facade"),
    image("main", "04-photo-04.jpg", "Bathroom with a white vanity and framed art"),
    image("main", "05-photo-05.jpg", "Kitchen with light wood cabinets opening to the living area"),
    image("main", "06-photo-06.jpg", "Patio with a wood slat wall and a landscape mural"),
    image("main", "07-photo-07.jpg", "Bedroom with a grey bed, yellow pillow and large window"),
    image("main", "08-photo-08.jpg", "Colourful bedroom with bunting, cubby shelves and a patterned rug"),
  ],
};
