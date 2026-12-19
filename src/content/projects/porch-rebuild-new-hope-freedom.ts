import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/porch-rebuild-new-hope-freedom";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/porch-rebuild-new-hope-freedom/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/porch-rebuild-new-hope-freedom.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "porch-rebuild-new-hope-freedom",
  title: "A Rebuilt Front Porch — New Hope",
  description:
    "A rebuilt columned front porch on an old stone house in New Hope, by Freedom General Contractors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2026",
      date: "2026-03-27",
      source: { system: "hdphotohub", siteId: 2918059 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Freedom General Contractors",
      role: "General Contractor",
    },
  ],

  intro: [
    "Before-and-after craft: new columns, steps and a painted door on a stone farmhouse.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Rebuilt Front Porch — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A Rebuilt Front Porch — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A Rebuilt Front Porch — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A Rebuilt Front Porch — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A Rebuilt Front Porch — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A Rebuilt Front Porch — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A Rebuilt Front Porch — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A Rebuilt Front Porch — New Hope — photo 8"),
  ],
};
