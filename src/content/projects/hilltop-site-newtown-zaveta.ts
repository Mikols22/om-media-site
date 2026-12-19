import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/hilltop-site-newtown-zaveta";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/hilltop-site-newtown-zaveta/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/hilltop-site-newtown-zaveta.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "hilltop-site-newtown-zaveta",
  title: "A Hilltop Homesite — Newtown",
  description:
    "Aerial photographs of a building site in Newtown for Zaveta Custom Homes, before construction.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2021",
      date: "2021-01-20",
      source: { system: "hdphotohub", siteId: 200134 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Zaveta Custom Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Land photography from the air: the ponds, fields and tree lines that would shape the house.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Hilltop Homesite — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Hilltop Homesite — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Hilltop Homesite — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Hilltop Homesite — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Hilltop Homesite — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Hilltop Homesite — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Hilltop Homesite — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Hilltop Homesite — Newtown — photo 8"),
  ],
};
