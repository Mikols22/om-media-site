import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-wolstenholme-associates";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-wolstenholme-associates/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-wolstenholme-associates.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-wolstenholme-associates",
  title: "Team Headshots — Wolstenholme Associates",
  description:
    "Professional headshots and a team portrait for Wolstenholme Associates, an architecture firm in Doylestown, PA, photographed by OM Media against a natural stone wall.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-03",
      source: { system: "hdphotohub", siteId: 1460196 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots", "architecture"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Wolstenholme Associates",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed headshots for the Wolstenholme Associates team in May 2024.",
    "The set pairs relaxed individual portraits with a group photo of the team, all shot against a textured fieldstone wall.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Smiling woman in an olive top against a stone wall"),
    image("main", "02-photo-02.jpg", "Smiling woman in a black top against a stone wall"),
    image("main", "03-photo-03.jpg", "Team portrait of the Wolstenholme Associates staff in front of a stone wall"),
    image("main", "04-photo-04.jpg", "Smaller group portrait of team members against a stone wall"),
  ],
};
