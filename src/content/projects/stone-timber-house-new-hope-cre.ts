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
    "Photography of a newly built stone-and-timber house in New Hope, PA, by CRE Development, with stacked-stone fireplaces, an arched door and a vaulted timber great room, photographed by OM Media.",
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
    "OM Media photographed this New Hope house for CRE Development in October 2024.",
    "The photos show the stone-and-siding exterior, rich material details, a finished lower level, a navy paneled room and a vaulted great room with a wood ceiling and a stacked-stone fireplace.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone-and-siding house with a dark roof on an open lawn"),
    image("main", "02-photo-02.jpg", "Side view of the new house and its landscaped yard"),
    image("main", "03-photo-03.jpg", "Close-up of a stone tile surface"),
    image("main", "04-photo-04.jpg", "Close-up of a marble countertop over wood cabinetry with black pulls"),
    image("main", "05-photo-05.jpg", "Finished lower level with carpet and a wood staircase"),
    image("main", "06-photo-06.jpg", "Glass-enclosed shower with light tile"),
    image("main", "07-photo-07.jpg", "Room with a navy paneled accent wall and ceiling fan"),
    image("main", "08-photo-08.jpg", "Vaulted great room with a wood ceiling, arched windows and a stacked-stone fireplace"),
  ],
};
