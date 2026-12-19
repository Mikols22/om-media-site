import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/ccn-conference-huntington-beach";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/ccn-conference-huntington-beach/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/ccn-conference-huntington-beach.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo797c0n0001lb04df6bfg8p. */
export const project: Project = {
  slug: "ccn-conference-huntington-beach",
  title: "CCN Conference — Huntington Beach",
  description:
    "The Certified Contractors Network conference in Huntington Beach — keynotes, panels and the crowd.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2026",
      date: "2026-05-03",
      source: { system: "crm", projectId: "cmo797c0n0001lb04df6bfg8p" },
    },
  ],

  locality: "Huntington Beach, CA",

  industries: ["events"],
  services: ["Event photography"],

  credits: [
    {
      name: "Certified Contractors Network",
      role: "Client",
    },
  ],

  intro: [
    "Full event coverage for a contractors’ conference: stage, panels and the room between sessions.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "CCN Conference — Huntington Beach — photo 1"),
    image("main", "02-photo-02.jpg", "CCN Conference — Huntington Beach — photo 2"),
    image("main", "03-photo-03.jpg", "CCN Conference — Huntington Beach — photo 3"),
    image("main", "04-photo-04.jpg", "CCN Conference — Huntington Beach — photo 4"),
    image("main", "05-photo-05.jpg", "CCN Conference — Huntington Beach — photo 5"),
    image("main", "06-photo-06.jpg", "CCN Conference — Huntington Beach — photo 6"),
    image("main", "07-photo-07.jpg", "CCN Conference — Huntington Beach — photo 7"),
    image("main", "08-photo-08.jpg", "CCN Conference — Huntington Beach — photo 8"),
    image("main", "09-photo-09.jpg", "CCN Conference — Huntington Beach — photo 9"),
    image("main", "10-photo-10.jpg", "CCN Conference — Huntington Beach — photo 10"),
  ],
};
