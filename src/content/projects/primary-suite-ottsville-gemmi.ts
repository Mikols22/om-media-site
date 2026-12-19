import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/primary-suite-ottsville-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/primary-suite-ottsville-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/primary-suite-ottsville-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "primary-suite-ottsville-gemmi",
  title: "A Primary Suite — Ottsville",
  description:
    "A primary suite in Ottsville by Gemmi Construction with interiors by Interior Design Studio — a tray ceiling, a sitting area and a freestanding tub.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-17",
      source: { system: "hdphotohub", siteId: 2058237 },
    },
    {
      id: "s1924829",
      label: "January 2025",
      date: "2025-01-27",
      source: { system: "hdphotohub", siteId: 1924829 },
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
    {
      name: "Interior Design Studio",
      role: "Interior Designer",
    },
  ],

  intro: [
    "Soft greys and warm light: a bedroom with a lit tray ceiling and a bath built around a sculptural tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Primary Suite — Ottsville — photo 1"),
    image("main", "02-photo-02.jpg", "A Primary Suite — Ottsville — photo 2"),
    image("main", "03-photo-03.jpg", "A Primary Suite — Ottsville — photo 3"),
    image("main", "04-photo-04.jpg", "A Primary Suite — Ottsville — photo 4"),
    image("main", "05-photo-05.jpg", "A Primary Suite — Ottsville — photo 5"),
    image("main", "06-photo-06.jpg", "A Primary Suite — Ottsville — photo 6"),
    image("main", "07-photo-07.jpg", "A Primary Suite — Ottsville — photo 7"),
    image("s1924829", "01-photo-01.jpg", "A Primary Suite — Ottsville — photo 1"),
    image("s1924829", "02-photo-02.jpg", "A Primary Suite — Ottsville — photo 2"),
    image("s1924829", "03-photo-03.jpg", "A Primary Suite — Ottsville — photo 3"),
    image("s1924829", "04-photo-04.jpg", "A Primary Suite — Ottsville — photo 4"),
    image("s1924829", "05-photo-05.jpg", "A Primary Suite — Ottsville — photo 5"),
    image("s1924829", "06-photo-06.jpg", "A Primary Suite — Ottsville — photo 6"),
    image("s1924829", "07-photo-07.jpg", "A Primary Suite — Ottsville — photo 7"),
    image("s1924829", "08-photo-08.jpg", "A Primary Suite — Ottsville — photo 8"),
  ],
};
