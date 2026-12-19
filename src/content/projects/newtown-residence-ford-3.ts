import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/newtown-residence-ford-3";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/newtown-residence-ford-3/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/newtown-residence-ford-3.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "newtown-residence-ford-3",
  title: "A Residence — Newtown",
  description:
    "A renovated Newtown house by Ford 3 Architects — a navy kitchen island, quartz counters and light-filled rooms.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "April 2022",
      date: "2022-04-21",
      source: { system: "hdphotohub", siteId: 539792 },
    },
  ],

  locality: "Newtown, PA",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ford 3 Architects",
      role: "Architect",
    },
  ],

  intro: [
    "Residential work for the firm: a kitchen built around a deep-blue island, with the counters and finishes photographed close.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Residence — Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "A Residence — Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "A Residence — Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "A Residence — Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "A Residence — Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "A Residence — Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "A Residence — Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "A Residence — Newtown — photo 8"),
  ],
};
