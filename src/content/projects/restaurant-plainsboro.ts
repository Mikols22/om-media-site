import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/restaurant-plainsboro";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/restaurant-plainsboro/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/restaurant-plainsboro.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "restaurant-plainsboro",
  title: "A Restaurant — Plainsboro",
  description:
    "A modern restaurant in Plainsboro — the dining room, the bar and the counter seating.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-26",
      source: { system: "hdphotohub", siteId: 351570 },
    },
  ],

  locality: "Plainsboro, NJ",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],


  intro: [
    "A contemporary room of warm light and dark finishes, photographed empty and ready for service.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Restaurant — Plainsboro — photo 1"),
    image("main", "02-photo-02.jpg", "A Restaurant — Plainsboro — photo 2"),
    image("main", "03-photo-03.jpg", "A Restaurant — Plainsboro — photo 3"),
    image("main", "04-photo-04.jpg", "A Restaurant — Plainsboro — photo 4"),
    image("main", "05-photo-05.jpg", "A Restaurant — Plainsboro — photo 5"),
    image("main", "06-photo-06.jpg", "A Restaurant — Plainsboro — photo 6"),
  ],
};
