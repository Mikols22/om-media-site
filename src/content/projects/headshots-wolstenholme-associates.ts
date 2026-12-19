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
    "Headshots and a group portrait for the Wolstenholme Associates architecture team, shot against stone.",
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
    "Individual portraits and a team group shot made outside against a stone wall — a backdrop that suits an architecture practice better than a studio sweep.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Team Headshots — Wolstenholme Associates — photo 1"),
    image("main", "02-photo-02.jpg", "Team Headshots — Wolstenholme Associates — photo 2"),
    image("main", "03-photo-03.jpg", "Team Headshots — Wolstenholme Associates — photo 3"),
    image("main", "04-photo-04.jpg", "Team Headshots — Wolstenholme Associates — photo 4"),
  ],
};
