import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/estate-celebration-malvern";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/estate-celebration-malvern/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/estate-celebration-malvern.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "estate-celebration-malvern",
  title: "A Summer Garden Celebration — Malvern",
  description:
    "Event and lifestyle photography of a summer celebration on a stone estate in Malvern, PA, with the couple, guests and a pool party, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-24",
      source: { system: "hdphotohub", siteId: 1641417 },
    },
  ],

  locality: "Malvern, PA",

  industries: ["events", "lifestyle"],
  services: ["Event photography"],


  intro: [
    "OM Media photographed this Malvern estate celebration in August 2024.",
    "The photos capture the couple in white beneath a floral arch, family moments on the lawn, guests gathered on the terrace and a lively pool party.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Couple dressed in white beneath a floral arch"),
    image("main", "02-photo-02.jpg", "Couple sharing a tender moment with a young child"),
    image("main", "03-photo-03.jpg", "Couple standing at the arched front door of a stone home"),
    image("main", "04-photo-04.jpg", "Couple walking across the lawn in front of the estate"),
    image("main", "05-photo-05.jpg", "Guests gathered together on the terrace"),
    image("main", "06-photo-06.jpg", "Couple greeting guests beneath a floral arch"),
    image("main", "07-photo-07.jpg", "Couple sharing a kiss and showing a ring"),
    image("main", "08-photo-08.jpg", "Couple in white posing on the front walk"),
    image("main", "09-photo-09.jpg", "Family group gathered beneath the floral arch"),
    image("main", "10-photo-10.jpg", "Guests floating on an inflatable in the pool"),
  ],
};
