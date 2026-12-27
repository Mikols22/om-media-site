import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1185-rydal-ln-southampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1185-rydal-ln-southampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1185-rydal-ln-southampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1185-rydal-ln-southampton",
  title: "1185 Rydal Ln, Southampton",
  description:
    "Real estate photography of 1185 Rydal Ln, a white colonial with a billiards room on a tree-lined lot in Southampton, PA, listed by Kurt Marhefka and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-09",
      source: { system: "hdphotohub", siteId: 827100 },
    },
  ],

  address: "1185 Rydal Ln, Southampton, PA",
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
    "OM Media photographed 1185 Rydal Ln in January 2023.",
    "The photos show a white colonial behind mature trees, hardwood floors throughout, a billiards room and a sage-green bathroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial home behind mature trees and a front lawn"),
    image("main", "02-photo-02.jpg", "Entry hall with hardwood floors and a view into the living spaces"),
    image("main", "03-photo-03.jpg", "Billiards room with a red-felt pool table and chandelier"),
    image("main", "04-photo-04.jpg", "Window with a valance above a small table and chandelier"),
    image("main", "05-photo-05.jpg", "Bathroom with sage-green tile and a white vanity"),
    image("main", "06-photo-06.jpg", "Laundry and mudroom with white cabinets and coat hooks"),
    image("main", "07-photo-07.jpg", "Backyard lawn with a fence and tall trees"),
    image("main", "08-photo-08.jpg", "Side yard and lawn beneath a large tree"),
  ],
};
