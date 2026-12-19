import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-deck-new-hope-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-deck-new-hope-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-deck-new-hope-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-deck-new-hope-zaveta",
  title: "A Kitchen and Deck — New Hope",
  description:
    "A kitchen with a long table-island and a deck over the woods in New Hope, by Zaveta Custom Homes.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2025",
      date: "2025-07-16",
      source: { system: "hdphotohub", siteId: 2261311 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "A family kitchen open to a sunroom and a deck looking into the trees.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Kitchen and Deck — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A Kitchen and Deck — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A Kitchen and Deck — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A Kitchen and Deck — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A Kitchen and Deck — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A Kitchen and Deck — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A Kitchen and Deck — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A Kitchen and Deck — New Hope — photo 8"),
  ],
};
