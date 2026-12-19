import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-house-wayne-colonial";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-house-wayne-colonial/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-house-wayne-colonial.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-house-wayne-colonial",
  title: "A New House — Wayne",
  description:
    "A new house in Wayne by Colonial Construction, from the open frame to the finished front at dusk.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-27",
      source: { system: "hdphotohub", siteId: 846146 },
    },
  ],

  locality: "Wayne, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Colonial Construction",
      role: "Builder",
    },
  ],

  intro: [
    "Construction progress and the finished result side by side: the timber frame, then the house lit at twilight.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A New House — Wayne — photo 1"),
    image("main", "02-photo-02.jpg", "A New House — Wayne — photo 2"),
    image("main", "03-photo-03.jpg", "A New House — Wayne — photo 3"),
    image("main", "04-photo-04.jpg", "A New House — Wayne — photo 4"),
    image("main", "05-photo-05.jpg", "A New House — Wayne — photo 5"),
    image("main", "06-photo-06.jpg", "A New House — Wayne — photo 6"),
    image("main", "07-photo-07.jpg", "A New House — Wayne — photo 7"),
    image("main", "08-photo-08.jpg", "A New House — Wayne — photo 8"),
  ],
};
