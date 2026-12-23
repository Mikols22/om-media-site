import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-new-hope-may-2024";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-new-hope-may-2024/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-new-hope-may-2024.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-new-hope-may-2024",
  title: "A Stone Estate with a Resort-Style Pool — New Hope",
  description:
    "Real estate photography of a stone estate with a pool, waterfall and stone pavilion in New Hope, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-13",
      source: { system: "hdphotohub", siteId: 1467477 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this New Hope home in May 2024.",
    "The photos show a stone-and-stucco facade, a range set into a carved hood, a spa-like bath with arched windows, a blue-accented sitting room and a resort-style backyard with a pool, waterfall and covered stone pavilion.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone and stucco home with a circular drive and gardens"),
    image("main", "02-photo-02.jpg", "Kitchen range beneath an arched hood with white cabinets"),
    image("main", "03-photo-03.jpg", "Bathroom with a soaking tub, arched windows and double vanity"),
    image("main", "04-photo-04.jpg", "Vanity with a framed mirror and arched window"),
    image("main", "05-photo-05.jpg", "Sitting room with blue chairs and a fireplace through an arched doorway"),
    image("main", "06-photo-06.jpg", "Backyard pool with a waterfall and stone patio"),
    image("main", "07-photo-07.jpg", "Covered stone pavilion with lounge seating beside the pool"),
    image("main", "08-photo-08.jpg", "Aerial view of the home and pool surrounded by trees"),
  ],
};
