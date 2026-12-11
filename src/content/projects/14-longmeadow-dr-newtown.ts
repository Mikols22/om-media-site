import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/14-longmeadow-dr-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/14-longmeadow-dr-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/14-longmeadow-dr-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmr3h8gg30001l404fk239cah. */
export const project: Project = {
  slug: "14-longmeadow-dr-newtown",
  title: "14 Longmeadow Dr, Newtown",
  description:
    "A stucco house in Newtown with a pond on the property and a pergola terrace across the back.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-07-07",
      source: { system: "crm", projectId: "cmr3h8gg30001l404fk239cah" },
    },
  ],

  address: "14 Longmeadow Dr, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Kris Shields",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Stucco and stone around a motor court, with mature planting and a pond at the bottom of the garden.",
    "Inside, a white kitchen with a dark hood and twin islands, a great room with a run of tall windows, and a gym under a vaulted ceiling.",
    "The pergola terrace is where the house ends up in summer, so it gets two frames.",
  ],

  images: [
    image("main", "01-aerial.jpg", "Aerial over the house and grounds"),
    image("main", "02-front-elevation.jpg", "The front elevation across the motor court"),
    image("main", "03-pond.jpg", "The pond at the bottom of the garden"),
    image("main", "04-kitchen-twin-islands.jpg", "White kitchen with a dark hood and twin islands"),
    image("main", "05-great-room.jpg", "Great room with a fireplace and tall windows"),
    image("main", "06-gym.jpg", "Gym under a vaulted ceiling"),
    image("main", "07-primary-bedroom.jpg", "Primary bedroom with a sitting area"),
    image("main", "08-bar.jpg", "A bar with a wine fridge and timber cabinetry"),
    image("main", "09-pergola-terrace.jpg", "The pergola terrace laid for dinner"),
    image("main", "10-garden-walk.jpg", "A walk through the planting"),
  ],
};
