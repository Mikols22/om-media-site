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
  title: "A Multi-Level Pool Terrace — Newtown",
  description:
    "Outdoor living photography of a multi-level deck and pool terrace in Newtown, PA, built by Woodsmith Construction and photographed by OM Media.",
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
    "OM Media photographed this Newtown pool and deck by Woodsmith Construction in July 2022.",
    "The photos show a rectangular pool with a spa, a covered lower patio with lounge seating, stone-edged planting beds and the deck stepping down from the house to open lawns.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Pool and deck set among open lawns"),
    image("main", "02-photo-02.jpg", "Aerial view of the pool beside the house"),
    image("main", "03-photo-03.jpg", "Multi-level deck above the pool and spa"),
    image("main", "04-photo-04.jpg", "Covered patio with seating looking out to the pool"),
    image("main", "05-photo-05.jpg", "Pool with stone edging and landscaped beds"),
    image("main", "06-photo-06.jpg", "Pool with lounge chairs and an umbrella"),
    image("main", "07-photo-07.jpg", "Rear of the house with decks above the pool"),
    image("main", "08-photo-08.jpg", "Pool and lawn seen from across the yard"),
  ],
};
