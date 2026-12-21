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
    "Interior and exterior photography of a restaurant on West State Street in Doylestown, PA, with a glass-roofed heated patio, a long bar and warm dining rooms, photographed by OM Media.",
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
    "OM Media photographed this State Street restaurant in Doylestown in February 2025.",
    "The photos show the shingled street front, an ivy-covered patio entrance, a glass-roofed terrace with a bar, leather bar stools under globe lights and bright dining rooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Restaurant street front with shingle siding and planters"),
    image("main", "02-photo-02.jpg", "Gated patio entrance framed by ivy"),
    image("main", "03-photo-03.jpg", "Glass-roofed patio with dining tables and ivy walls"),
    image("main", "04-photo-04.jpg", "Bar with leather stools beneath globe pendant lights"),
    image("main", "05-photo-05.jpg", "Long bar with orange leather stools and dining area"),
    image("main", "06-photo-06.jpg", "Glass-roofed dining terrace with set tables"),
    image("main", "07-photo-07.jpg", "Dining room with a staircase and wood furniture"),
    image("main", "08-photo-08.jpg", "Bar with backlit bottle shelves and leather stools"),
  ],
};
