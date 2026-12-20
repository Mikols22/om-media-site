import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-kitchen-remodel-doylestown-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-kitchen-remodel-doylestown-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-kitchen-remodel-doylestown-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cms4myzqg000ljr0444hevssi. */
export const project: Project = {
  slug: "a-kitchen-remodel-doylestown-gemmi",
  title: "A Colonial, Beautifully Refreshed — Doylestown",
  description:
    "Exterior photography of a refreshed colonial in Doylestown, PA by Gemmi Construction — a new portico, front entry and landscaping.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2026",
      date: "2026-09-11",
      source: { system: "crm", projectId: "cms4myzqg000ljr0444hevssi" },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Social media reels"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "OM Media photographed this Doylestown colonial for Gemmi Construction in September 2026.",
    "A new columned portico, crisp white trim against sage siding and fresh plantings give the house real curb appeal.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Sage green colonial with a new white portico"),
    image("main", "02-photo-02.jpg", "New front door and entry framed in white trim"),
    image("main", "03-photo-03.jpg", "Side view of the colonial among mature plantings"),
  ],
};
