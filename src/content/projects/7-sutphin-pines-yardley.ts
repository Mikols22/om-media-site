import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-sutphin-pines-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-sutphin-pines-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-sutphin-pines-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-sutphin-pines-yardley",
  title: "7 Sutphin Pines, Yardley",
  description:
    "Real estate photography of 7 Sutphin Pines, a colonial-style townhome with a brick patio in Yardley, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-28",
      source: { system: "hdphotohub", siteId: 1335731 },
    },
  ],

  address: "7 Sutphin Pines, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7 Sutphin Pines in February 2024.",
    "The photos show a townhome with a red front door, a white kitchen with patterned wallpaper, a bright bath, a hallway with built-in bookshelves, a wood staircase and a private brick patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome with black shutters and a front door"),
    image("main", "02-photo-02.jpg", "Townhome front entry with a lantern"),
    image("main", "03-photo-03.jpg", "White kitchen with patterned wallpaper"),
    image("main", "04-photo-04.jpg", "Bathroom with a glass shower door"),
    image("main", "05-photo-05.jpg", "Powder room with botanical wallpaper"),
    image("main", "06-photo-06.jpg", "Hallway with built-in bookshelves"),
    image("main", "07-photo-07.jpg", "Wood staircase with white railings"),
    image("main", "08-photo-08.jpg", "Brick patio surrounded by shrubs"),
  ],
};
