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
    "6 Dunham Ln in Newtown — listing photography for Martin Millner, April 2025.",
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
    "Photographed for Martin Millner's listing in April 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6 Dunham Ln, Newtown — photo 1"),
    image("main", "02-photo-02.jpg", "6 Dunham Ln, Newtown — photo 2"),
    image("main", "03-photo-03.jpg", "6 Dunham Ln, Newtown — photo 3"),
    image("main", "04-photo-04.jpg", "6 Dunham Ln, Newtown — photo 4"),
    image("main", "05-photo-05.jpg", "6 Dunham Ln, Newtown — photo 5"),
    image("main", "06-photo-06.jpg", "6 Dunham Ln, Newtown — photo 6"),
    image("main", "07-photo-07.jpg", "6 Dunham Ln, Newtown — photo 7"),
    image("main", "08-photo-08.jpg", "6 Dunham Ln, Newtown — photo 8"),
  ],
};
