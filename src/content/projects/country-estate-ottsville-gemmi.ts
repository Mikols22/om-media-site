import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/country-estate-ottsville-gemmi";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/country-estate-ottsville-gemmi/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/country-estate-ottsville-gemmi.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "country-estate-ottsville-gemmi",
  title: "A Country Estate — Ottsville",
  description:
    "A country estate in Ottsville by Gemmi Construction — a pro kitchen, a lavender bath and gardens with a pond and footbridge.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2022",
      date: "2022-10-25",
      source: { system: "hdphotohub", siteId: 751798 },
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
    "A big property photographed from the kitchen out to the grounds: stone terraces, a pond crossed by a timber bridge and gardens at sunset.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Country Estate — Ottsville — photo 1"),
    image("main", "02-photo-02.jpg", "A Country Estate — Ottsville — photo 2"),
    image("main", "03-photo-03.jpg", "A Country Estate — Ottsville — photo 3"),
    image("main", "04-photo-04.jpg", "A Country Estate — Ottsville — photo 4"),
    image("main", "05-photo-05.jpg", "A Country Estate — Ottsville — photo 5"),
    image("main", "06-photo-06.jpg", "A Country Estate — Ottsville — photo 6"),
    image("main", "07-photo-07.jpg", "A Country Estate — Ottsville — photo 7"),
    image("main", "08-photo-08.jpg", "A Country Estate — Ottsville — photo 8"),
  ],
};
