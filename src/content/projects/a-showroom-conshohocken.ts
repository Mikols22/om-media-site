import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-showroom-conshohocken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-showroom-conshohocken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-showroom-conshohocken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmt7el6ht0001l7043z0vzb53. */
export const project: Project = {
  slug: "a-showroom-conshohocken",
  title: "A Dramatic Design Showroom — Conshohocken",
  description:
    "A design showroom in Conshohocken — a suspended fireplace, a steel stair and a double-height room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2026",
      date: "2026-09-22",
      source: { system: "crm", projectId: "cmt7el6ht0001l7043z0vzb53" },
    },
  ],

  locality: "Conshohocken, PA",

  industries: ["interior-design", "commercial"],
  services: ["Interior photography"],

  credits: [
    {
      name: "Richard Gacek",
      role: "Designer",
      company: "Gacek Design",
    },
  ],

  intro: [
    "A full day in a space built to show off: the hanging fireplace is the centrepiece and the set is built around it.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Dramatic Design Showroom — Conshohocken — photo 1"),
    image("main", "02-photo-02.jpg", "A Dramatic Design Showroom — Conshohocken — photo 2"),
    image("main", "03-photo-03.jpg", "A Dramatic Design Showroom — Conshohocken — photo 3"),
    image("main", "04-photo-04.jpg", "A Dramatic Design Showroom — Conshohocken — photo 4"),
    image("main", "05-photo-05.jpg", "A Dramatic Design Showroom — Conshohocken — photo 5"),
    image("main", "06-photo-06.jpg", "A Dramatic Design Showroom — Conshohocken — photo 6"),
    image("main", "07-photo-07.jpg", "A Dramatic Design Showroom — Conshohocken — photo 7"),
    image("main", "08-photo-08.jpg", "A Dramatic Design Showroom — Conshohocken — photo 8"),
  ],
};
