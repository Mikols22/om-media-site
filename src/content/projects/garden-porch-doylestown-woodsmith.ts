import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/garden-porch-doylestown-woodsmith";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/garden-porch-doylestown-woodsmith/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/garden-porch-doylestown-woodsmith.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "garden-porch-doylestown-woodsmith",
  title: "A Garden Porch — Doylestown",
  description:
    "A screened porch and deck set into a garden in Doylestown by Woodsmith Construction.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-12",
      source: { system: "hdphotohub", siteId: 594742 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Woodsmith Construction",
      role: "Builder",
    },
  ],

  intro: [
    "A white-trimmed porch with a TV and lounge, surrounded by planting.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Garden Porch — Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "A Garden Porch — Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "A Garden Porch — Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "A Garden Porch — Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "A Garden Porch — Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "A Garden Porch — Doylestown — photo 6"),
  ],
};
