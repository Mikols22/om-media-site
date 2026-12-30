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
    "Team headshots and group portraits for Ford 3 Architects, photographed outdoors in autumn light in Lambertville, NJ, by OM Media.",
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
    "OM Media photographed the Ford 3 Architects team in Lambertville in October 2021. The portraits use warm autumn foliage as a backdrop, with individual headshots, a candid black-and-white moment and a full team photo on the lawn.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Headshot of a team member in a navy blazer against golden foliage"),
    image("main", "02-photo-02.jpg", "Headshot of a smiling team member in a dark jacket with autumn colour behind"),
    image("main", "03-photo-03.jpg", "Black-and-white candid of team members talking outdoors"),
    image("main", "04-photo-04.jpg", "Full team standing in a line on a lawn before autumn trees"),
  ],
};
