import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/corporate-headshots-larken-associates";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/corporate-headshots-larken-associates/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/corporate-headshots-larken-associates.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cms7m0n4r0001l204qlnjebol. */
export const project: Project = {
  slug: "corporate-headshots-larken-associates",
  title: "Corporate Headshots — Larken Associates",
  description:
    "Executive and team headshots for Larken Associates.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2026",
      date: "2026-08-03",
      source: { system: "crm", projectId: "cms7m0n4r0001l204qlnjebol" },
    },
  ],

  locality: "White House Station, NJ",

  industries: ["headshots"],
  services: ["Headshots", "Group portraits"],


  intro: [
    "A day of consistent dark-background portraits for the whole team, lit once and kept identical across every sitting.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Corporate Headshots — Larken Associates — photo 1"),
    image("main", "02-photo-02.jpg", "Corporate Headshots — Larken Associates — photo 2"),
    image("main", "03-photo-03.jpg", "Corporate Headshots — Larken Associates — photo 3"),
    image("main", "04-photo-04.jpg", "Corporate Headshots — Larken Associates — photo 4"),
    image("main", "05-photo-05.jpg", "Corporate Headshots — Larken Associates — photo 5"),
    image("main", "06-photo-06.jpg", "Corporate Headshots — Larken Associates — photo 6"),
    image("main", "07-photo-07.jpg", "Corporate Headshots — Larken Associates — photo 7"),
    image("main", "08-photo-08.jpg", "Corporate Headshots — Larken Associates — photo 8"),
    image("main", "09-photo-09.jpg", "Corporate Headshots — Larken Associates — photo 9"),
    image("main", "10-photo-10.jpg", "Corporate Headshots — Larken Associates — photo 10"),
  ],
};
