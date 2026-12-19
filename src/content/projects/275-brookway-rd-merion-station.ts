import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/275-brookway-rd-merion-station";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/275-brookway-rd-merion-station/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/275-brookway-rd-merion-station.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "275-brookway-rd-merion-station",
  title: "275 Brookway Rd, Merion Station",
  description:
    "A fully renovated house in Merion Station — a white oak kitchen with a big island, a curving stair, and baths in blue tile and brass.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-10-29",
      source: { system: "hdphotohub", siteId: 2631176 },
    },
  ],

  address: "275 Brookway Rd, Merion Station, PA",
  locality: "Merion Station, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lorna Isen",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A complete renovation photographed empty, so the finishes carry the set: white oak cabinetry with a professional range, a marble fireplace, a primary bath in blue tile with brass fittings and a freestanding tub. Every room is shot bright and square to show the quality of the work.",
  ],

  images: [
    image("main", "01-front.jpg", "The renovated house"),
    image("main", "02-foyer.jpg", "The foyer and curving stair"),
    image("main", "03-dining.jpg", "The dining room"),
    image("main", "04-kitchen.jpg", "The kitchen and island"),
    image("main", "05-range.jpg", "The range wall in white oak"),
    image("main", "06-family-room.jpg", "The family room and fireplace"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-tub.jpg", "The freestanding tub"),
    image("main", "09-mudroom.jpg", "The mudroom"),
    image("main", "10-fireplace.jpg", "A marble fireplace"),
  ],
};
