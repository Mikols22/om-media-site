import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/client-dinner-gemmi-construction";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/client-dinner-gemmi-construction/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/client-dinner-gemmi-construction.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "client-dinner-gemmi-construction",
  title: "A Client Dinner — Gemmi Construction",
  description:
    "Event photography of a Gemmi Construction client dinner at Baci Ristorante in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-02",
      source: { system: "hdphotohub", siteId: 1301685 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["events", "food-and-bev", "commercial"],
  services: ["Event photography"],

  credits: [
    {
      name: "Gemmi Construction",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed this Gemmi Construction client dinner in February 2024.",
    "The photos capture guests gathered under string lights against stone walls, relaxed conversation and smiling portraits throughout the evening.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Guests dining under string lights against a stone wall"),
    image("main", "02-photo-02.jpg", "Guests chatting and smiling at the dinner"),
    image("main", "03-photo-03.jpg", "Group of guests posing together"),
    image("main", "04-photo-04.jpg", "Two guests posing in front of a stone wall"),
    image("main", "05-photo-05.jpg", "Guests talking at a table"),
    image("main", "06-photo-06.jpg", "Two guests smiling at the bar"),
    image("main", "07-photo-07.jpg", "Two guests posing together"),
    image("main", "08-photo-08.jpg", "Guest smiling in front of a stone wall"),
  ],
};
