import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1310-dennis-rd-southampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1310-dennis-rd-southampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1310-dennis-rd-southampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1310-dennis-rd-southampton",
  title: "1310 Dennis Rd, Southampton",
  description:
    "Real estate photography of 1310 Dennis Rd, a colonial on a large lot in Southampton, PA, listed by Kurt Marhefka.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2025",
      date: "2025-09-08",
      source: { system: "hdphotohub", siteId: 2508962 },
    },
  ],

  address: "1310 Dennis Rd, Southampton, PA",
  locality: "Southampton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kurt Marhefka",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Southampton home in September 2025.",
    "A classic colonial with a covered patio, bright living spaces and a full lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Colonial at 1310 Dennis Rd with a long drive"),
    image("main", "02-photo-02.jpg", "Living room with a sofa and armchair"),
    image("main", "03-photo-03.jpg", "Dining room with a chandelier"),
    image("main", "04-photo-04.jpg", "Bright living room with windows"),
    image("main", "05-photo-05.jpg", "Blue bedroom with a ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with a dark wood bed"),
    image("main", "07-photo-07.jpg", "Covered patio with seating"),
    image("main", "08-photo-08.jpg", "Unfinished lower level"),
  ],
};
