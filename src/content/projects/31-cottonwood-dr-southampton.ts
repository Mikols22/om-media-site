import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/31-cottonwood-dr-southampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/31-cottonwood-dr-southampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/31-cottonwood-dr-southampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "31-cottonwood-dr-southampton",
  title: "31 Cottonwood Dr, Southampton",
  description:
    "31 Cottonwood Dr in Southampton — listing photography for Clinton Polchan, April 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-16",
      source: { system: "hdphotohub", siteId: 1424189 },
    },
  ],

  address: "31 Cottonwood Dr, Southampton, PA",
  locality: "Southampton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Clinton Polchan's listing in April 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "31 Cottonwood Dr, Southampton — photo 1"),
    image("main", "02-photo-02.jpg", "31 Cottonwood Dr, Southampton — photo 2"),
    image("main", "03-photo-03.jpg", "31 Cottonwood Dr, Southampton — photo 3"),
    image("main", "04-photo-04.jpg", "31 Cottonwood Dr, Southampton — photo 4"),
    image("main", "05-photo-05.jpg", "31 Cottonwood Dr, Southampton — photo 5"),
    image("main", "06-photo-06.jpg", "31 Cottonwood Dr, Southampton — photo 6"),
    image("main", "07-photo-07.jpg", "31 Cottonwood Dr, Southampton — photo 7"),
    image("main", "08-photo-08.jpg", "31 Cottonwood Dr, Southampton — photo 8"),
  ],
};
