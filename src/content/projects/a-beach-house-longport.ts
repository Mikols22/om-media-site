import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-beach-house-longport";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-beach-house-longport/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-beach-house-longport.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnx8fqtf0001jv04afqrg4ht. */
export const project: Project = {
  slug: "a-beach-house-longport",
  title: "A Beach House — Longport",
  description:
    "A Longport beach house furnished by Outside Interiors — navy bar, white kitchen and a big family room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2026",
      date: "2026-04-14",
      source: { system: "crm", projectId: "cmnx8fqtf0001jv04afqrg4ht" },
    },
  ],

  locality: "Longport, NJ",

  industries: ["interior-design"],
  services: ["Interior photography"],

  credits: [
    {
      name: "Allison Morgan",
      role: "Interior Designer",
      company: "Outside Interiors",
    },
  ],

  intro: [
    "A shoot split between the designer and the builder, covering every finished room.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Beach House — Longport — photo 1"),
    image("main", "02-photo-02.jpg", "A Beach House — Longport — photo 2"),
    image("main", "03-photo-03.jpg", "A Beach House — Longport — photo 3"),
    image("main", "04-photo-04.jpg", "A Beach House — Longport — photo 4"),
    image("main", "05-photo-05.jpg", "A Beach House — Longport — photo 5"),
    image("main", "06-photo-06.jpg", "A Beach House — Longport — photo 6"),
    image("main", "07-photo-07.jpg", "A Beach House — Longport — photo 7"),
    image("main", "08-photo-08.jpg", "A Beach House — Longport — photo 8"),
    image("main", "09-photo-09.jpg", "A Beach House — Longport — photo 9"),
    image("main", "10-photo-10.jpg", "A Beach House — Longport — photo 10"),
  ],
};
