import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/renovation-gladwyne-colonial";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/renovation-gladwyne-colonial/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/renovation-gladwyne-colonial.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "renovation-gladwyne-colonial",
  title: "A Renovation Taking Shape — Gladwyne",
  description:
    "Construction progress photography of a large home renovation in Gladwyne, PA, by Colonial Construction, photographed mid-build by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-27",
      source: { system: "hdphotohub", siteId: 1990420 },
    },
  ],

  locality: "Gladwyne, PA",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Colonial Construction",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Colonial Construction renovation in Gladwyne in February 2025.",
    "The photos show the house and grounds, new framing opening up the rooms, crews at work and a vaulted timber roof structure taking shape.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Front of the house and gravel drive on a winter day"),
    image("main", "02-photo-02.jpg", "Rear of the house with landscaping and a pond"),
    image("main", "03-photo-03.jpg", "New wood framing opening up the interior"),
    image("main", "04-photo-04.jpg", "Worker installing insulation between studs"),
    image("main", "05-photo-05.jpg", "Tennis court and outbuilding in the wooded grounds"),
    image("main", "06-photo-06.jpg", "Worker on a ladder in a framed room"),
    image("main", "07-photo-07.jpg", "Vaulted timber rafters over an open space"),
    image("main", "08-photo-08.jpg", "Staircase and wood framing at the entry"),
  ],
};
