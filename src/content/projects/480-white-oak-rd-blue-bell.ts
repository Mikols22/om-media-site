import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/480-white-oak-rd-blue-bell";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/480-white-oak-rd-blue-bell/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/480-white-oak-rd-blue-bell.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmtddco9g0001kw04qir2cpq9. */
export const project: Project = {
  slug: "480-white-oak-rd-blue-bell",
  title: "480 White Oak Rd, Blue Bell",
  description:
    "A Blue Bell family house with a pool on a wooded lot, shot from the air and through the rooms on a clear September day.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-09-03",
      source: { system: "crm", projectId: "cmtddco9g0001kw04qir2cpq9" },
    },
  ],

  address: "480 White Oak Rd, Blue Bell, PA",
  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
      company: "Keller Williams",
    },
  ],

  intro: [
    "The aerials come first because they answer the question a Blue Bell buyer actually has: how private is the lot. The answer is visible in one frame — pool, lawn, paddock fence, and tree canopy running in every direction.",
    "Inside it is a comfortable, lived-in family house: a kitchen with granite counters, a family room with built-ins either side of the fireplace, a panelled den, and a blue bedroom in a bay.",
    "We finished back at the pool from two angles, which is where this house spends its summers.",
  ],

  images: [
    image("main", "01-aerial-pool.jpg", "Aerial over the house and pool with the lawn and treeline around them"),
    image("main", "02-aerial-township.jpg", "Aerial over the wooded township with the property in the foreground"),
    image("main", "03-aerial-rear.jpg", "The rear of the house and pool from the air, terrace running between them"),
    image("main", "04-living-stair.jpg", "Living room with the stair rising beside it and a runner on the treads"),
    image("main", "05-kitchen-granite.jpg", "Kitchen with granite counters, timber cabinetry and the dining room beyond"),
    image("main", "06-family-fireplace.jpg", "Family room with a fireplace between built-in shelves and armchairs facing"),
    image("main", "07-family-second.jpg", "Second family room with a sectional, fireplace and doors to the terrace"),
    image("main", "08-bedroom-blue.jpg", "Blue bedroom with a bay window and white bedside cabinets"),
    image("main", "09-den-panelled.jpg", "Panelled den with built-in cabinetry, leather sofa and a window to the garden"),
    image("main", "10-kitchen-galley.jpg", "Galley kitchen with granite counters and stainless appliances"),
    image("main", "11-pool-paddock.jpg", "The pool from the lawn with the paddock fence and treeline behind"),
    image("main", "12-pool-wide.jpg", "The pool and surround seen wide from the far side of the lawn"),
  ],
};
