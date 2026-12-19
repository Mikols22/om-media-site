import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-siding-ivyland";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-siding-ivyland/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-siding-ivyland.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmnxnw6zb0008jo04t5uqjurp. */
export const project: Project = {
  slug: "new-siding-ivyland",
  title: "A Fresh New Exterior — Ivyland",
  description:
    "A Victorian house in Ivyland in new siding, from the ground and the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2026",
      date: "2026-04-24",
      source: { system: "crm", projectId: "cmnxnw6zb0008jo04t5uqjurp" },
    },
  ],

  locality: "Ivyland, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Drone photography"],

  credits: [
    {
      name: "North Point Exteriors",
      role: "Contractor",
    },
  ],

  intro: [
    "Exterior coverage for North Point Exteriors of a full siding job.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Fresh New Exterior — Ivyland — photo 1"),
    image("main", "02-photo-02.jpg", "A Fresh New Exterior — Ivyland — photo 2"),
    image("main", "03-photo-03.jpg", "A Fresh New Exterior — Ivyland — photo 3"),
    image("main", "04-photo-04.jpg", "A Fresh New Exterior — Ivyland — photo 4"),
    image("main", "05-photo-05.jpg", "A Fresh New Exterior — Ivyland — photo 5"),
    image("main", "06-photo-06.jpg", "A Fresh New Exterior — Ivyland — photo 6"),
    image("main", "07-photo-07.jpg", "A Fresh New Exterior — Ivyland — photo 7"),
    image("main", "08-photo-08.jpg", "A Fresh New Exterior — Ivyland — photo 8"),
    image("main", "09-photo-09.jpg", "A Fresh New Exterior — Ivyland — photo 9"),
    image("main", "10-photo-10.jpg", "A Fresh New Exterior — Ivyland — photo 10"),
  ],
};
