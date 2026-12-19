import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-norristown-october-2025";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-norristown-october-2025/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-norristown-october-2025.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-norristown-october-2025",
  title: "A Home in Norristown — October 2025",
  description:
    "A home in Norristown, photographed in October 2025.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2025",
      date: "2025-10-28",
      source: { system: "hdphotohub", siteId: 2624085 },
    },
  ],

  locality: "Norristown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "Residential photography in Norristown: the house from outside, the main rooms and the finishes.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A home in Norristown — photo 1"),
    image("main", "02-photo-02.jpg", "A home in Norristown — photo 2"),
    image("main", "03-photo-03.jpg", "A home in Norristown — photo 3"),
    image("main", "04-photo-04.jpg", "A home in Norristown — photo 4"),
    image("main", "05-photo-05.jpg", "A home in Norristown — photo 5"),
    image("main", "06-photo-06.jpg", "A home in Norristown — photo 6"),
    image("main", "07-photo-07.jpg", "A home in Norristown — photo 7"),
    image("main", "08-photo-08.jpg", "A home in Norristown — photo 8"),
  ],
};
