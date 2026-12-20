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
    "Exterior and drone photography of a Victorian home in Ivyland, PA with new siding by North Point Exteriors.",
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
    "OM Media photographed this exterior project for North Point Exteriors in April 2026.",
    "New grey-blue siding, crisp white trim and a wraparound porch make the house the standout on its street, shown from the ground and the air.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Victorian home with new grey siding and a wraparound porch"),
    image("main", "02-photo-02.jpg", "Corner view of the home and its street"),
    image("main", "03-photo-03.jpg", "Tall gables with fresh siding and trim"),
    image("main", "04-photo-04.jpg", "Aerial view of the home and backyard"),
    image("main", "05-photo-05.jpg", "Drone view of the roof and new siding"),
    image("main", "06-photo-06.jpg", "Front of the home with mature trees"),
    image("main", "07-photo-07.jpg", "Wraparound porch with white railings"),
    image("main", "08-photo-08.jpg", "View from the porch to the neighbourhood"),
    image("main", "09-photo-09.jpg", "Shingle siding detail around the windows"),
    image("main", "10-photo-10.jpg", "Rear of the home with a patio"),
  ],
};
