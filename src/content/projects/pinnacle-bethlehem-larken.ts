import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/pinnacle-bethlehem-larken";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/pinnacle-bethlehem-larken/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/pinnacle-bethlehem-larken.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "pinnacle-bethlehem-larken",
  title: "The Pinnacle Mixed-Use Building — Bethlehem",
  description:
    "Photography of The Pinnacle, a mixed-use building by Larken Associates in Bethlehem, PA — the tower from the air, street-level shops and a mural-filled café.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-04",
      source: { system: "hdphotohub", siteId: 773328 },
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
    "OM Media photographed The Pinnacle for Larken Associates in November 2022.",
    "Drone views of the tower in autumn colour, the leasing signage and storefronts, and a café with a bold graffiti mural show off a lively mixed-use address.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of The Pinnacle tower and Bethlehem in autumn"),
    image("main", "02-photo-02.jpg", "The Pinnacle building against a blue sky"),
    image("main", "03-photo-03.jpg", "Leasing sign and building facade"),
    image("main", "04-photo-04.jpg", "Storefront café with outdoor seating"),
    image("main", "05-photo-05.jpg", "Pinnacle entrance and street-level shops"),
    image("main", "06-photo-06.jpg", "Bright lobby with glass doors"),
    image("main", "07-photo-07.jpg", "Café with a colourful graffiti mural"),
    image("main", "08-photo-08.jpg", "Digital building directory in the lobby"),
  ],
};
