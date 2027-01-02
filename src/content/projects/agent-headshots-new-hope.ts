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
    "Professional headshots of Keller Williams real estate agents in New Hope, PA, photographed by OM Media in front of bookshelves for a warm, approachable look.",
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
    "OM Media photographed these headshots for Keller Williams agents in New Hope.",
    "The portraits use soft light and a bookshelf backdrop for a warm, polished feel.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Agent headshot in a dark suit in front of bookshelves"),
    image("main", "02-photo-02.jpg", "Agent headshot with glasses against a soft background"),
    image("main", "03-photo-03.jpg", "Group portrait of five agents in dark attire"),
  ],
};
