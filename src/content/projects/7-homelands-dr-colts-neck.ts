import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-homelands-dr-colts-neck";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-homelands-dr-colts-neck/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-homelands-dr-colts-neck.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbthva00xh3mnposp3b69o. */
export const project: Project = {
  slug: "7-homelands-dr-colts-neck",
  title: "7 Homelands Dr, Colts Neck",
  description:
    "A new estate in Colts Neck with a free-form pool, a timber barn, and a retro pink kitchen built for the children.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-06-04",
      source: { system: "crm", projectId: "cmnnbthva00xh3mnposp3b69o" },
    },
  ],

  address: "7 Homelands Dr, Colts Neck, NJ",
  locality: "Colts Neck, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Norma Bonilla",
      role: "Listing Agent",
    },
  ],

  intro: [
    "White board-and-batten on open ground, with a free-form pool cut into stone and a timber barn across the yard. The overhead aerial is the frame that explains how the pieces sit together.",
    "Inside it is black trusses against white plaster, a dark island in the kitchen, marble run through the bathrooms.",
    "The best room in the house is the smallest: a child's play kitchen in pink and mint on a chequerboard floor, built properly rather than bought.",
  ],

  images: [
    image("main", "01-aerial-pool.jpg", "Overhead aerial of the house and its free-form pool"),
    image("main", "02-front-elevation.jpg", "The long white elevation from the drive"),
    image("main", "03-great-room-trusses.jpg", "Great room with exposed black trusses and a stone fireplace"),
    image("main", "04-kitchen-black-island.jpg", "Kitchen with a black island and brass-trimmed stools"),
    image("main", "05-living-trusses.jpg", "Living room under dark timber trusses with glazing to the lawn"),
    image("main", "06-pool-stone.jpg", "The free-form pool with its stone surround"),
    image("main", "07-freestanding-tub.jpg", "A freestanding tub against white brick"),
    image("main", "08-four-poster.jpg", "A four-poster bedroom beneath exposed beams"),
    image("main", "09-timber-barn.jpg", "Inside the timber barn, frame and mezzanine"),
    image("main", "10-retro-kitchen.jpg", "A child's play kitchen in pink and mint on a chequerboard floor"),
  ],
};
