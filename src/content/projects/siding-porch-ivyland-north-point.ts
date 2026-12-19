import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/siding-porch-ivyland-north-point";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/siding-porch-ivyland-north-point/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/siding-porch-ivyland-north-point.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "siding-porch-ivyland-north-point",
  title: "A Fresh Exterior and Porch — Ivyland",
  description:
    "New siding, trim and a wraparound porch on a Victorian in Ivyland by North Point Exteriors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2025",
      date: "2025-09-08",
      source: { system: "hdphotohub", siteId: 2510574 },
    },
  ],

  locality: "Ivyland, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "North Point Exteriors",
      role: "Contractor",
    },
  ],

  intro: [
    "Exterior work photographed from the street and the air: the porch, the siding and the details.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Fresh Exterior and Porch — Ivyland — photo 1"),
    image("main", "02-photo-02.jpg", "A Fresh Exterior and Porch — Ivyland — photo 2"),
    image("main", "03-photo-03.jpg", "A Fresh Exterior and Porch — Ivyland — photo 3"),
    image("main", "04-photo-04.jpg", "A Fresh Exterior and Porch — Ivyland — photo 4"),
  ],
};
