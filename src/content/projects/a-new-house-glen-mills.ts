import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-new-house-glen-mills";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-new-house-glen-mills/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-new-house-glen-mills.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cms65mzv20001k104e1btgxsj. */
export const project: Project = {
  slug: "a-new-house-glen-mills",
  title: "A Light-Filled New Home — Glen Mills",
  description:
    "A new house in Glen Mills, shared between the builder and the designer — coffered ceilings and a bay-window breakfast room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2026",
      date: "2026-08-24",
      source: { system: "crm", projectId: "cms65mzv20001k104e1btgxsj" },
    },
  ],

  locality: "Glen Mills, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Janiczek Homes",
      role: "Builder",
    },
  ],

  intro: [
    "One shoot split between the builder and the interior designer, so the set covers both the architecture and the finished rooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Light-Filled New Home — Glen Mills — photo 1"),
    image("main", "02-photo-02.jpg", "A Light-Filled New Home — Glen Mills — photo 2"),
    image("main", "03-photo-03.jpg", "A Light-Filled New Home — Glen Mills — photo 3"),
    image("main", "04-photo-04.jpg", "A Light-Filled New Home — Glen Mills — photo 4"),
    image("main", "05-photo-05.jpg", "A Light-Filled New Home — Glen Mills — photo 5"),
    image("main", "06-photo-06.jpg", "A Light-Filled New Home — Glen Mills — photo 6"),
    image("main", "07-photo-07.jpg", "A Light-Filled New Home — Glen Mills — photo 7"),
    image("main", "08-photo-08.jpg", "A Light-Filled New Home — Glen Mills — photo 8"),
    image("main", "09-photo-09.jpg", "A Light-Filled New Home — Glen Mills — photo 9"),
    image("main", "10-photo-10.jpg", "A Light-Filled New Home — Glen Mills — photo 10"),
  ],
};
