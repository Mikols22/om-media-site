import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/480-morris-rd-blue-bell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/480-morris-rd-blue-bell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/480-morris-rd-blue-bell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "480-morris-rd-blue-bell",
  title: "480 Morris Rd, Blue Bell",
  description:
    "Real estate photography of 480 Morris Rd, a brick farmhouse with a wraparound porch, marble bath and stone wine cellar in Blue Bell, PA, listed by Wendie Steffens and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-10",
      source: { system: "hdphotohub", siteId: 921391 },
    },
  ],

  address: "480 Morris Rd, Blue Bell, PA",
  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Blue Bell listing in May 2023.",
    "The photos show a brick home with a wraparound porch on a curving drive, a wallpapered entry with a black door, a library with built-ins, a marble bath with freestanding tub and an arched stone wine cellar.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick farmhouse with wraparound porch and curving drive"),
    image("main", "02-photo-02.jpg", "Entry with black door and patterned wallpaper"),
    image("main", "03-photo-03.jpg", "Bar nook with exposed brick and pendant"),
    image("main", "04-photo-04.jpg", "Library with built-in bookshelves"),
    image("main", "05-photo-05.jpg", "Marble bathroom with freestanding tub and glass shower"),
    image("main", "06-photo-06.jpg", "Bedroom with wood armoire and windows"),
    image("main", "07-photo-07.jpg", "Stone wine cellar with arched ceiling"),
    image("main", "08-photo-08.jpg", "Dog resting in the grass beneath a tree"),
  ],
};
