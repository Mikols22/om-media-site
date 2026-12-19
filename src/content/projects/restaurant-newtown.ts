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
    "A restaurant on State Street in Newtown, decked out for the holidays — the bar, cocktails and desserts.",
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
    "A winter shoot timed for the holiday menu: the long bar in its seasonal dress, festive cocktails and a run of plated desserts.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Restaurant and Bar — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Restaurant and Bar — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Restaurant and Bar — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Restaurant and Bar — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Restaurant and Bar — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Restaurant and Bar — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Restaurant and Bar — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Restaurant and Bar — Newtown — photo 8"),
  ],
};
