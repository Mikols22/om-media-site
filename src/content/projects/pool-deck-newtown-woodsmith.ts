import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/pool-deck-newtown-woodsmith";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/pool-deck-newtown-woodsmith/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/pool-deck-newtown-woodsmith.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "pool-deck-newtown-woodsmith",
  title: "A Pool and Deck — Newtown",
  description:
    "A multi-level deck and pool terrace in Newtown by Woodsmith Construction.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-12",
      source: { system: "hdphotohub", siteId: 594743 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Woodsmith Construction",
      role: "Builder",
    },
  ],

  intro: [
    "Decks stepping down from the house to a pool and lawn, photographed from the air.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Pool and Deck — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Pool and Deck — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Pool and Deck — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Pool and Deck — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Pool and Deck — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Pool and Deck — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Pool and Deck — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Pool and Deck — Newtown — photo 8"),
  ],
};
