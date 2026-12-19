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
    "215 Nockamixon Rd in Kintnersville — listing photography for Revi Haviv, April 2026.",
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
    "Photographed for Revi Haviv's listing in April 2026: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "215 Nockamixon Rd, Kintnersville — photo 1"),
    image("main", "02-photo-02.jpg", "215 Nockamixon Rd, Kintnersville — photo 2"),
    image("main", "03-photo-03.jpg", "215 Nockamixon Rd, Kintnersville — photo 3"),
    image("main", "04-photo-04.jpg", "215 Nockamixon Rd, Kintnersville — photo 4"),
    image("main", "05-photo-05.jpg", "215 Nockamixon Rd, Kintnersville — photo 5"),
    image("main", "06-photo-06.jpg", "215 Nockamixon Rd, Kintnersville — photo 6"),
    image("main", "07-photo-07.jpg", "215 Nockamixon Rd, Kintnersville — photo 7"),
    image("main", "08-photo-08.jpg", "215 Nockamixon Rd, Kintnersville — photo 8"),
  ],
};
