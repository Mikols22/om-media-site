import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/team-portraits-gormley-furlong";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/team-portraits-gormley-furlong/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/team-portraits-gormley-furlong.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "team-portraits-gormley-furlong",
  title: "Team Portraits — Gormley Furlong Wealth Advisory Group",
  description:
    "Headshots and team portraits for a wealth advisory group — individual portraits on navy, and the team together in the lobby of their building.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2026-01-06",
      source: { system: "hdphotohub", siteId: 2718674 },
    },
  ],

  locality: "Morrisville, PA",

  industries: ["headshots", "commercial"],
  services: ["Headshots", "Team photography"],

  credits: [
    {
      name: "Gormley Furlong Wealth Advisory Group",
      role: "Client",
    },
  ],

  intro: [
    "A wealth advisory practice sells trust, and its headshots are often the first thing a prospective client looks at, so these are kept classic: navy jackets against a deep blue backdrop, light from one side, nothing that will look dated in five years.",
    "The group portraits move out of the studio setup into the lobby, using the stone wall and the glass stair as a backdrop. The team is arranged both seated and standing, and in smaller pairs and trios for the advisors who work together, so the firm has a picture for every page of its site.",
  ],

  images: [
    image("main", "01-team-lobby.jpg", "The team in the lobby, a stone wall and glass stair behind"),
    image("main", "02-team-seated.jpg", "The team seated and standing in the lobby"),
    image("main", "03-advisor-team.jpg", "An advisor team of four on the stair landing"),
    image("main", "04-advisor-pair.jpg", "Two advisors together in the lobby"),
    image("main", "05-headshot-1.jpg", "Headshot on a deep blue backdrop"),
    image("main", "06-headshot-2.jpg", "Headshot on a deep blue backdrop"),
    image("main", "07-headshot-3.jpg", "Headshot on a deep blue backdrop"),
    image("main", "08-headshot-4.jpg", "Headshot on a deep blue backdrop"),
    image("main", "09-headshot-5.jpg", "Headshot on a deep blue backdrop"),
    image("main", "10-headshot-6.jpg", "Headshot on a deep blue backdrop"),
  ],
};
