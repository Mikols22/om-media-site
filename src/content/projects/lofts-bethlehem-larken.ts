import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/lofts-bethlehem-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/lofts-bethlehem-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/lofts-bethlehem-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "lofts-bethlehem-larken",
  title: "Downtown Lofts — Bethlehem",
  description:
    "Multifamily photography of a loft building in downtown Bethlehem, PA by Larken Associates — the streetscape, a timber-ceilinged lobby lounge and a sculptural open staircase.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-07",
      source: { system: "hdphotohub", siteId: 1146979 },
    },
  ],

  locality: "Bethlehem, PA",

  industries: ["commercial", "communities-multi-family"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Larken Associates",
      role: "Developer",
    },
  ],

  intro: [
    "OM Media photographed these Bethlehem lofts for Larken Associates.",
    "Street-level views of the new building on Bethlehem's main corridor are paired with the wood-slat lobby lounge, the mailroom and the dramatic open stair.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Loft building and downtown Bethlehem from above"),
    image("main", "02-photo-02.jpg", "Exterior stair and planting"),
    image("main", "03-photo-03.jpg", "Lobby lounge under a wood-slat ceiling"),
    image("main", "04-photo-04.jpg", "Open stair landing with black railings"),
    image("main", "05-photo-05.jpg", "Overhead view of the steel and oak stair"),
    image("main", "06-photo-06.jpg", "Lounge with a blue sofa and framed art"),
    image("main", "07-photo-07.jpg", "New loft building along the street"),
    image("main", "08-photo-08.jpg", "Building entrance and parking access"),
  ],
};
