import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lofts-bethlehem-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lofts-bethlehem-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lofts-bethlehem-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "lofts-bethlehem-larken",
  title: "Lofts — Bethlehem",
  description:
    "A loft building in downtown Bethlehem by Larken Associates — the lobby, the lounge and a floating stair.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-07",
      source: { system: "hdphotohub", siteId: 1146979 },
    },
  ],

  locality: "Bethlehem, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "The building from the street, then the designed public spaces inside.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Lofts — Bethlehem — photo 1"),
    image("main", "02-photo-02.jpg", "Lofts — Bethlehem — photo 2"),
    image("main", "03-photo-03.jpg", "Lofts — Bethlehem — photo 3"),
    image("main", "04-photo-04.jpg", "Lofts — Bethlehem — photo 4"),
    image("main", "05-photo-05.jpg", "Lofts — Bethlehem — photo 5"),
    image("main", "06-photo-06.jpg", "Lofts — Bethlehem — photo 6"),
    image("main", "07-photo-07.jpg", "Lofts — Bethlehem — photo 7"),
    image("main", "08-photo-08.jpg", "Lofts — Bethlehem — photo 8"),
  ],
};
