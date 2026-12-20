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
    "Interior photography of a rift white oak and marble kitchen in Ambler, PA, built by Long Custom Building.",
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
    "OM Media photographed this kitchen for Long Custom Building in September 2026.",
    "Warm white oak cabinetry, a marble slab backsplash and a wide island make it a showpiece of the builder’s finish work.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White oak kitchen with a marble slab backsplash"),
    image("main", "02-photo-02.jpg", "Marble backsplash and oak cabinetry in soft daylight"),
    image("main", "03-photo-03.jpg", "White oak island with a marble top"),
    image("main", "04-photo-04.jpg", "Kitchen island and range wall from the window side"),
  ],
};
