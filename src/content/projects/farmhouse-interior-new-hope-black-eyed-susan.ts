import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/farmhouse-interior-new-hope-black-eyed-susan";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/farmhouse-interior-new-hope-black-eyed-susan/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/farmhouse-interior-new-hope-black-eyed-susan.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "farmhouse-interior-new-hope-black-eyed-susan",
  title: "A Farmhouse Interior — New Hope",
  description:
    "An open farmhouse interior in New Hope styled by Black Eyed Susan Style — a long island, a dining room under a chandelier and a vaulted living room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2026",
      date: "2026-03-04",
      source: { system: "hdphotohub", siteId: 2841835 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Black Eyed Susan Style",
      role: "Interior Designer",
    },
  ],

  intro: [
    "Warm wood floors, timber trusses and a calm palette, styled down to the table settings.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Farmhouse Interior — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A Farmhouse Interior — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A Farmhouse Interior — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A Farmhouse Interior — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A Farmhouse Interior — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A Farmhouse Interior — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A Farmhouse Interior — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A Farmhouse Interior — New Hope — photo 8"),
  ],
};
