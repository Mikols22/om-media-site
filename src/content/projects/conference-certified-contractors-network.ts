import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/conference-certified-contractors-network";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/conference-certified-contractors-network/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/conference-certified-contractors-network.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "conference-certified-contractors-network",
  title: "Conference — Certified Contractors Network",
  description:
    "Event coverage at a Certified Contractors Network conference in Fort Myers — sessions, the expo floor and the people.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2026",
      date: "2026-01-14",
      source: { system: "hdphotohub", siteId: 2754397 },
    },
  ],

  locality: "Fort Myers, FL",

  industries: ["events", "commercial"],
  services: ["Event photography"],

  credits: [
    {
      name: "Certified Contractors Network",
      role: "Client",
    },
  ],

  intro: [
    "A multi-day conference shot for the organiser: the main sessions, the exhibitor floor, networking and portraits, delivered fast enough for social during the event.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Conference — Certified Contractors Network — photo 1"),
    image("main", "02-photo-02.jpg", "Conference — Certified Contractors Network — photo 2"),
    image("main", "03-photo-03.jpg", "Conference — Certified Contractors Network — photo 3"),
    image("main", "04-photo-04.jpg", "Conference — Certified Contractors Network — photo 4"),
    image("main", "05-photo-05.jpg", "Conference — Certified Contractors Network — photo 5"),
    image("main", "06-photo-06.jpg", "Conference — Certified Contractors Network — photo 6"),
    image("main", "07-photo-07.jpg", "Conference — Certified Contractors Network — photo 7"),
    image("main", "08-photo-08.jpg", "Conference — Certified Contractors Network — photo 8"),
    image("main", "09-photo-09.jpg", "Conference — Certified Contractors Network — photo 9"),
    image("main", "10-photo-10.jpg", "Conference — Certified Contractors Network — photo 10"),
  ],
};
