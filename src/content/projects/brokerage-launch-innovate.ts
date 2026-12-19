import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/brokerage-launch-innovate";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/brokerage-launch-innovate/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/brokerage-launch-innovate.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmpe1xv2u0001la04qf71g5vl. */
export const project: Project = {
  slug: "brokerage-launch-innovate",
  title: "Brokerage Launch — Innovate Real Estate",
  description:
    "Launch campaign photography for a new real estate brokerage — the team at work in its new office.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2026",
      date: "2026-07-08",
      source: { system: "crm", projectId: "cmpe1xv2u0001la04qf71g5vl" },
    },
  ],

  locality: "Bucks County, PA",

  industries: ["commercial"],
  services: ["Branding photography"],


  intro: [
    "Brand photography for a launch: candid meetings, the team and the new space.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brokerage Launch — Innovate Real Estate — photo 1"),
    image("main", "02-photo-02.jpg", "Brokerage Launch — Innovate Real Estate — photo 2"),
    image("main", "03-photo-03.jpg", "Brokerage Launch — Innovate Real Estate — photo 3"),
    image("main", "04-photo-04.jpg", "Brokerage Launch — Innovate Real Estate — photo 4"),
    image("main", "05-photo-05.jpg", "Brokerage Launch — Innovate Real Estate — photo 5"),
    image("main", "06-photo-06.jpg", "Brokerage Launch — Innovate Real Estate — photo 6"),
    image("main", "07-photo-07.jpg", "Brokerage Launch — Innovate Real Estate — photo 7"),
    image("main", "08-photo-08.jpg", "Brokerage Launch — Innovate Real Estate — photo 8"),
    image("main", "09-photo-09.jpg", "Brokerage Launch — Innovate Real Estate — photo 9"),
    image("main", "10-photo-10.jpg", "Brokerage Launch — Innovate Real Estate — photo 10"),
  ],
};
