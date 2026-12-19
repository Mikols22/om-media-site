import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/kitchen-solebury-middleton-lane";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/kitchen-solebury-middleton-lane/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/kitchen-solebury-middleton-lane.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "kitchen-solebury-middleton-lane",
  title: "A Kitchen at Middleton Lane — Solebury",
  description:
    "A kitchen in Solebury built by Probert Construction with millwork by Freedom Millwork.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2026",
      date: "2026-02-02",
      source: { system: "hdphotohub", siteId: 2788070 },
    },
    {
      id: "s2785619",
      label: "January 2026",
      date: "2026-01-30",
      source: { system: "hdphotohub", siteId: 2785619 },
    },
  ],

  locality: "Solebury, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Probert Construction",
      role: "Builder",
    },
    {
      name: "Freedom Millwork",
      role: "Millwork",
    },
  ],

  intro: [
    "Custom millwork, a built-in refrigerator wall and a rangetop under a plaster hood, photographed close.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Kitchen at Middleton Lane — Solebury — photo 1"),
    image("main", "02-photo-02.jpg", "A Kitchen at Middleton Lane — Solebury — photo 2"),
    image("main", "03-photo-03.jpg", "A Kitchen at Middleton Lane — Solebury — photo 3"),
    image("main", "04-photo-04.jpg", "A Kitchen at Middleton Lane — Solebury — photo 4"),
    image("main", "05-photo-05.jpg", "A Kitchen at Middleton Lane — Solebury — photo 5"),
    image("main", "06-photo-06.jpg", "A Kitchen at Middleton Lane — Solebury — photo 6"),
    image("main", "07-photo-07.jpg", "A Kitchen at Middleton Lane — Solebury — photo 7"),
    image("main", "08-photo-08.jpg", "A Kitchen at Middleton Lane — Solebury — photo 8"),
    image("s2785619", "01-photo-01.jpg", "A Kitchen at Middleton Lane — Solebury — photo 1"),
    image("s2785619", "02-photo-02.jpg", "A Kitchen at Middleton Lane — Solebury — photo 2"),
    image("s2785619", "03-photo-03.jpg", "A Kitchen at Middleton Lane — Solebury — photo 3"),
    image("s2785619", "04-photo-04.jpg", "A Kitchen at Middleton Lane — Solebury — photo 4"),
    image("s2785619", "05-photo-05.jpg", "A Kitchen at Middleton Lane — Solebury — photo 5"),
    image("s2785619", "06-photo-06.jpg", "A Kitchen at Middleton Lane — Solebury — photo 6"),
    image("s2785619", "07-photo-07.jpg", "A Kitchen at Middleton Lane — Solebury — photo 7"),
    image("s2785619", "08-photo-08.jpg", "A Kitchen at Middleton Lane — Solebury — photo 8"),
  ],
};
