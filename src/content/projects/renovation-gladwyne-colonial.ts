import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/renovation-gladwyne-colonial";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/renovation-gladwyne-colonial/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/renovation-gladwyne-colonial.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "renovation-gladwyne-colonial",
  title: "A Renovation Taking Shape — Gladwyne",
  description:
    "A major renovation in Gladwyne by Colonial Construction, photographed mid-build.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-27",
      source: { system: "hdphotohub", siteId: 1990420 },
    },
  ],

  locality: "Gladwyne, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Colonial Construction",
      role: "Builder",
    },
  ],

  intro: [
    "Progress photography: the crews at work, the structure opened up and the house taking shape.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Renovation Taking Shape — Gladwyne — photo 1"),
    image("main", "02-photo-02.jpg", "A Renovation Taking Shape — Gladwyne — photo 2"),
    image("main", "03-photo-03.jpg", "A Renovation Taking Shape — Gladwyne — photo 3"),
    image("main", "04-photo-04.jpg", "A Renovation Taking Shape — Gladwyne — photo 4"),
    image("main", "05-photo-05.jpg", "A Renovation Taking Shape — Gladwyne — photo 5"),
    image("main", "06-photo-06.jpg", "A Renovation Taking Shape — Gladwyne — photo 6"),
    image("main", "07-photo-07.jpg", "A Renovation Taking Shape — Gladwyne — photo 7"),
    image("main", "08-photo-08.jpg", "A Renovation Taking Shape — Gladwyne — photo 8"),
  ],
};
