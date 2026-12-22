import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/garden-room-newtown-armitage";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/garden-room-newtown-armitage/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/garden-room-newtown-armitage.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "garden-room-newtown-armitage",
  title: "A Garden Room and Pool House — Newtown",
  description:
    "Photography of a bird-and-branch wallpapered garden room and a black pool house in the woods in Newtown, PA, designed by Armitage Interiors and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2024",
      date: "2024-11-14",
      source: { system: "hdphotohub", siteId: 1834336 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Armitage Interiors",
      role: "Interior Designer",
    },
  ],

  intro: [
    "OM Media photographed this Newtown garden room and pool house for Armitage Interiors in November 2024.",
    "The photos show a black pool house among autumn trees, a banquette dining nook, botanical wallpaper on walls and ceiling, a patterned stone floor and bright, layered seating areas.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Black pool house with an open glass wall set among autumn trees"),
    image("main", "02-photo-02.jpg", "Banquette dining nook with a round table and window"),
    image("main", "03-photo-03.jpg", "Garden room with botanical wallpaper and upholstered chairs"),
    image("main", "04-photo-04.jpg", "Decorative wall panel with stacked tile insets"),
    image("main", "05-photo-05.jpg", "Close-up of a brass bird sculpture on a shelf"),
    image("main", "06-photo-06.jpg", "Patterned stone floor with a bird inlay"),
    image("main", "07-photo-07.jpg", "Garden room with a banquette, round table and wallpapered walls"),
    image("main", "08-photo-08.jpg", "Garden room with wallpapered ceiling, sofa and armchairs"),
  ],
};
