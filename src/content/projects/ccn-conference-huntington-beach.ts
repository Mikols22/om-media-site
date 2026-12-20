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
    "Event photography of the Certified Contractors Network (CCN) conference in Huntington Beach, CA — keynotes, breakout sessions and the awards ceremony.",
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
    "OM Media travelled to Huntington Beach in May 2026 to cover the Certified Contractors Network conference.",
    "The set captures the keynotes, packed sessions and the evening awards on stage in front of the CCN backdrop.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Keynote speaker on stage in a black suit"),
    image("main", "02-photo-02.jpg", "Presenter speaking beside a pricing slide"),
    image("main", "03-photo-03.jpg", "Attendees seated at conference tables"),
    image("main", "04-photo-04.jpg", "Award winners celebrating on stage"),
    image("main", "05-photo-05.jpg", "Speaker at the podium in front of the CCN logo"),
    image("main", "06-photo-06.jpg", "Award presentation on stage"),
    image("main", "07-photo-07.jpg", "Two contractors shaking hands at the awards"),
    image("main", "08-photo-08.jpg", "Award winners posing in front of the CCN backdrop"),
    image("main", "09-photo-09.jpg", "Three award recipients on stage"),
    image("main", "10-photo-10.jpg", "Host speaking at the podium"),
  ],
};
