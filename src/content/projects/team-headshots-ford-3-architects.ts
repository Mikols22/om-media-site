import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/team-headshots-ford-3-architects";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/team-headshots-ford-3-architects/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/team-headshots-ford-3-architects.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "team-headshots-ford-3-architects",
  title: "Team Headshots — Ford 3 Architects",
  description:
    "Outdoor portraits for Ford 3 Architects in the autumn light at Lambertville.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-28",
      source: { system: "hdphotohub", siteId: 393560 },
    },
  ],

  locality: "Lambertville, NJ",

  industries: ["headshots", "architecture"],
  services: ["Headshots", "Portrait photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Client",
    },
  ],

  intro: [
    "Shot outside rather than in a studio, with autumn colour behind — portraits that feel like the firm rather than like an office.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Team Headshots — Ford 3 Architects — photo 1"),
    image("main", "02-photo-02.jpg", "Team Headshots — Ford 3 Architects — photo 2"),
    image("main", "03-photo-03.jpg", "Team Headshots — Ford 3 Architects — photo 3"),
    image("main", "04-photo-04.jpg", "Team Headshots — Ford 3 Architects — photo 4"),
  ],
};
