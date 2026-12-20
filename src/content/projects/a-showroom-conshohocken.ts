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
    "Interior photography of Gacek Design’s showroom in Conshohocken, PA — a suspended fireplace, floating steel stair and double-height living space.",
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
    "OM Media photographed Gacek Design’s Conshohocken showroom over a full day in September 2026.",
    "The centrepiece is a suspended black fireplace beneath a steel stair, framed by layered lounge seating, a billiards room and a sleek conference space.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Double-height showroom with a suspended black fireplace"),
    image("main", "02-photo-02.jpg", "Hanging fireplace surrounded by curved lounge chairs"),
    image("main", "03-photo-03.jpg", "Floating steel staircase above the lounge"),
    image("main", "04-photo-04.jpg", "Sunken lounge with a curved sectional sofa"),
    image("main", "05-photo-05.jpg", "Linear fireplace wall with walnut cabinetry"),
    image("main", "06-photo-06.jpg", "Living area with a navy sofa and glass coffee table"),
    image("main", "07-photo-07.jpg", "Billiards room off the main showroom"),
    image("main", "08-photo-08.jpg", "Conference room with a long dark table"),
  ],
};
