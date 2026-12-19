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
    "Executive headshots for Peddler's Village, shot in the Doylestown studio.",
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
    "Classic dark-background portraits for the Peddler's Village leadership — the kind of picture that runs in a press release or an annual report.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Headshots — Peddler's Village — photo 1"),
    image("main", "02-photo-02.jpg", "Headshots — Peddler's Village — photo 2"),
    image("main", "03-photo-03.jpg", "Headshots — Peddler's Village — photo 3"),
    image("main", "04-photo-04.jpg", "Headshots — Peddler's Village — photo 4"),
  ],
};
