import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/an-outdoor-room-fountainville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/an-outdoor-room-fountainville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/an-outdoor-room-fountainville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmq16c2vm0001jv04n62j7alp. */
export const project: Project = {
  slug: "an-outdoor-room-fountainville",
  title: "An Outdoor Room — Fountainville",
  description:
    "Photography of a covered outdoor living room by Gemmi Construction in Fountainville, PA — stone fireplace, outdoor kitchen and a pool beyond.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2026",
      date: "2026-06-17",
      source: { system: "crm", projectId: "cmq16c2vm0001jv04n62j7alp" },
    },
  ],

  locality: "Fountainville, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Social media reels"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this backyard project for Gemmi Construction in June 2026.",
    "The covered pavilion is built like a room — vaulted ceiling, stone fireplace, television, grill station — opening onto a free-form pool and landscaped lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Covered outdoor living room under a vaulted ceiling"),
    image("main", "02-photo-02.jpg", "Pavilion seating with views of the yard"),
    image("main", "03-photo-03.jpg", "Free-form pool with natural stone edging"),
    image("main", "04-photo-04.jpg", "Patio dining under umbrellas beside the house"),
    image("main", "05-photo-05.jpg", "Stone outdoor kitchen column"),
    image("main", "06-photo-06.jpg", "Landscaped pool garden with boulders"),
    image("main", "07-photo-07.jpg", "Built-in grill and stainless outdoor kitchen"),
    image("main", "08-photo-08.jpg", "Stone fireplace with a mounted television"),
    image("main", "09-photo-09.jpg", "Fire lit in the outdoor fireplace"),
    image("main", "10-photo-10.jpg", "Stepping-stone path through the garden"),
  ],
};
