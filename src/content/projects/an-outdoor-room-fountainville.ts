import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/an-outdoor-room-fountainville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/an-outdoor-room-fountainville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/an-outdoor-room-fountainville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmq16c2vm0001jv04n62j7alp. */
export const project: Project = {
  slug: "an-outdoor-room-fountainville",
  title: "An Outdoor Room — Fountainville",
  description:
    "A covered outdoor living room with a stone fireplace and a pool beyond, built by Gemmi Construction.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2026",
      date: "2026-06-17",
      source: { system: "crm", projectId: "cmq16c2vm0001jv04n62j7alp" },
    },
  ],

  locality: "Fountainville, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Social media reels"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "A porch built like a room: fireplace, television, kitchen, and a pool past the columns.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Outdoor Room — Fountainville — photo 1"),
    image("main", "02-photo-02.jpg", "An Outdoor Room — Fountainville — photo 2"),
    image("main", "03-photo-03.jpg", "An Outdoor Room — Fountainville — photo 3"),
    image("main", "04-photo-04.jpg", "An Outdoor Room — Fountainville — photo 4"),
    image("main", "05-photo-05.jpg", "An Outdoor Room — Fountainville — photo 5"),
    image("main", "06-photo-06.jpg", "An Outdoor Room — Fountainville — photo 6"),
    image("main", "07-photo-07.jpg", "An Outdoor Room — Fountainville — photo 7"),
    image("main", "08-photo-08.jpg", "An Outdoor Room — Fountainville — photo 8"),
    image("main", "09-photo-09.jpg", "An Outdoor Room — Fountainville — photo 9"),
    image("main", "10-photo-10.jpg", "An Outdoor Room — Fountainville — photo 10"),
  ],
};
