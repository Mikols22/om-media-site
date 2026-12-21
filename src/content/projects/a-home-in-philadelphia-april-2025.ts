import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-april-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-april-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-april-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-april-2025",
  title: "A Garden Colonial with a Glass-Tiled Pool — Philadelphia",
  description:
    "Real estate photography of a stately brick colonial with a screened porch, lush gardens and a blue pool in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-24",
      source: { system: "hdphotohub", siteId: 2128780 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia colonial in April 2025.",
    "The photos show an arched entry with a white staircase, a screened porch facing the garden, a dining room with black-framed windows, a circular drive and a pool surrounded by spring plantings.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with a green lawn and spring trees"),
    image("main", "02-photo-02.jpg", "Arched entry opening to a white staircase"),
    image("main", "03-photo-03.jpg", "Screened porch with seating facing the garden"),
    image("main", "04-photo-04.jpg", "Dining room with a long table and black-framed doors"),
    image("main", "05-photo-05.jpg", "White staircase with natural wood treads"),
    image("main", "06-photo-06.jpg", "Circular driveway with a lamppost among flowering trees"),
    image("main", "07-photo-07.jpg", "Aerial view of the pool surrounded by gardens"),
    image("main", "08-photo-08.jpg", "Brick façade with a slate roof and flowering redbud"),
  ],
};
