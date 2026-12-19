import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-hearth-room-new-hope-bogle";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-hearth-room-new-hope-bogle/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-hearth-room-new-hope-bogle.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-hearth-room-new-hope-bogle",
  title: "A Kitchen and Hearth Room — New Hope",
  description:
    "A white kitchen with a big island and a stone-fireplace hearth room in New Hope, by Bogle Design Group.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-07",
      source: { system: "hdphotohub", siteId: 393394 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Bogle Design Group",
      role: "Designer",
    },
  ],

  intro: [
    "A kitchen designed around family life: a long island, a coffee bar, and a sitting area by the stone fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Kitchen and Hearth Room — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A Kitchen and Hearth Room — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A Kitchen and Hearth Room — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A Kitchen and Hearth Room — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A Kitchen and Hearth Room — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A Kitchen and Hearth Room — New Hope — photo 6"),
  ],
};
