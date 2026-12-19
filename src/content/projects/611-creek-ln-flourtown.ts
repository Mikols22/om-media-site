import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/611-creek-ln-flourtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/611-creek-ln-flourtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/611-creek-ln-flourtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "611-creek-ln-flourtown",
  title: "611 Creek Ln, Flourtown",
  description:
    "A white modernist house in Flourtown — a curved atrium stair, a sunken living room, a glass conservatory and a pool.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-09-10",
      source: { system: "hdphotohub", siteId: 1656502 },
    },
  ],

  address: "611 Creek Ln, Flourtown, PA",
  locality: "Flourtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A truly unusual house: all white curves and glass, built in the 1980s and kept that way. The set leans on the architecture — the curved stair in a skylit atrium, a sunken conversation pit, a glass-roofed conservatory — and finishes at the pool from the balcony.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The modern house from the air"),
    image("main", "02-front.jpg", "The white modern house"),
    image("main", "03-atrium.jpg", "The atrium and curving stair"),
    image("main", "04-living-room.jpg", "The sunken living room"),
    image("main", "05-family-room.jpg", "The family room in black and white"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-conservatory.jpg", "The glass conservatory"),
    image("main", "08-overhead.jpg", "The sunken seating from above"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-pool.jpg", "The pool"),
  ],
};
