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
    "Headshots for the Lutter team against a warm timber-slat backdrop in the studio.",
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
    "A darker, warmer backdrop — vertical timber slats — gives these portraits a different feel from the usual white or grey, and suits a company that wanted to look approachable.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Team Headshots — Lutter, Inc. — photo 1"),
    image("main", "02-photo-02.jpg", "Team Headshots — Lutter, Inc. — photo 2"),
    image("main", "03-photo-03.jpg", "Team Headshots — Lutter, Inc. — photo 3"),
    image("main", "04-photo-04.jpg", "Team Headshots — Lutter, Inc. — photo 4"),
    image("main", "05-photo-05.jpg", "Team Headshots — Lutter, Inc. — photo 5"),
    image("main", "06-photo-06.jpg", "Team Headshots — Lutter, Inc. — photo 6"),
  ],
};
