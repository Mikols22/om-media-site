import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/raritan-commons-flemington";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/raritan-commons-flemington/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/raritan-commons-flemington.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnnbtbdx00mb3mnps3da46k0. */
export const project: Project = {
  slug: "raritan-commons-flemington",
  title: "Raritan Commons — Flemington",
  description:
    "Raritan Commons office park, photographed from the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-28",
      source: { system: "crm", projectId: "cmnnbtbdx00mb3mnps3da46k0" },
    },
  ],

  locality: "Flemington, NJ",

  industries: ["commercial"],
  services: ["Drone photography", "Architectural photography"],


  intro: [
    "Aerial coverage of the buildings, the parking and the setting for leasing material.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Raritan Commons — Flemington — photo 1"),
    image("main", "02-photo-02.jpg", "Raritan Commons — Flemington — photo 2"),
    image("main", "03-photo-03.jpg", "Raritan Commons — Flemington — photo 3"),
    image("main", "04-photo-04.jpg", "Raritan Commons — Flemington — photo 4"),
    image("main", "05-photo-05.jpg", "Raritan Commons — Flemington — photo 5"),
    image("main", "06-photo-06.jpg", "Raritan Commons — Flemington — photo 6"),
    image("main", "07-photo-07.jpg", "Raritan Commons — Flemington — photo 7"),
    image("main", "08-photo-08.jpg", "Raritan Commons — Flemington — photo 8"),
    image("main", "09-photo-09.jpg", "Raritan Commons — Flemington — photo 9"),
    image("main", "10-photo-10.jpg", "Raritan Commons — Flemington — photo 10"),
  ],
};
