import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-morrisville-january-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-morrisville-january-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-morrisville-january-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-morrisville-january-2023",
  title: "A Stately Colonial with a Media Room — Morrisville",
  description:
    "Real estate photography of a stately colonial with a finished lower level and an open family room in Morrisville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-06",
      source: { system: "hdphotohub", siteId: 823844 },
    },
  ],

  locality: "Morrisville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Morrisville, PA home in January 2023.",
    "Highlights include a two-story colonial with a manicured lawn, a finished lower level with a home office and media area, a family room with a fireplace and a primary bath with a soaking tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Two-story colonial with a manicured front lawn"),
    image("main", "02-photo-02.jpg", "Lower-level home office with a desk and patterned rug"),
    image("main", "03-photo-03.jpg", "Finished lower level with a wall-mounted TV and a bar area"),
    image("main", "04-photo-04.jpg", "Family room with a fireplace, built-ins and leather sectional"),
    image("main", "05-photo-05.jpg", "Kitchen with white cabinets, a granite island and a stone fireplace"),
    image("main", "06-photo-06.jpg", "Primary bedroom with grey carpet and a bed by the windows"),
    image("main", "07-photo-07.jpg", "Primary bath with a soaking tub and glass shower"),
    image("main", "08-photo-08.jpg", "Rear of the home with a deck and wide lawn"),
  ],
};
