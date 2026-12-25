import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/open-plan-renovation-yardley-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/open-plan-renovation-yardley-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/open-plan-renovation-yardley-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "open-plan-renovation-yardley-gemmi",
  title: "A Light-Filled Open-Plan Renovation — Yardley",
  description:
    "Interior photography of an open-plan home renovation in Yardley, PA, by Gemmi Construction and styled by Be Susan Design, with steel-framed glass, a long dining table and a white kitchen, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-31",
      source: { system: "hdphotohub", siteId: 996946 },
    },
  ],

  locality: "Yardley, PA",

  industries: ["commercial", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
    {
      name: "Susan Taylor",
      role: "Interior Designer",
      company: "Be Susan Design",
    },
  ],

  intro: [
    "OM Media photographed this Yardley renovation in May 2023.",
    "The photos show a dining room framed by black steel-and-glass partitions, a crisp white kitchen with pendant lights, a dark wood sideboard, and a serene primary bedroom under a vaulted ceiling.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining room with long table and black steel-framed glass wall"),
    image("main", "02-photo-02.jpg", "Dining table with white chairs and pendant light"),
    image("main", "03-photo-03.jpg", "Dark sideboard with framed botanical art"),
    image("main", "04-photo-04.jpg", "White kitchen with open shelving"),
    image("main", "05-photo-05.jpg", "White kitchen island with pendant lights and vases"),
    image("main", "06-photo-06.jpg", "Doorway view into the dining area"),
    image("main", "07-photo-07.jpg", "Vaulted primary bedroom with four-poster bed"),
    image("main", "08-photo-08.jpg", "White kitchen counter beneath windows"),
  ],
};
