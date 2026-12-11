import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/182-s-main-st-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/182-s-main-st-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/182-s-main-st-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtfqr00tq3mnp2g01xbva. */
export const project: Project = {
  slug: "182-s-main-st-new-hope",
  title: "182 S Main St, New Hope",
  description:
    "A modern house in stone and glass on the Delaware at New Hope — the river through a full-height window wall, and a terrace out over the water.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-06-22",
      source: { system: "crm", projectId: "cmnnbtfqr00tq3mnp2g01xbva" },
    },
  ],

  address: "182 S Main St, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Nick Esser",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Stone piers and glass between them, built right down to the river bank. Every principal room faces the water and the glazing runs floor to ceiling, so the job is to expose for the river rather than the room and bring the interior back up.",
    "The terrace is out over the water with an outdoor fireplace at one end.",
    "Shot in late June with the far bank in full leaf.",
  ],

  images: [
    image("main", "01-house-from-river.jpg", "The house seen from the river"),
    image("main", "02-aerial.jpg", "Aerial over the house and the Delaware"),
    image("main", "03-living-river.jpg", "Living room with a stone wall and the river through the glass"),
    image("main", "04-kitchen-stone-island.jpg", "Kitchen with a stone island and stools"),
    image("main", "05-dining-glass.jpg", "Dining with yellow chairs against the window wall"),
    image("main", "06-bar.jpg", "The bar with backlit shelving"),
    image("main", "07-terrace-dining.jpg", "The terrace out over the water, laid for dinner"),
    image("main", "08-outdoor-fireplace.jpg", "The terrace with its outdoor fireplace"),
    image("main", "09-primary-river.jpg", "Primary bedroom with the river through the glazing"),
    image("main", "10-stone-and-glass.jpg", "The stone and glass elevation from the street"),
  ],
};
