import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1300-dogwood-st-langhorne";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1300-dogwood-st-langhorne/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1300-dogwood-st-langhorne.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1300-dogwood-st-langhorne",
  title: "1300 Dogwood St., Langhorne",
  description:
    "Real estate photography of 1300 Dogwood St., a wooded property with an in-ground pool, A-frame addition and golf-course surroundings in Langhorne, PA, listed by Dave Marcolla. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-31",
      source: { system: "hdphotohub", siteId: 232695 },
    },
  ],

  address: "1300 Dogwood St., Langhorne, PA",
  locality: "Langhorne, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dave Marcolla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1300 Dogwood St. for Dave Marcolla in March 2021.",
    "Standout features include a pool set among the trees, a loft with a ladder and wood-panelled walls, a fireplace living room and aerial views over the neighbouring greens.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Curving driveway and stone wall leading to the home among tall trees"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets and skylights"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace, comfortable sofas and a wall of windows"),
    image("main", "04-photo-04.jpg", "Loft space with a wooden ladder and warm orange walls"),
    image("main", "05-photo-05.jpg", "Bathroom with a jetted tub, round mirrors and wood-panelled wall"),
    image("main", "06-photo-06.jpg", "Blue in-ground pool surrounded by trees and lawn"),
    image("main", "07-photo-07.jpg", "Aerial view of the A-frame and main house beside the pool"),
    image("main", "08-photo-08.jpg", "Aerial view of the property next to golf course greens"),
  ],
};
