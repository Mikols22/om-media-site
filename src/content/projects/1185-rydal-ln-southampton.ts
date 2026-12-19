import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1185-rydal-ln-southampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1185-rydal-ln-southampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1185-rydal-ln-southampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1185-rydal-ln-southampton",
  title: "1185 Rydal Ln, Southampton",
  description:
    "1185 Rydal Ln in Southampton — listing photography for Kurt Marhefka, January 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-09",
      source: { system: "hdphotohub", siteId: 827100 },
    },
  ],

  address: "1185 Rydal Ln, Southampton, PA",
  locality: "Southampton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kurt Marhefka's listing in January 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1185 Rydal Ln, Southampton — photo 1"),
    image("main", "02-photo-02.jpg", "1185 Rydal Ln, Southampton — photo 2"),
    image("main", "03-photo-03.jpg", "1185 Rydal Ln, Southampton — photo 3"),
    image("main", "04-photo-04.jpg", "1185 Rydal Ln, Southampton — photo 4"),
    image("main", "05-photo-05.jpg", "1185 Rydal Ln, Southampton — photo 5"),
    image("main", "06-photo-06.jpg", "1185 Rydal Ln, Southampton — photo 6"),
    image("main", "07-photo-07.jpg", "1185 Rydal Ln, Southampton — photo 7"),
    image("main", "08-photo-08.jpg", "1185 Rydal Ln, Southampton — photo 8"),
  ],
};
