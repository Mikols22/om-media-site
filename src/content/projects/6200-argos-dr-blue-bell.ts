import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6200-argos-dr-blue-bell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6200-argos-dr-blue-bell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6200-argos-dr-blue-bell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6200-argos-dr-blue-bell",
  title: "6200 Argos Dr, Blue Bell",
  description:
    "A new house in Blue Bell — a two-storey living room, a white kitchen, and a lower level with a bar, lounge and wine wall.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-01-08",
      source: { system: "hdphotohub", siteId: 1910160 },
    },
  ],

  address: "6200 Argos Dr, Blue Bell, PA",
  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A newly built and fully decorated house, photographed as finished: a two-storey living room with a wall of windows, a white kitchen with brass details, and a lower level in terracotta and black with a bar, lounge and a display wall of wine.",
  ],

  images: [
    image("main", "01-foyer.jpg", "The foyer and stair"),
    image("main", "02-great-room.jpg", "The great room and kitchen"),
    image("main", "03-living-room.jpg", "The two-storey living room"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "06-primary-bath.jpg", "The primary bath"),
    image("main", "07-lower-level.jpg", "The lower-level bar"),
    image("main", "08-lower-lounge.jpg", "The lower-level lounge"),
    image("main", "09-wine-wall.jpg", "The wine wall"),
    image("main", "10-deck.jpg", "The deck and its pergola"),
  ],
};
