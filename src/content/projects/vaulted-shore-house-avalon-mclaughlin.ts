import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/vaulted-shore-house-avalon-mclaughlin";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/vaulted-shore-house-avalon-mclaughlin/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/vaulted-shore-house-avalon-mclaughlin.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "vaulted-shore-house-avalon-mclaughlin",
  title: "A Vaulted Shore House — Avalon",
  description:
    "Photography of a shore house in Avalon, NJ, built by McLaughlin Construction, with a timber-trussed great room under a beadboard vault, ocean views and a plunge pool, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-20",
      source: { system: "hdphotohub", siteId: 1582238 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "McLaughlin Construction",
      role: "Builder",
    },
  ],

  intro: [
    "OM Media photographed this Avalon shore house for McLaughlin Construction in June 2024.",
    "The photos show the white shingle exterior, a soaring beadboard ceiling, a navy kitchen island, a sunny dining area, an ocean-view great room and a backyard pool.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White shore house with a front porch under blue sky"),
    image("main", "02-photo-02.jpg", "Beadboard vaulted ceiling with tall windows and a pendant"),
    image("main", "03-photo-03.jpg", "Kitchen with a navy island and white cabinetry"),
    image("main", "04-photo-04.jpg", "Staircase with wood treads and a cable railing"),
    image("main", "05-photo-05.jpg", "Dining area with a round table and lantern chandelier"),
    image("main", "06-photo-06.jpg", "Great room with timber trusses, white sofas and ocean views"),
    image("main", "07-photo-07.jpg", "Backyard plunge pool with stone surround"),
    image("main", "08-photo-08.jpg", "Laundry room with stacked washer and dryer"),
  ],
};
