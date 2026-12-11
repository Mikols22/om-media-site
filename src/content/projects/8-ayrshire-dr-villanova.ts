import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8-ayrshire-dr-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8-ayrshire-dr-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8-ayrshire-dr-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmp46zilo0007kz044goetd8r. */
export const project: Project = {
  slug: "8-ayrshire-dr-villanova",
  title: "8 Ayrshire Dr, Villanova",
  description:
    "A stone house on the Main Line with a curved stair under an arched window, a glazed wine room and a cinema below.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-19",
      source: { system: "crm", projectId: "cmp46zilo0007kz044goetd8r" },
    },
  ],

  address: "8 Ayrshire Dr, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography", "Floor plans"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Stone, slate and a forecourt, in the Villanova idiom. The stair is the set piece — curved, iron-railed, lit by a tall arched window on the half-landing.",
    "The lower level is where the money went: a glazed wine room, a tiered cinema, a gym and a bar. Those rooms are usually an afterthought in a listing; here they get as many frames as the kitchen.",
    "Measured plans at the bottom.",
  ],

  images: [
    image("main", "01-stone-front.jpg", "The stone front elevation across the forecourt"),
    image("main", "02-aerial.jpg", "Aerial over the house and grounds"),
    image("main", "03-curved-stair.jpg", "The curved stair beneath its tall arched window"),
    image("main", "04-panelled-library.jpg", "Panelled library in dark timber with built-in shelving"),
    image("main", "05-kitchen-twin-islands.jpg", "White kitchen with twin islands under pendants"),
    image("main", "06-great-room.jpg", "Great room with a stone fireplace and arched windows"),
    image("main", "07-wine-room.jpg", "The glazed wine room with racking to the ceiling"),
    image("main", "08-cinema.jpg", "Home cinema with tiered seating facing the screen"),
    image("main", "09-primary-bedroom.jpg", "Primary bedroom with windows on two walls"),
    image("main", "10-covered-terrace.jpg", "Covered terrace with an outdoor kitchen and seating"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
