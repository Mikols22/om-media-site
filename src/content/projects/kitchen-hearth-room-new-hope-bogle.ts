import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-hearth-room-new-hope-bogle";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-hearth-room-new-hope-bogle/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-hearth-room-new-hope-bogle.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-hearth-room-new-hope-bogle",
  title: "A White Kitchen and Stone Hearth Room — New Hope",
  description:
    "Interior photography of a white kitchen with a large island and a stone-fireplace hearth room in New Hope, PA, designed by Bogle Design Group and photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-07",
      source: { system: "hdphotohub", siteId: 393394 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Bogle Design Group",
      role: "Designer",
    },
  ],

  intro: [
    "OM Media photographed this New Hope kitchen for Bogle Design Group in October 2021. The photos show white cabinetry with a hexagon tile backsplash, a long marble island with seating, a professional range and a hearth room anchored by a stone fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Kitchen sink with a hexagon tile backsplash and a view to the dining room"),
    image("main", "02-photo-02.jpg", "White kitchen with a professional range and twin islands"),
    image("main", "03-photo-03.jpg", "Kitchen island facing the stone fireplace in the hearth room"),
    image("main", "04-photo-04.jpg", "Long white island with three stools under a beamed ceiling"),
    image("main", "05-photo-05.jpg", "Breakfast room with a round table and lantern chandelier"),
    image("main", "06-photo-06.jpg", "Farmhouse sink with brass faucet beneath a window"),
  ],
};
