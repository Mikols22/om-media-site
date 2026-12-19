import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/team-headshots-remco-insurance";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/team-headshots-remco-insurance/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/team-headshots-remco-insurance.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "team-headshots-remco-insurance",
  title: "Team Headshots — Remco Insurance",
  description:
    "Headshots and group portraits for an insurance agency — one consistent backdrop for every person, and the whole team in four settings.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-03-06",
      source: { system: "hdphotohub", siteId: 2738752 },
    },
  ],

  locality: "Trevose, PA",

  industries: ["headshots", "commercial"],
  services: ["Headshots", "Team photography"],

  credits: [
    {
      name: "Remco Insurance Services",
      role: "Client",
    },
  ],

  intro: [
    "Team headshots have one rule that matters more than any other: they have to match. A website's staff page reads as a firm only if every face has the same light, the same backdrop and the same crop, so every individual here is shot on one mottled blue with the light fixed in place, and people stepped in and out of the same spot.",
    "The group shots are done several ways on purpose — on white, on grey, outside against the building and inside the office — because a group photo gets used in very different places, from a printed brochure to a social banner, and one background never suits all of them.",
  ],

  images: [
    image("main", "01-team-office.jpg", "The whole team in the office"),
    image("main", "02-team-outside.jpg", "The team outside the office building"),
    image("main", "03-team-white.jpg", "The team on white"),
    image("main", "04-team-grey.jpg", "The team on grey"),
    image("main", "05-headshot-1.jpg", "Headshot on a mottled blue backdrop"),
    image("main", "06-headshot-2.jpg", "Headshot on a mottled blue backdrop"),
    image("main", "07-headshot-3.jpg", "Headshot on a mottled blue backdrop"),
    image("main", "08-headshot-4.jpg", "Headshot on a mottled blue backdrop"),
    image("main", "09-headshot-5.jpg", "Headshot on a mottled blue backdrop"),
    image("main", "10-headshot-6.jpg", "Headshot on a mottled blue backdrop"),
  ],
};
