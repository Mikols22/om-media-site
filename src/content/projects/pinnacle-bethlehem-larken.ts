import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/pinnacle-bethlehem-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/pinnacle-bethlehem-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/pinnacle-bethlehem-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "pinnacle-bethlehem-larken",
  title: "The Pinnacle — Bethlehem",
  description:
    "A mixed-use building in Bethlehem by Larken Associates — the tower, the street-level shops and the lobby.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-04",
      source: { system: "hdphotohub", siteId: 773328 },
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
    "A downtown building photographed from the air and at the street: the shops, the entrance and the lobby directory.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "The Pinnacle — Bethlehem — photo 1"),
    image("main", "02-photo-02.jpg", "The Pinnacle — Bethlehem — photo 2"),
    image("main", "03-photo-03.jpg", "The Pinnacle — Bethlehem — photo 3"),
    image("main", "04-photo-04.jpg", "The Pinnacle — Bethlehem — photo 4"),
    image("main", "05-photo-05.jpg", "The Pinnacle — Bethlehem — photo 5"),
    image("main", "06-photo-06.jpg", "The Pinnacle — Bethlehem — photo 6"),
    image("main", "07-photo-07.jpg", "The Pinnacle — Bethlehem — photo 7"),
    image("main", "08-photo-08.jpg", "The Pinnacle — Bethlehem — photo 8"),
  ],
};
