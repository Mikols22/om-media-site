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
  title: "A Glass House Above the Dunes — Avalon",
  description:
    "Architectural photography of a modern glass beach house among the dunes in Avalon, NJ — ocean views, a rooftop hot tub and a glowing twilight exterior.",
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
    "OM Media photographed this Avalon home in June 2026, from the floating stair to the dunes at sunset.",
    "Walls of glass frame the Atlantic from nearly every room, and drone views show how the house sits among the dunes with its pool and roof deck.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern beach house exterior among the trees"),
    image("main", "02-photo-02.jpg", "Aerial view of the pool and dunes"),
    image("main", "03-photo-03.jpg", "Bedroom with sliding glass doors to the deck"),
    image("main", "04-photo-04.jpg", "Living room with black-framed windows"),
    image("main", "05-photo-05.jpg", "Primary bedroom facing the ocean"),
    image("main", "06-photo-06.jpg", "Drone view over the dunes and pool"),
    image("main", "07-photo-07.jpg", "Covered deck looking out to the ocean"),
    image("main", "08-photo-08.jpg", "Lower terrace with lounge seating and stair"),
    image("main", "09-photo-09.jpg", "Rooftop hot tub overlooking the ocean"),
    image("main", "10-photo-10.jpg", "Glass house glowing among the dunes at dusk"),
  ],
};
