import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/team-headshots-innovative-audio-video-design";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/team-headshots-innovative-audio-video-design/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/team-headshots-innovative-audio-video-design.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "team-headshots-innovative-audio-video-design",
  title: "Team Headshots — Innovative Audio & Video Design",
  description:
    "Team headshots for Innovative Audio & Video Design (IAVD) in Doylestown, PA, on a clean white background.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "December 2025",
      date: "2025-12-29",
      source: { system: "hdphotohub", siteId: 2724704 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots", "commercial"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Innovative Audio & Video Design",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed the IAVD team in December 2025 as part of the company’s rebrand.",
    "Bright, consistent white-background headshots in two outfits give the team a polished, approachable look across the new website.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Smiling headshot in a navy quarter-zip"),
    image("main", "02-photo-02.jpg", "Headshot in a navy quarter-zip on white"),
    image("main", "03-photo-03.jpg", "Headshot in a navy blazer"),
    image("main", "04-photo-04.jpg", "Professional headshot in a blazer"),
    image("main", "05-photo-05.jpg", "Casual portrait in a green sweater"),
    image("main", "06-photo-06.jpg", "Smiling headshot in a green quarter-zip"),
  ],
};
