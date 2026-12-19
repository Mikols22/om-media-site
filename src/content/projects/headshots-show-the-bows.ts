import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-show-the-bows";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-show-the-bows/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-show-the-bows.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-show-the-bows",
  title: "Headshots — Show The Bows",
  description:
    "Portraits for the founders of Show The Bows, shot together and individually.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-24",
      source: { system: "hdphotohub", siteId: 1728194 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Show The Bows",
      role: "Client",
    },
  ],

  intro: [
    "A small business run by two people needs them photographed both ways — side by side for the brand story and alone for everything else.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Headshots — Show The Bows — photo 1"),
    image("main", "02-photo-02.jpg", "Headshots — Show The Bows — photo 2"),
    image("main", "03-photo-03.jpg", "Headshots — Show The Bows — photo 3"),
    image("main", "04-photo-04.jpg", "Headshots — Show The Bows — photo 4"),
  ],
};
