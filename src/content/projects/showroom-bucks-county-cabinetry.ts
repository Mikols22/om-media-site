import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/showroom-bucks-county-cabinetry";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/showroom-bucks-county-cabinetry/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/showroom-bucks-county-cabinetry.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "showroom-bucks-county-cabinetry",
  title: "Showroom — Bucks County Cabinetry & Design",
  description:
    "The Doylestown showroom of Bucks County Cabinetry & Design — a European kitchen display and everything that slides out of it.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2024-04-15",
      source: { system: "hdphotohub", siteId: 1412836 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["interior-design", "commercial"],
  services: ["Showroom photography", "Detail photography", "Product photography"],

  credits: [
    {
      name: "Tony Volpe",
      role: "Cabinetmaker",
      company: "Bucks County Cabinetry & Design",
    },
  ],

  intro: [
    "A cabinetry showroom is really selling the inside of a cabinet: the drawer that holds every knife, the pull-out pantry, the tray that rises out of the island. So the kitchen is shot once wide to set the scene, and then mostly opened up.",
    "The cabinets are handle-less and flat, so the light is kept low and raking to show the edges and the grain, and every insert is styled with real things — plates, utensils, a cast-iron pot — so a client can see how they would use it.",
  ],

  images: [
    image("main", "01-showroom.jpg", "The showroom kitchen and its island"),
    image("main", "02-island.jpg", "The island under the windows"),
    image("main", "03-island-tray.jpg", "A tray extending from the island"),
    image("main", "04-island-detail.jpg", "The island's marble top over its steel frame"),
    image("main", "05-styled-board.jpg", "A charcuterie board on the marble"),
    image("main", "06-cutlery-drawer.jpg", "An open cutlery drawer in oak dividers"),
    image("main", "07-knife-drawer.jpg", "A knife drawer and its insert"),
    image("main", "08-pull-out-pantry.jpg", "A pull-out pantry with a cast-iron pot"),
    image("main", "09-deep-drawers.jpg", "Deep drawers holding pots and boxes"),
    image("main", "10-open-shelving.jpg", "Utensils in an open-shelf insert"),
  ],
};
