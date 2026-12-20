import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/corporate-headshots-larken-associates";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/corporate-headshots-larken-associates/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/corporate-headshots-larken-associates.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cms7m0n4r0001l204qlnjebol. */
export const project: Project = {
  slug: "corporate-headshots-larken-associates",
  title: "Corporate Headshots — Larken Associates",
  description:
    "Corporate headshots and environmental portraits for Larken Associates in White House Station, NJ.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2026",
      date: "2026-08-03",
      source: { system: "crm", projectId: "cms7m0n4r0001l204qlnjebol" },
    },
  ],

  locality: "White House Station, NJ",

  industries: ["headshots"],
  services: ["Headshots", "Group portraits"],


  intro: [
    "OM Media photographed Larken Associates’ leadership and team in August 2026.",
    "Consistent dark-toned studio headshots sit alongside relaxed environmental portraits made around the office.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Executive headshot with a statement necklace"),
    image("main", "02-photo-02.jpg", "Executive headshot in a navy suit"),
    image("main", "03-photo-03.jpg", "Environmental portrait of a team member by bookshelves"),
    image("main", "04-photo-04.jpg", "Team member headshot in a navy top"),
    image("main", "05-photo-05.jpg", "Executive seated portrait in the office"),
    image("main", "06-photo-06.jpg", "Leader standing portrait in a modern lounge"),
    image("main", "07-photo-07.jpg", "Smiling team member headshot"),
    image("main", "08-photo-08.jpg", "Team member headshot with blonde hair"),
    image("main", "09-photo-09.jpg", "Executive headshot in a black blazer"),
    image("main", "10-photo-10.jpg", "Smiling executive headshot in a suit"),
  ],
};
