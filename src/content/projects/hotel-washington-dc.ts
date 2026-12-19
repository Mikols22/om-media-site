import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/hotel-washington-dc";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/hotel-washington-dc/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/hotel-washington-dc.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "hotel-washington-dc",
  title: "A Hotel — Washington, DC",
  description:
    "The lobby, lounge and restaurant at a downtown Washington hotel.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-16",
      source: { system: "hdphotohub", siteId: 1004365 },
    },
  ],

  locality: "Washington, DC",

  industries: ["hospitality"],
  services: ["Hotel photography", "Interior photography"],


  intro: [
    "A contemporary hotel shot at its public spaces — the glazed lounge, the dining room and the terrace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Hotel — Washington, DC — photo 1"),
    image("main", "02-photo-02.jpg", "A Hotel — Washington, DC — photo 2"),
    image("main", "03-photo-03.jpg", "A Hotel — Washington, DC — photo 3"),
    image("main", "04-photo-04.jpg", "A Hotel — Washington, DC — photo 4"),
    image("main", "05-photo-05.jpg", "A Hotel — Washington, DC — photo 5"),
  ],
};
