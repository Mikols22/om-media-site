import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/house-and-pool-ottsville-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/house-and-pool-ottsville-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/house-and-pool-ottsville-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "house-and-pool-ottsville-gemmi",
  title: "A House and Pool — Ottsville",
  description:
    "A house in Ottsville by Gemmi Construction — the pool terrace, the gardens and a covered breezeway, photographed from the air.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-10",
      source: { system: "hdphotohub", siteId: 970506 },
    },
  ],

  locality: "Ottsville, PA",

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
    "A summer shoot of the outdoor work: a long pool, stone terraces and a covered walk between the house and garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A House and Pool — Ottsville — photo 1"),
    image("main", "02-photo-02.jpg", "A House and Pool — Ottsville — photo 2"),
    image("main", "03-photo-03.jpg", "A House and Pool — Ottsville — photo 3"),
    image("main", "04-photo-04.jpg", "A House and Pool — Ottsville — photo 4"),
    image("main", "05-photo-05.jpg", "A House and Pool — Ottsville — photo 5"),
    image("main", "06-photo-06.jpg", "A House and Pool — Ottsville — photo 6"),
  ],
};
