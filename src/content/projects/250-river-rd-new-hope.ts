import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/250-river-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/250-river-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/250-river-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnomh1tt000bl204558474os. */
export const project: Project = {
  slug: "250-river-rd-new-hope",
  title: "250 River Rd, New Hope",
  description:
    "A loft at the Waterworks in New Hope — a converted mill standing over the Delaware, with the river through every window.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-04-12",
      source: { system: "crm", projectId: "cmnomh1tt000bl204558474os" },
    },
  ],

  address: "250 River Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The Waterworks is a nineteenth-century mill complex built out over the river, and the unit faces straight down it.",
    "We flew the drone over the water rather than the building, because the thing a buyer is paying for here is not the elevation — it is being on the river.",
    "Inside it is pale maple and white, with a balcony out over the race.",
  ],

  images: [
    image("main", "01-mill-over-river.jpg", "The red mill building standing over the Delaware"),
    image("main", "02-waterworks-terraces.jpg", "The Waterworks terraces running along the water"),
    image("main", "03-river-from-balcony.jpg", "The river seen from the balcony"),
    image("main", "04-kitchen.jpg", "Kitchen in pale maple with a breakfast bar"),
    image("main", "05-living-river.jpg", "Living and dining with the river through the windows"),
    image("main", "06-window-wall.jpg", "The window wall out over the water"),
    image("main", "07-living-green-sofa.jpg", "Living room with a green sectional and river light"),
    image("main", "08-bath.jpg", "Bath with twin basins below lit mirrors"),
    image("main", "09-entrance.jpg", "The Waterworks entrance and its planting"),
    image("main", "10-canal.jpg", "The canal running alongside the property"),
  ],
};
