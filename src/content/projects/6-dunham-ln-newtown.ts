import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6-dunham-ln-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6-dunham-ln-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6-dunham-ln-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6-dunham-ln-newtown",
  title: "6 Dunham Ln, Newtown",
  description:
    "Real estate photography of 6 Dunham Ln, a brick colonial with a wood kitchen and a tray-ceiling primary suite in Newtown, PA, listed by Martin Millner and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-11",
      source: { system: "hdphotohub", siteId: 2120619 },
    },
  ],

  address: "6 Dunham Ln, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6 Dunham Ln in Newtown in April 2025.",
    "The photos show the brick colonial with dormers, a kitchen with wood cabinets and a breakfast table, a two-story foyer, a primary bedroom with a tray ceiling and an aerial view of the street.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick colonial with dormers and a front walk"),
    image("main", "02-photo-02.jpg", "Kitchen with wood cabinets, a chandelier and breakfast table"),
    image("main", "03-photo-03.jpg", "Front door with a sidelight and wainscoted hall"),
    image("main", "04-photo-04.jpg", "Foyer with a staircase and large wall portrait"),
    image("main", "05-photo-05.jpg", "Primary bedroom with a tray ceiling and ceiling fan"),
    image("main", "06-photo-06.jpg", "Bedroom with a dark accent wall and floral bedding"),
    image("main", "07-photo-07.jpg", "Powder room with striped walls and a pedestal sink"),
    image("main", "08-photo-08.jpg", "Aerial view of the brick homes and cul-de-sac"),
  ],
};
