import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-black-farmhouse-hatfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-black-farmhouse-hatfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-black-farmhouse-hatfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtpfy01983mnpjvfb18zx. */
export const project: Project = {
  slug: "a-black-farmhouse-hatfield",
  title: "A Black Farmhouse — Hatfield",
  description:
    "A black board-and-batten farmhouse in Hatfield set in a meadow of wildflowers.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2026",
      date: "2026-08-28",
      source: { system: "crm", projectId: "cmnnbtpfy01983mnpjvfb18zx" },
    },
  ],

  locality: "Hatfield, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Dark cladding against a wildflower meadow outside; pale oak and white inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Black Farmhouse — Hatfield — photo 1"),
    image("main", "02-photo-02.jpg", "A Black Farmhouse — Hatfield — photo 2"),
    image("main", "03-photo-03.jpg", "A Black Farmhouse — Hatfield — photo 3"),
    image("main", "04-photo-04.jpg", "A Black Farmhouse — Hatfield — photo 4"),
    image("main", "05-photo-05.jpg", "A Black Farmhouse — Hatfield — photo 5"),
    image("main", "06-photo-06.jpg", "A Black Farmhouse — Hatfield — photo 6"),
    image("main", "07-photo-07.jpg", "A Black Farmhouse — Hatfield — photo 7"),
    image("main", "08-photo-08.jpg", "A Black Farmhouse — Hatfield — photo 8"),
    image("main", "09-photo-09.jpg", "A Black Farmhouse — Hatfield — photo 9"),
    image("main", "10-photo-10.jpg", "A Black Farmhouse — Hatfield — photo 10"),
  ],
};
