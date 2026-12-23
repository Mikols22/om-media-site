import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-lutter-inc";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-lutter-inc/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-lutter-inc.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-lutter-inc",
  title: "Team Headshots — Lutter, Inc.",
  description:
    "Professional team headshots for Lutter, Inc., photographed by OM Media in Doylestown, PA, on timber-slat, gray and white backdrops.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-15",
      source: { system: "hdphotohub", siteId: 1445697 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots", "commercial"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Lutter, Inc.",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed headshots for the Lutter, Inc. team in May 2024.",
    "The portraits are bright and approachable, shot against a warm timber-slat wall, soft gray backdrops and a clean white background.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Smiling man in a navy suit against a timber-slat backdrop"),
    image("main", "02-photo-02.jpg", "Smiling man in a suit and light blue shirt against a dark backdrop"),
    image("main", "03-photo-03.jpg", "Smiling woman in a white top against a soft gray backdrop"),
    image("main", "04-photo-04.jpg", "Smiling man in a navy suit against a gray backdrop"),
    image("main", "05-photo-05.jpg", "Smiling man with a beard in a gray blazer against a gray backdrop"),
    image("main", "06-photo-06.jpg", "Woman in a dark blazer against a white background"),
  ],
};
