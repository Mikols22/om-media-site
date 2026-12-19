import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/172-lafayette-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/172-lafayette-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/172-lafayette-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "172-lafayette-st-doylestown",
  title: "172 Lafayette St, Doylestown",
  description:
    "A renovated house in Doylestown borough with a covered outdoor room and fireplace, a carriage-house garage and a white and black kitchen.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-03-31",
      source: { system: "hdphotohub", siteId: 2908575 },
    },
  ],

  address: "172 Lafayette St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Walkable to town, which is half of what a buyer here is paying for, and the rest is the outdoor space: a covered room with a stone fireplace, a patio and a garage built to match the house. Inside, the kitchen and family room open into each other under timber beams, with black windows and a stone fireplace tying it together.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its front porch"),
    image("main", "02-outdoor-room.jpg", "The covered outdoor room and fireplace"),
    image("main", "03-patio.jpg", "The patio dining table"),
    image("main", "04-garage.jpg", "The carriage-house garage"),
    image("main", "05-foyer.jpg", "The foyer and stair"),
    image("main", "06-dining.jpg", "The dining area"),
    image("main", "07-kitchen.jpg", "The kitchen and island"),
    image("main", "08-family-room.jpg", "The family room and stone fireplace"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-primary-bath.jpg", "The primary bath"),
    image("main", "11-mudroom.jpg", "The mudroom"),
  ],
};
