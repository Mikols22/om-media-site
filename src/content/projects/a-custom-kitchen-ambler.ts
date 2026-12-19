import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-custom-kitchen-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-custom-kitchen-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-custom-kitchen-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmsovvzae0001l4040f51t3fb. */
export const project: Project = {
  slug: "a-custom-kitchen-ambler",
  title: "A White Oak & Marble Kitchen — Ambler",
  description:
    "A white-oak and marble kitchen in Ambler for the builder who made it.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2026",
      date: "2026-09-16",
      source: { system: "crm", projectId: "cmsovvzae0001l4040f51t3fb" },
    },
  ],

  locality: "Ambler, PA",

  industries: ["interior-design", "commercial"],
  services: ["Interior photography"],

  credits: [
    {
      name: "Morgan Long",
      role: "Builder",
      company: "Long Custom Building",
    },
  ],

  intro: [
    "Rift oak, a marble slab backsplash and a range wall — photographed for the builder’s portfolio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A White Oak & Marble Kitchen — Ambler — photo 1"),
    image("main", "02-photo-02.jpg", "A White Oak & Marble Kitchen — Ambler — photo 2"),
    image("main", "03-photo-03.jpg", "A White Oak & Marble Kitchen — Ambler — photo 3"),
    image("main", "04-photo-04.jpg", "A White Oak & Marble Kitchen — Ambler — photo 4"),
  ],
};
