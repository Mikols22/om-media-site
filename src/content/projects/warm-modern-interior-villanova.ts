import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/warm-modern-interior-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/warm-modern-interior-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/warm-modern-interior-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "warm-modern-interior-villanova",
  title: "A Warm Modern Interior — Villanova",
  description:
    "A warm modern interior in Villanova by Stephanie Kraus Designs — oak, plaster and moody dining.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-02",
      source: { system: "hdphotohub", siteId: 1694117 },
    },
  ],

  locality: "Villanova, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stephanie Kraus Designs",
      role: "Interior Designer",
    },
  ],

  intro: [
    "Oak cabinetry, a deep-toned dining room and carefully styled details.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Warm Modern Interior — Villanova — photo 1"),
    image("main", "02-photo-02.jpg", "A Warm Modern Interior — Villanova — photo 2"),
    image("main", "03-photo-03.jpg", "A Warm Modern Interior — Villanova — photo 3"),
    image("main", "04-photo-04.jpg", "A Warm Modern Interior — Villanova — photo 4"),
    image("main", "05-photo-05.jpg", "A Warm Modern Interior — Villanova — photo 5"),
    image("main", "06-photo-06.jpg", "A Warm Modern Interior — Villanova — photo 6"),
  ],
};
