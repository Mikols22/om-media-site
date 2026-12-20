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
    "Event photography of a Certified Contractors Network (CCN) conference in Fort Myers, FL — sessions, networking and expo moments.",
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
    "OM Media covered this CCN conference in January 2026.",
    "The set captures packed breakout sessions, contractors networking and the energy between talks.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Attendees listening in a breakout session"),
    image("main", "02-photo-02.jpg", "Fresh pizza served at the event"),
    image("main", "03-photo-03.jpg", "Room of contractors watching a presentation"),
    image("main", "04-photo-04.jpg", "Exhibitor demonstrating a product"),
    image("main", "05-photo-05.jpg", "Attendees networking in the lobby"),
    image("main", "06-photo-06.jpg", "Speaker on stage under blue lights"),
    image("main", "07-photo-07.jpg", "Attendee visiting an expo booth"),
    image("main", "08-photo-08.jpg", "Contractors engaged in a roundtable session"),
    image("main", "09-photo-09.jpg", "Attendees seated in conversation"),
    image("main", "10-photo-10.jpg", "Two attendees talking between sessions"),
  ],
};
