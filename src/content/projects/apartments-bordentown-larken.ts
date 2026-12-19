import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/apartments-bordentown-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/apartments-bordentown-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/apartments-bordentown-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "apartments-bordentown-larken",
  title: "Apartments — Bordentown",
  description:
    "A new apartment community in Bordentown by Larken Associates — the building, the amenities and a model unit.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-24",
      source: { system: "hdphotohub", siteId: 962493 },
    },
  ],

  locality: "Bordentown, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "Leasing photography: the four-storey building, the games lounge and the finished apartments.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Apartments — Bordentown — photo 1"),
    image("main", "02-photo-02.jpg", "Apartments — Bordentown — photo 2"),
    image("main", "03-photo-03.jpg", "Apartments — Bordentown — photo 3"),
    image("main", "04-photo-04.jpg", "Apartments — Bordentown — photo 4"),
    image("main", "05-photo-05.jpg", "Apartments — Bordentown — photo 5"),
    image("main", "06-photo-06.jpg", "Apartments — Bordentown — photo 6"),
    image("main", "07-photo-07.jpg", "Apartments — Bordentown — photo 7"),
    image("main", "08-photo-08.jpg", "Apartments — Bordentown — photo 8"),
  ],
};
