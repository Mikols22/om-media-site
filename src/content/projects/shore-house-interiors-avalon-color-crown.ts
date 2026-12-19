import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shore-house-interiors-avalon-color-crown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shore-house-interiors-avalon-color-crown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shore-house-interiors-avalon-color-crown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shore-house-interiors-avalon-color-crown",
  title: "A Shore House Interior — Avalon",
  description:
    "Interiors by Color & Crown in an Avalon shore house — pale blues, woven textures, and the designer at work in the rooms.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-09-16",
      source: { system: "hdphotohub", siteId: 2444787 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["interior-design"],
  services: ["Interior photography", "Styling photography", "Brand photography"],

  credits: [
    {
      name: "Color & Crown Interior Design",
      role: "Interior Designer",
    },
  ],

  intro: [
    "A light, soft scheme like this is easy to overexpose into nothing, so the frames are held back enough to keep the pale blue in the upholstery and the pattern in the wallpaper and the stair runner — the details are the design here, and they have to survive.",
    "Part of the set is shot for the designer's own brand, with her styling the dining table and sitting in the rooms, so the portfolio shows the person as well as the work.",
  ],

  images: [
    image("main", "01-living-room.jpg", "Living room in white and pale blue under a vaulted ceiling"),
    image("main", "02-open-plan.jpg", "Living room looking through to the kitchen"),
    image("main", "03-kitchen.jpg", "Kitchen with rattan stools at the island"),
    image("main", "04-dining-table.jpg", "Round dining table set with greenery"),
    image("main", "05-styling.jpg", "The designer styling the dining table"),
    image("main", "06-family-room.jpg", "Family room around a timber ottoman"),
    image("main", "07-designer.jpg", "The designer in the family room"),
    image("main", "08-stair.jpg", "The stair and its patterned runner"),
    image("main", "09-fabric-detail.jpg", "Pleated shade against floral wallpaper"),
    image("main", "10-stair-hall.jpg", "Console table at the foot of the stair"),
  ],
};
