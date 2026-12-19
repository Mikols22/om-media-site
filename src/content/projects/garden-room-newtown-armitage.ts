import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/garden-room-newtown-armitage";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/garden-room-newtown-armitage/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/garden-room-newtown-armitage.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "garden-room-newtown-armitage",
  title: "A Garden Room and Pool House — Newtown",
  description:
    "A garden room papered in birds and branches, and a black pool house in the woods, designed by Armitage Interiors.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2024",
      date: "2024-11-14",
      source: { system: "hdphotohub", siteId: 1834336 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Armitage Interiors",
      role: "Interior Designer",
    },
  ],

  intro: [
    "Two small buildings with big personality: a sunroom wrapped in a hand-painted bird wallpaper, and a dark-clad pool house with a wall of glass onto the water.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Garden Room and Pool House — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Garden Room and Pool House — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Garden Room and Pool House — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Garden Room and Pool House — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Garden Room and Pool House — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Garden Room and Pool House — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Garden Room and Pool House — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Garden Room and Pool House — Newtown — photo 8"),
  ],
};
