import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6220-sheaff-ln-fort-washington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6220-sheaff-ln-fort-washington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6220-sheaff-ln-fort-washington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtp4e018t3mnphk8tlb89. */
export const project: Project = {
  slug: "6220-sheaff-ln-fort-washington",
  title: "6220 Sheaff Ln, Fort Washington",
  description:
    "An estate on Sheaff Lane with a pool, mature grounds and the Philadelphia skyline visible from the top of the property.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-10-03",
      source: { system: "crm", projectId: "cmnnbtp4e018t3mnphk8tlb89" },
    },
  ],

  address: "6220 Sheaff Ln, Fort Washington, PA",
  locality: "Fort Washington, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Aerial photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A long stucco elevation set well back behind mature trees, with a pool, a walled terrace and lawns running out to a paddock fence.",
    "The frame worth flying for is the skyline: from above the property you can see Philadelphia on the horizon, which is not something most houses this far out can claim. The rest is the grounds in early October, when the trees have turned but not dropped.",
  ],

  images: [
    image("main", "01-house-from-lawn.jpg", "The long stucco elevation seen across the lawn through mature trees"),
    image("main", "02-aerial-pool.jpg", "Overhead aerial of the pool set into the terrace and lawn"),
    image("main", "03-aerial-grounds.jpg", "Aerial over the house, pool and grounds with woodland all round"),
    image("main", "04-skyline.jpg", "The Philadelphia skyline on the horizon beyond the treeline"),
    image("main", "05-aerial-woodland.jpg", "Aerial over the drive winding through the woodland to the house"),
    image("main", "06-pool-loungers.jpg", "The pool from the lawn with loungers along the far side"),
    image("main", "07-entrance-stair.jpg", "Entrance hall with a curved stair and light from the window above"),
    image("main", "08-living-beams.jpg", "Open living and dining under a beamed ceiling"),
    image("main", "09-kitchen-island.jpg", "Kitchen with a timber island, stools and glass-front cabinetry"),
    image("main", "10-adirondack-chairs.jpg", "Adirondack chairs on the lawn beside the paddock fence"),
  ],
};
