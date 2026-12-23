import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-peddlers-village";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-peddlers-village/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-peddlers-village.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-peddlers-village",
  title: "Headshots — Peddler's Village",
  description:
    "Executive and culinary headshots for Peddler's Village, photographed by OM Media in the Doylestown, PA studio.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2024",
      date: "2024-02-16",
      source: { system: "hdphotohub", siteId: 1310251 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots", "hospitality"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Peddler's Village",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed headshots for Peddler's Village in February 2024.",
    "The portraits are warm and polished, with executives in suits and a chef in whites against dark studio backdrops.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Smiling man in a suit against a dark backdrop"),
    image("main", "02-photo-02.jpg", "Smiling man in a navy suit against a dark backdrop"),
    image("main", "03-photo-03.jpg", "Smiling man in a black sweater against a dark backdrop"),
    image("main", "04-photo-04.jpg", "Smiling chef in white chef's whites"),
  ],
};
