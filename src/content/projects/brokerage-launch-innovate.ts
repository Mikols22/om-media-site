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
    "Brand and launch photography for Innovate Real Estate in Bucks County, PA — the agent team at work and individual portraits in the new office.",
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
    "OM Media photographed the launch campaign for Innovate Real Estate, a new brokerage, in July 2026.",
    "The set pairs candid team meetings around the conference table with polished agent portraits against the brand’s black-and-green wall.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Innovate Real Estate team meeting in the conference room"),
    image("main", "02-photo-02.jpg", "Agents reviewing documents beside the Innovate logo wall"),
    image("main", "03-photo-03.jpg", "Team discussion around a wood conference table"),
    image("main", "04-photo-04.jpg", "Agents collaborating at a meeting"),
    image("main", "05-photo-05.jpg", "Two agents smiling during a client consultation"),
    image("main", "06-photo-06.jpg", "Agent portrait in front of the Innovate brand wall"),
    image("main", "07-photo-07.jpg", "Agent portrait in a blue blazer"),
    image("main", "08-photo-08.jpg", "Agent headshot against a black wall"),
    image("main", "09-photo-09.jpg", "Agent portrait in a colourful scarf"),
    image("main", "10-photo-10.jpg", "Full Innovate Real Estate team around the conference table"),
  ],
};
