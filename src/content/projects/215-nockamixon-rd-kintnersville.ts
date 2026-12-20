import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/215-nockamixon-rd-kintnersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/215-nockamixon-rd-kintnersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/215-nockamixon-rd-kintnersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "215-nockamixon-rd-kintnersville",
  title: "215 Nockamixon Rd, Kintnersville",
  description:
    "Real estate photography of 215 Nockamixon Rd, a Bucks County farm property in Kintnersville, PA with rolling fields and a classic bank barn, listed by Revi Haviv.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2026",
      date: "2026-04-24",
      source: { system: "hdphotohub", siteId: 2975506 },
    },
  ],

  address: "215 Nockamixon Rd, Kintnersville, PA",
  locality: "Kintnersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Kintnersville property in April 2026.",
    "Drone views show the farmhouse surrounded by open fields, while the set also covers the long porch, the stone bank barn and the warm wood-panelled interiors.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the farmhouse and rolling fields"),
    image("main", "02-photo-02.jpg", "Drone view over the farm fields and lane"),
    image("main", "03-photo-03.jpg", "Stone and white bank barn"),
    image("main", "04-photo-04.jpg", "Long covered porch overlooking the lawn"),
    image("main", "05-photo-05.jpg", "Garages and outbuildings under a blue sky"),
    image("main", "06-photo-06.jpg", "Wood-panelled dining room with a chandelier"),
    image("main", "07-photo-07.jpg", "Bedroom with a quilt and blue trim"),
    image("main", "08-photo-08.jpg", "Inside the timber-framed barn"),
  ],
};
