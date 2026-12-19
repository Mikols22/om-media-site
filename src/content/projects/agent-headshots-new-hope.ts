import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/agent-headshots-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/agent-headshots-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/agent-headshots-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "agent-headshots-new-hope",
  title: "Agent Headshots — Keller Williams",
  description:
    "Headshots for Keller Williams agents, shot in front of bookshelves for a warmer look.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2001",
      date: "2001-11-23",
      source: { system: "hdphotohub", siteId: 432800 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["headshots", "real-estate"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Keller Williams",
      role: "Client",
    },
  ],

  intro: [
    "A softer setting than a plain backdrop — a library wall, out of focus — gives these agent portraits a little more character.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Agent Headshots — Keller Williams — photo 1"),
    image("main", "02-photo-02.jpg", "Agent Headshots — Keller Williams — photo 2"),
    image("main", "03-photo-03.jpg", "Agent Headshots — Keller Williams — photo 3"),
  ],
};
