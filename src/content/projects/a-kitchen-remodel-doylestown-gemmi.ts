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
    "A Doylestown colonial with a new portico, front door and landscaping, photographed for Gemmi Construction.",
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
    "The exterior after the work: a new entry portico, a painted front door and the planting around it.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Colonial, Beautifully Refreshed — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Colonial, Beautifully Refreshed — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Colonial, Beautifully Refreshed — Doylestown — photo 3"),
  ],
};
