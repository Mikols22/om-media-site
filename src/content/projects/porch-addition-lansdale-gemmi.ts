import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/porch-addition-lansdale-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/porch-addition-lansdale-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/porch-addition-lansdale-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "porch-addition-lansdale-gemmi",
  title: "A Porch and Addition — Lansdale",
  description:
    "A new screened porch and addition on a Lansdale house by Gemmi Construction.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-31",
      source: { system: "hdphotohub", siteId: 948407 },
    },
  ],

  locality: "Lansdale, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "John Gemmi",
      role: "Builder",
      company: "Gemmi Construction",
    },
  ],

  intro: [
    "The new porch blends with the original house: a gabled screened room, a kitchen opened up behind, and a new chimney.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Porch and Addition — Lansdale — photo 1"),
    image("main", "02-photo-02.jpg", "A Porch and Addition — Lansdale — photo 2"),
    image("main", "03-photo-03.jpg", "A Porch and Addition — Lansdale — photo 3"),
    image("main", "04-photo-04.jpg", "A Porch and Addition — Lansdale — photo 4"),
    image("main", "05-photo-05.jpg", "A Porch and Addition — Lansdale — photo 5"),
    image("main", "06-photo-06.jpg", "A Porch and Addition — Lansdale — photo 6"),
    image("main", "07-photo-07.jpg", "A Porch and Addition — Lansdale — photo 7"),
    image("main", "08-photo-08.jpg", "A Porch and Addition — Lansdale — photo 8"),
  ],
};
