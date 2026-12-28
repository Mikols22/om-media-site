import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/sunroom-kitchen-newtown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/sunroom-kitchen-newtown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/sunroom-kitchen-newtown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "sunroom-kitchen-newtown-gemmi",
  title: "A Garden-View Sunroom and Kitchen — Newtown",
  description:
    "Interior photography of a renovated kitchen and sunroom in Newtown, PA, built by Gemmi Construction with interiors by Bare Root Designs, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-15",
      source: { system: "hdphotohub", siteId: 662777 },
    },
    {
      id: "s643129",
      label: "July 2022",
      date: "2022-07-01",
      source: { system: "hdphotohub", siteId: 643129 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Designs",
    },
  ],

  intro: [
    "OM Media photographed this Newtown kitchen and sunroom in July 2022.",
    "The photos show a white kitchen with a warm wood island and lantern pendants, a sunroom with a green sofa and walls of windows, a blue-green hallway, a tiled backsplash with a bridge faucet and a stone fireplace with a timber mantel.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with a wood island and lantern pendants"),
    image("main", "02-photo-02.jpg", "Island seating beside the kitchen counter"),
    image("main", "03-photo-03.jpg", "Kitchen opening to a dining area"),
    image("main", "04-photo-04.jpg", "Hallway with blue-green walls and a patterned runner"),
    image("main", "05-photo-05.jpg", "Sunroom with a green sofa and walls of windows"),
    image("main", "06-photo-06.jpg", "Kitchen island with a white counter and wood base"),
    image("main", "07-photo-07.jpg", "Patterned wallpaper in a powder room"),
    image("main", "08-photo-08.jpg", "Entry nook with a bench and framed art"),
    image("s643129", "01-photo-01.jpg", "Window seat beside French doors and a wall clock"),
    image("s643129", "02-photo-02.jpg", "Kitchen with a range and lantern pendants"),
    image("s643129", "03-photo-03.jpg", "Blue glass tile backsplash with a bridge faucet"),
    image("s643129", "04-photo-04.jpg", "Timber mantel above a stone fireplace"),
    image("s643129", "05-photo-05.jpg", "Wood dining table beside the kitchen island"),
    image("s643129", "06-photo-06.jpg", "White kitchen with a wood island and window views"),
    image("s643129", "07-photo-07.jpg", "Mudroom with white cabinets and slate floor"),
    image("s643129", "08-photo-08.jpg", "Doorway with a blue door and white trim"),
  ],
};
