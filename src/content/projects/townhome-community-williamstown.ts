import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/townhome-community-williamstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/townhome-community-williamstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/townhome-community-williamstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "townhome-community-williamstown",
  title: "A Townhome Community — Williamstown",
  description:
    "A new townhome community under construction in Williamstown for Ryan Homes, shot in the snow from the ground and the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-02",
      source: { system: "hdphotohub", siteId: 2762655 },
    },
  ],

  locality: "Williamstown, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Homes",
      role: "Builder",
    },
  ],

  intro: [
    "Progress photography for the builder: the finished blocks, the next phase going up and the site from above.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Townhome Community — Williamstown — photo 1"),
    image("main", "02-photo-02.jpg", "A Townhome Community — Williamstown — photo 2"),
    image("main", "03-photo-03.jpg", "A Townhome Community — Williamstown — photo 3"),
    image("main", "04-photo-04.jpg", "A Townhome Community — Williamstown — photo 4"),
    image("main", "05-photo-05.jpg", "A Townhome Community — Williamstown — photo 5"),
    image("main", "06-photo-06.jpg", "A Townhome Community — Williamstown — photo 6"),
    image("main", "07-photo-07.jpg", "A Townhome Community — Williamstown — photo 7"),
    image("main", "08-photo-08.jpg", "A Townhome Community — Williamstown — photo 8"),
  ],
};
