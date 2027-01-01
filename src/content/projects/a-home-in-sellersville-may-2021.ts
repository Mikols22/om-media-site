import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-sellersville-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-sellersville-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-sellersville-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-sellersville-may-2021",
  title: "A Garden-Front Townhome with a Fireplace — Sellersville",
  description:
    "Photography of a townhome with a colourful front garden, fireplace living room and backyard play area in Sellersville, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-10",
      source: { system: "hdphotohub", siteId: 263564 },
    },
  ],

  locality: "Sellersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Sellersville home in May 2021.",
    "A flower-lined front walk, a living room with a fireplace and ceiling fan, a warm wood kitchen and a backyard playset stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Townhome community with landscaped entry"),
    image("main", "02-photo-02.jpg", "Front walk lined with red and white flowering shrubs"),
    image("main", "03-photo-03.jpg", "Living room with a fireplace and ceiling fan"),
    image("main", "04-photo-04.jpg", "Dining area with a round table and wood floors"),
    image("main", "05-photo-05.jpg", "Kitchen with wood cabinets and white appliances"),
    image("main", "06-photo-06.jpg", "Bedroom with grey walls and a dark dresser"),
    image("main", "07-photo-07.jpg", "Bedroom with a tufted headboard and mirrored closet"),
    image("main", "08-photo-08.jpg", "Backyard with a wooden playset"),
  ],
};
