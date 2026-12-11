import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-pemberton-ln-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-pemberton-ln-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-pemberton-ln-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpkbo0ir0001l804spe9yh5g. */
export const project: Project = {
  slug: "5-pemberton-ln-doylestown",
  title: "5 Pemberton Ln, Doylestown",
  description:
    "A stone and stucco house in Doylestown with arched windows, a glazed wine display, an outdoor fireplace and a chicken coop.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-29",
      source: { system: "crm", projectId: "cmpkbo0ir0001l804spe9yh5g" },
    },
  ],

  address: "5 Pemberton Ln, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Stone, stucco and timber garage doors, with arched windows running the length of the great room.",
    "The things that make it a home rather than a specification are at the edges: a wine display built into the cabinetry, a covered porch with its own fireplace, and a chicken coop at the end of the garden.",
    "Shot in late May.",
  ],

  images: [
    image("main", "01-aerial.jpg", "Aerial over the house and lawn"),
    image("main", "02-front-elevation.jpg", "The front elevation with timber garage doors"),
    image("main", "03-great-room.jpg", "Great room with a stone fireplace between arched windows"),
    image("main", "04-white-kitchen.jpg", "White kitchen with an island and pendant lights"),
    image("main", "05-wine-display.jpg", "A glazed wine display set into the cabinetry"),
    image("main", "06-primary-bedroom.jpg", "Primary bedroom with windows on two walls"),
    image("main", "07-freestanding-tub.jpg", "Bath with a freestanding tub below the window"),
    image("main", "08-outdoor-fireplace.jpg", "Covered porch with an outdoor fireplace and seating"),
    image("main", "09-terrace.jpg", "Terrace seating looking out over the garden"),
    image("main", "10-chicken-coop.jpg", "A chicken coop at the end of the garden"),
  ],
};
