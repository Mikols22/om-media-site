import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/313-29th-st-s-brigantine";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/313-29th-st-s-brigantine/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/313-29th-st-s-brigantine.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "313-29th-st-s-brigantine",
  title: "313 29th St S, Brigantine",
  description:
    "313 29th St S in Brigantine — listing photography for Maryanne Gallagher, August 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2021",
      date: "2021-08-20",
      source: { system: "hdphotohub", siteId: 349110 },
    },
  ],

  address: "313 29th St S, Brigantine, NJ",
  locality: "Brigantine, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Maryanne Gallagher",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Maryanne Gallagher's listing in August 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "313 29th St S, Brigantine — photo 1"),
    image("main", "02-photo-02.jpg", "313 29th St S, Brigantine — photo 2"),
    image("main", "03-photo-03.jpg", "313 29th St S, Brigantine — photo 3"),
    image("main", "04-photo-04.jpg", "313 29th St S, Brigantine — photo 4"),
    image("main", "05-photo-05.jpg", "313 29th St S, Brigantine — photo 5"),
    image("main", "06-photo-06.jpg", "313 29th St S, Brigantine — photo 6"),
    image("main", "07-photo-07.jpg", "313 29th St S, Brigantine — photo 7"),
    image("main", "08-photo-08.jpg", "313 29th St S, Brigantine — photo 8"),
  ],
};
