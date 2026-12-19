import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/an-apartment-community-hillsborough";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/an-apartment-community-hillsborough/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/an-apartment-community-hillsborough.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbun1n02pp3mnpgnhjogcm. */
export const project: Project = {
  slug: "an-apartment-community-hillsborough",
  title: "An Apartment Community at Twilight — Hillsborough",
  description:
    "A residential community in Hillsborough photographed from the air at dusk, pool lit and windows on.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2026",
      date: "2026-07-14",
      source: { system: "crm", projectId: "cmnnbun1n02pp3mnpgnhjogcm" },
    },
  ],

  locality: "Hillsborough Township, NJ",

  industries: ["commercial", "architecture"],
  services: ["Twilight photography", "Drone photography"],


  intro: [
    "A twilight shoot timed to the ten minutes when the sky and the buildings balance.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Apartment Community at Twilight — Hillsborough — photo 1"),
    image("main", "02-photo-02.jpg", "An Apartment Community at Twilight — Hillsborough — photo 2"),
    image("main", "03-photo-03.jpg", "An Apartment Community at Twilight — Hillsborough — photo 3"),
    image("main", "04-photo-04.jpg", "An Apartment Community at Twilight — Hillsborough — photo 4"),
    image("main", "05-photo-05.jpg", "An Apartment Community at Twilight — Hillsborough — photo 5"),
    image("main", "06-photo-06.jpg", "An Apartment Community at Twilight — Hillsborough — photo 6"),
    image("main", "07-photo-07.jpg", "An Apartment Community at Twilight — Hillsborough — photo 7"),
    image("main", "08-photo-08.jpg", "An Apartment Community at Twilight — Hillsborough — photo 8"),
    image("main", "09-photo-09.jpg", "An Apartment Community at Twilight — Hillsborough — photo 9"),
    image("main", "10-photo-10.jpg", "An Apartment Community at Twilight — Hillsborough — photo 10"),
  ],
};
