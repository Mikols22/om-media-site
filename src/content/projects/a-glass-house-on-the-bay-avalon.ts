import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-glass-house-on-the-bay-avalon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-glass-house-on-the-bay-avalon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-glass-house-on-the-bay-avalon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmox81aym0001jo04yihvp7lr. */
export const project: Project = {
  slug: "a-glass-house-on-the-bay-avalon",
  title: "A Glass House on the Bay — Avalon",
  description:
    "A modern glass house in Avalon facing the bay, photographed from the stair to the marsh at sunset.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2026",
      date: "2026-06-09",
      source: { system: "crm", projectId: "cmox81aym0001jo04yihvp7lr" },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["architecture"],
  services: ["Architectural photography", "Drone photography"],


  intro: [
    "Floating stairs, glass on every side and the back-bay marshes going gold at the end of the day.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Glass House on the Bay — Avalon — photo 1"),
    image("main", "02-photo-02.jpg", "A Glass House on the Bay — Avalon — photo 2"),
    image("main", "03-photo-03.jpg", "A Glass House on the Bay — Avalon — photo 3"),
    image("main", "04-photo-04.jpg", "A Glass House on the Bay — Avalon — photo 4"),
    image("main", "05-photo-05.jpg", "A Glass House on the Bay — Avalon — photo 5"),
    image("main", "06-photo-06.jpg", "A Glass House on the Bay — Avalon — photo 6"),
    image("main", "07-photo-07.jpg", "A Glass House on the Bay — Avalon — photo 7"),
    image("main", "08-photo-08.jpg", "A Glass House on the Bay — Avalon — photo 8"),
    image("main", "09-photo-09.jpg", "A Glass House on the Bay — Avalon — photo 9"),
    image("main", "10-photo-10.jpg", "A Glass House on the Bay — Avalon — photo 10"),
  ],
};
