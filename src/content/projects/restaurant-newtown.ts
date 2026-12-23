import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/restaurant-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/restaurant-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/restaurant-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "restaurant-newtown",
  title: "A Restaurant and Bar — Newtown",
  description:
    "Holiday food and interior photography of a restaurant and bar on State Street in Newtown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2023",
      date: "2023-12-12",
      source: { system: "hdphotohub", siteId: 1238374 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],


  intro: [
    "OM Media photographed this Newtown restaurant in December 2023.",
    "The photos show a festive bar decked with wreaths, elegantly plated dishes and desserts, and the restaurant's welcoming storefront on State Street.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Bar with high stools and holiday wreaths"),
    image("main", "02-photo-02.jpg", "Wreath on a window beside the bar"),
    image("main", "03-photo-03.jpg", "Plated bites on a dark board"),
    image("main", "04-photo-04.jpg", "Beet and citrus salad on a dark plate"),
    image("main", "05-photo-05.jpg", "Sliced meat with orange and greens"),
    image("main", "06-photo-06.jpg", "Dessert topped with crumble in a dark dish"),
    image("main", "07-photo-07.jpg", "Restaurant storefront with holiday greenery"),
    image("main", "08-photo-08.jpg", "Entrance with evergreens and a lamppost"),
  ],
};
