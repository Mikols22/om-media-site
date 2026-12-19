import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/campus-building-philadelphia-lutter";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/campus-building-philadelphia-lutter/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/campus-building-philadelphia-lutter.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "campus-building-philadelphia-lutter",
  title: "A Campus Building — Philadelphia",
  description:
    "A new university building in North Philadelphia, built by Lutter, Inc., photographed from the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-01",
      source: { system: "hdphotohub", siteId: 2101323 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lutter, Inc.",
      role: "Builder",
    },
  ],

  intro: [
    "Aerial coverage of the finished building in its campus setting.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Campus Building — Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "A Campus Building — Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "A Campus Building — Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "A Campus Building — Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "A Campus Building — Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "A Campus Building — Philadelphia — photo 6"),
  ],
};
