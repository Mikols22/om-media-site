import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/office-celebration-wolstenholme-associates";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/office-celebration-wolstenholme-associates/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/office-celebration-wolstenholme-associates.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "office-celebration-wolstenholme-associates",
  title: "An Office Celebration — Wolstenholme Associates",
  description:
    "Event photography of an outdoor office celebration for Wolstenholme Associates in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-04",
      source: { system: "hdphotohub", siteId: 1172669 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["events", "architecture"],
  services: ["Event photography"],

  credits: [
    {
      name: "Wolstenholme Associates",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed this Wolstenholme Associates celebration in Doylestown in October 2024.",
    "The photos capture guests gathered under trees and umbrellas, a well-stocked bar, lawn games and the firm's stone building with its balcony.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Group of guests posing together outdoors"),
    image("main", "02-photo-02.jpg", "Guests gathered in a garden under trees"),
    image("main", "03-photo-03.jpg", "Guests at a cocktail table beneath a blue umbrella"),
    image("main", "04-photo-04.jpg", "Bar with bottles, glasses and a bartender"),
    image("main", "05-photo-05.jpg", "Guest playing a lawn game beside a stone building"),
    image("main", "06-photo-06.jpg", "Stone building with a balcony and green trim"),
  ],
};
