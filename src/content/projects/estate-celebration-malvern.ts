import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/estate-celebration-malvern";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/estate-celebration-malvern/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/estate-celebration-malvern.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "estate-celebration-malvern",
  title: "An Estate Celebration — Malvern",
  description:
    "A summer celebration on a Malvern estate — the couple, the guests, the pool party and the details.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-24",
      source: { system: "hdphotohub", siteId: 1641417 },
    },
  ],

  locality: "Malvern, PA",

  industries: ["events", "lifestyle"],
  services: ["Event photography"],


  intro: [
    "A full day of event coverage at a private estate: portraits among the flowers, family by the pool and the party into the evening.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Estate Celebration — Malvern — photo 1"),
    image("main", "02-photo-02.jpg", "An Estate Celebration — Malvern — photo 2"),
    image("main", "03-photo-03.jpg", "An Estate Celebration — Malvern — photo 3"),
    image("main", "04-photo-04.jpg", "An Estate Celebration — Malvern — photo 4"),
    image("main", "05-photo-05.jpg", "An Estate Celebration — Malvern — photo 5"),
    image("main", "06-photo-06.jpg", "An Estate Celebration — Malvern — photo 6"),
    image("main", "07-photo-07.jpg", "An Estate Celebration — Malvern — photo 7"),
    image("main", "08-photo-08.jpg", "An Estate Celebration — Malvern — photo 8"),
    image("main", "09-photo-09.jpg", "An Estate Celebration — Malvern — photo 9"),
    image("main", "10-photo-10.jpg", "An Estate Celebration — Malvern — photo 10"),
  ],
};
