import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/510-winding-way-merion-station";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/510-winding-way-merion-station/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/510-winding-way-merion-station.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "510-winding-way-merion-station",
  title: "510 Winding Way, Merion Station",
  description:
    "A renovated stone and clapboard house in Merion Station — a white kitchen with a big island, a finished lower level, and a stone patio under the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-19",
      source: { system: "hdphotohub", siteId: 2304016 },
    },
  ],

  address: "510 Winding Way, Merion Station, PA",
  locality: "Merion Station, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Fully renovated and staged bright, so the set shows the new work: a white kitchen with a long island, an open living room with a fireplace, a finished lower level, and a primary bath with a freestanding tub. The garden patio is shaded by old trees.",
  ],

  images: [
    image("main", "01-front.jpg", "The house behind its front garden"),
    image("main", "02-porch.jpg", "The porch"),
    image("main", "03-kitchen.jpg", "The kitchen and island"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-living-room.jpg", "The living room and fireplace"),
    image("main", "06-family-room.jpg", "The family room"),
    image("main", "07-lower-level.jpg", "The finished lower level"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-patio.jpg", "The stone patio in the garden"),
  ],
};
