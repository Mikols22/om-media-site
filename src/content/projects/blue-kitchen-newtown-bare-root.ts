import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/blue-kitchen-newtown-bare-root";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/blue-kitchen-newtown-bare-root/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/blue-kitchen-newtown-bare-root.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "blue-kitchen-newtown-bare-root",
  title: "A Blue Kitchen — Newtown",
  description:
    "A soft-blue kitchen with a walnut island in Newtown by Bare Root Designs.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-11",
      source: { system: "hdphotohub", siteId: 938166 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Nancy Gracia",
      role: "Interior Designer",
      company: "Bare Root Designs",
    },
  ],

  intro: [
    "Pale blue cabinetry, brass lights and a dark wood island, with patterned wallpaper in the pantry.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Blue Kitchen — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Blue Kitchen — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Blue Kitchen — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Blue Kitchen — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Blue Kitchen — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Blue Kitchen — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Blue Kitchen — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Blue Kitchen — Newtown — photo 8"),
  ],
};
