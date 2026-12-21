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
    "Interior and exterior photography of a white kitchen with a long table-style island, a navy-accented living room and a multi-level deck above the woods in New Hope, PA, built by Zaveta Custom Homes and photographed by OM Media.",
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
    "OM Media photographed this Zaveta Custom Homes project in New Hope in July 2025.",
    "The photos show a white kitchen with a long island, upholstered stools and pendant lights, a living room with a navy feature wall and fireplace, and a deck stepping down to a wooded garden.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White kitchen with a long island, upholstered bar stools and glass pendant lights"),
    image("main", "02-photo-02.jpg", "Living room with a white fireplace set into a navy feature wall and built-in shelves"),
    image("main", "03-photo-03.jpg", "Sitting room under an arched window with cream sofas and a patterned rug"),
    image("main", "04-photo-04.jpg", "Rear of the home with multi-level decks above a wooded garden"),
    image("main", "05-photo-05.jpg", "Kitchen island with cream stools, stainless appliances and white cabinetry"),
    image("main", "06-photo-06.jpg", "Navy kitchen island beneath a wall of windows looking out to the trees"),
    image("main", "07-photo-07.jpg", "Back of the house with stone landscaping, decks and a lush green yard"),
    image("main", "08-photo-08.jpg", "White kitchen with a long island and pendant lights, seen from the dining end"),
  ],
};
