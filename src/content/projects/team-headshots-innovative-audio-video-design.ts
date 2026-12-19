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
    "Studio headshots for Innovative Audio & Video Design, in suit and casual looks against white.",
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
    "Two looks per person — a jacket for proposals and something more relaxed for the website — shot against white so they drop cleanly onto any background.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Team Headshots — Innovative Audio & Video Design — photo 1"),
    image("main", "02-photo-02.jpg", "Team Headshots — Innovative Audio & Video Design — photo 2"),
    image("main", "03-photo-03.jpg", "Team Headshots — Innovative Audio & Video Design — photo 3"),
    image("main", "04-photo-04.jpg", "Team Headshots — Innovative Audio & Video Design — photo 4"),
    image("main", "05-photo-05.jpg", "Team Headshots — Innovative Audio & Video Design — photo 5"),
    image("main", "06-photo-06.jpg", "Team Headshots — Innovative Audio & Video Design — photo 6"),
  ],
};
