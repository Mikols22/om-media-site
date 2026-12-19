import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-interior-newtown-petty";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-interior-newtown-petty/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-interior-newtown-petty.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-interior-newtown-petty",
  title: "A Modern Interior — Newtown",
  description:
    "A modern interior in Newtown by Joel Petty — a spiral stair, open living and a white kitchen.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-08",
      source: { system: "hdphotohub", siteId: 193588 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joel Petty",
      role: "Architect",
    },
  ],

  intro: [
    "Clean, bright rooms organised around a black spiral stair.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Modern Interior — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Modern Interior — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Modern Interior — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Modern Interior — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Modern Interior — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Modern Interior — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Modern Interior — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Modern Interior — Newtown — photo 8"),
  ],
};
