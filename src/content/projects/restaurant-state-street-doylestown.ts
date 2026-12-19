import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/restaurant-state-street-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/restaurant-state-street-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/restaurant-state-street-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "restaurant-state-street-doylestown",
  title: "A Restaurant on State Street — Doylestown",
  description:
    "A restaurant on West State Street in Doylestown with an enclosed patio — the rooms, the bar and the outdoor dining.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-21",
      source: { system: "hdphotohub", siteId: 2001228 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],


  intro: [
    "The patio is the draw here, so it leads: a glazed, heated terrace with a bar, followed by the dining rooms inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Restaurant on State Street — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Restaurant on State Street — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Restaurant on State Street — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Restaurant on State Street — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Restaurant on State Street — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Restaurant on State Street — Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "A Restaurant on State Street — Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "A Restaurant on State Street — Doylestown — photo 8"),
  ],
};
