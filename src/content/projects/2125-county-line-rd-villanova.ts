import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2125-county-line-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2125-county-line-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2125-county-line-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cms4sncyb0001l20495bg1k2y. */
export const project: Project = {
  slug: "2125-county-line-rd-villanova",
  title: "2125 County Line Rd, Villanova",
  description:
    "A stone house on County Line Road with a pool, mature gardens and a stone-arched loggia laid for dinner.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-07-30",
      source: { system: "crm", projectId: "cms4sncyb0001l20495bg1k2y" },
    },
  ],

  address: "2125 County Line Rd, Villanova, PA",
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
    "Pointed stone, slate and a slate-roofed porch, set behind mature planting on the Main Line.",
    "The loggia is the room worth the drive: stone arches on three sides, a long timber table under a lantern, open to the garden.",
    "Measured plans at the bottom of the page.",
  ],

  images: [
    image("main", "01-house-across-lawn.jpg", "The stone house seen across the lawn"),
    image("main", "02-aerial-pool.jpg", "Aerial over the house and pool"),
    image("main", "03-black-kitchen.jpg", "Kitchen in black with a range and central island"),
    image("main", "04-dining-fireplace.jpg", "Dining room with a fireplace and panelled walls"),
    image("main", "05-living-beams.jpg", "Living room with exposed beams"),
    image("main", "06-stone-loggia.jpg", "The stone-arched loggia laid for dinner"),
    image("main", "07-terrace.jpg", "Terrace seating beneath an umbrella"),
    image("main", "08-pool.jpg", "The pool set in the garden"),
    image("main", "09-primary-four-poster.jpg", "Primary bedroom with a four-poster"),
    image("main", "10-stone-porch.jpg", "The stone porch and entrance"),
  ],

  floorPlans: [
    image("main", "11-floor-plan-1.jpg", "OM Media measured floor plan — ground floor"),
    image("main", "12-floor-plan-2.jpg", "OM Media measured floor plan — first floor"),
    image("main", "13-floor-plan-3.jpg", "OM Media measured floor plan — second floor"),
  ],
};
