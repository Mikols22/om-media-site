import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/walnut-kitchen-hatfield-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/walnut-kitchen-hatfield-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/walnut-kitchen-hatfield-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "walnut-kitchen-hatfield-gemmi",
  title: "A Walnut Kitchen — Hatfield",
  description:
    "A kitchen in Hatfield by Gemmi Construction — walnut cabinetry, built-in ovens and organised drawers.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2025",
      date: "2025-09-23",
      source: { system: "hdphotohub", siteId: 2500083 },
    },
  ],

  locality: "Hatfield, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "A warm, tidy kitchen photographed down to the spice drawer.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Walnut Kitchen — Hatfield — photo 1"),
    image("main", "02-photo-02.jpg", "A Walnut Kitchen — Hatfield — photo 2"),
    image("main", "03-photo-03.jpg", "A Walnut Kitchen — Hatfield — photo 3"),
    image("main", "04-photo-04.jpg", "A Walnut Kitchen — Hatfield — photo 4"),
    image("main", "05-photo-05.jpg", "A Walnut Kitchen — Hatfield — photo 5"),
    image("main", "06-photo-06.jpg", "A Walnut Kitchen — Hatfield — photo 6"),
    image("main", "07-photo-07.jpg", "A Walnut Kitchen — Hatfield — photo 7"),
    image("main", "08-photo-08.jpg", "A Walnut Kitchen — Hatfield — photo 8"),
  ],
};
