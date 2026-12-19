import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/headshots-laurie-dau-team";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/headshots-laurie-dau-team/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/headshots-laurie-dau-team.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "headshots-laurie-dau-team",
  title: "Team Portraits — Laurie Dau Team",
  description:
    "Group and individual portraits for the Laurie Dau real-estate team, shot on white.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2025",
      date: "2025-06-09",
      source: { system: "hdphotohub", siteId: 2261350 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["headshots", "real-estate"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Laurie Dau Team",
      role: "Client",
    },
  ],

  intro: [
    "A real-estate team needs the group shot for signs and ads as much as the individual headshots, so this session covered both, full-length and head-and-shoulders.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Team Portraits — Laurie Dau Team — photo 1"),
    image("main", "02-photo-02.jpg", "Team Portraits — Laurie Dau Team — photo 2"),
    image("main", "03-photo-03.jpg", "Team Portraits — Laurie Dau Team — photo 3"),
    image("main", "04-photo-04.jpg", "Team Portraits — Laurie Dau Team — photo 4"),
    image("main", "05-photo-05.jpg", "Team Portraits — Laurie Dau Team — photo 5"),
  ],
};
