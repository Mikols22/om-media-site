import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/green-kitchen-ottsville-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/green-kitchen-ottsville-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/green-kitchen-ottsville-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "green-kitchen-ottsville-gemmi",
  title: "A Green-Range Kitchen — Ottsville",
  description:
    "A farmhouse kitchen in Ottsville by Gemmi Construction — a green range, reclaimed wood and a library-like dining room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-24",
      source: { system: "hdphotohub", siteId: 598893 },
    },
  ],

  locality: "Ottsville, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "Character everywhere: a green enamel range, barn-board accents and built-in bookcases around the table.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Green-Range Kitchen — Ottsville — photo 1"),
    image("main", "02-photo-02.jpg", "A Green-Range Kitchen — Ottsville — photo 2"),
    image("main", "03-photo-03.jpg", "A Green-Range Kitchen — Ottsville — photo 3"),
    image("main", "04-photo-04.jpg", "A Green-Range Kitchen — Ottsville — photo 4"),
    image("main", "05-photo-05.jpg", "A Green-Range Kitchen — Ottsville — photo 5"),
    image("main", "06-photo-06.jpg", "A Green-Range Kitchen — Ottsville — photo 6"),
    image("main", "07-photo-07.jpg", "A Green-Range Kitchen — Ottsville — photo 7"),
    image("main", "08-photo-08.jpg", "A Green-Range Kitchen — Ottsville — photo 8"),
  ],
};
