import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-beach-house-longport";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-beach-house-longport/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-beach-house-longport.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnx8fqtf0001jv04afqrg4ht. */
export const project: Project = {
  slug: "a-beach-house-longport",
  title: "A Beach House — Longport",
  description:
    "Interior photography of a bright Longport, NJ beach house by Outside Interiors — a coastal family room, white kitchen, navy bar and covered porches.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2026",
      date: "2026-04-14",
      source: { system: "crm", projectId: "cmnx8fqtf0001jv04afqrg4ht" },
    },
  ],

  locality: "Longport, NJ",

  industries: ["interior-design"],
  services: ["Interior photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
  ],

  intro: [
    "OM Media photographed this Longport home for Outside Interiors and the builder in April 2026.",
    "Soft neutrals, a navy bar, a beaded chandelier and covered porches with ocean breezes give the house an easy, polished coastal feel.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Coastal family room with a sectional and built-ins"),
    image("main", "02-photo-02.jpg", "White kitchen with a long island and pendants"),
    image("main", "03-photo-03.jpg", "Navy bar with mirrored backsplash"),
    image("main", "04-photo-04.jpg", "Overhead view of a custom table setting"),
    image("main", "05-photo-05.jpg", "Built-in shelving with coastal decor"),
    image("main", "06-photo-06.jpg", "Styled sofa with white flowers"),
    image("main", "07-photo-07.jpg", "Bright sitting room with white panelling"),
    image("main", "08-photo-08.jpg", "Beaded chandelier detail"),
    image("main", "09-photo-09.jpg", "Shingled beach house with layered porches"),
    image("main", "10-photo-10.jpg", "Covered porch with a wood ceiling"),
  ],
};
