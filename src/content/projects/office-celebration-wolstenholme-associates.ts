import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/office-celebration-wolstenholme-associates";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/office-celebration-wolstenholme-associates/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/office-celebration-wolstenholme-associates.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "office-celebration-wolstenholme-associates",
  title: "An Office Celebration — Wolstenholme Associates",
  description:
    "An outdoor celebration for Wolstenholme Associates in Doylestown.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-04",
      source: { system: "hdphotohub", siteId: 1172669 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["events", "architecture"],
  services: ["Event photography"],

  credits: [
    {
      name: "Wolstenholme Associates",
      role: "Client",
    },
  ],

  intro: [
    "A relaxed evening event in the firm's garden — guests, food and conversation photographed as it happened.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "An Office Celebration — Wolstenholme Associates — photo 1"),
    image("main", "02-photo-02.jpg", "An Office Celebration — Wolstenholme Associates — photo 2"),
    image("main", "03-photo-03.jpg", "An Office Celebration — Wolstenholme Associates — photo 3"),
    image("main", "04-photo-04.jpg", "An Office Celebration — Wolstenholme Associates — photo 4"),
    image("main", "05-photo-05.jpg", "An Office Celebration — Wolstenholme Associates — photo 5"),
    image("main", "06-photo-06.jpg", "An Office Celebration — Wolstenholme Associates — photo 6"),
  ],
};
