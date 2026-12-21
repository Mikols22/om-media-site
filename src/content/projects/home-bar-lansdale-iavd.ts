import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/home-bar-lansdale-iavd";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/home-bar-lansdale-iavd/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/home-bar-lansdale-iavd.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "home-bar-lansdale-iavd",
  title: "A Home Bar — Lansdale",
  description:
    "Interior photography of a dramatic home bar with backlit shelving, a wood-slat ceiling and a wine wall in Lansdale, PA, with audio, video and lighting by Innovative Audio & Video Design, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-21",
      source: { system: "hdphotohub", siteId: 2071526 },
    },
  ],

  locality: "Lansdale, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Innovative Audio & Video Design",
      role: "AV Integrator",
    },
  ],

  intro: [
    "OM Media photographed this home bar for Innovative Audio & Video Design in Lansdale in March 2025.",
    "The photos show black walls and cabinetry, glowing glass shelves of bottles, leather bar stools, a chevron wood ceiling and a built-in wine rack.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Home bar with backlit shelving, leather stools and a chevron wood ceiling"),
    image("main", "02-photo-02.jpg", "Home bar with glowing glass shelves and a wine rack beneath"),
    image("main", "03-photo-03.jpg", "Close-up of backlit shelves and dark cabinetry"),
    image("main", "04-photo-04.jpg", "Detail of a bronze pull on dark textured cabinetry"),
    image("main", "05-photo-05.jpg", "Built-in wine rack and glass display shelving"),
  ],
};
