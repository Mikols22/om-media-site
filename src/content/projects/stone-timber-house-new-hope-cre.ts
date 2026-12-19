import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/stone-timber-house-new-hope-cre";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/stone-timber-house-new-hope-cre/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/stone-timber-house-new-hope-cre.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "stone-timber-house-new-hope-cre",
  title: "A New Stone-and-Timber House — New Hope",
  description:
    "A new house in New Hope by CRE Development — stacked-stone fireplaces, an arched door and a vaulted timber great room.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-30",
      source: { system: "hdphotohub", siteId: 1749531 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["commercial", "architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "CRE Development",
      role: "Developer",
    },
  ],

  intro: [
    "New construction with traditional materials: a stone chimney wall, a cedar-lined vault and an arched entry.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A New Stone-and-Timber House — New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "A New Stone-and-Timber House — New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "A New Stone-and-Timber House — New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "A New Stone-and-Timber House — New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "A New Stone-and-Timber House — New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "A New Stone-and-Timber House — New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "A New Stone-and-Timber House — New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "A New Stone-and-Timber House — New Hope — photo 8"),
  ],
};
