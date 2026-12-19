import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-earles-ln-newtown-square";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-earles-ln-newtown-square/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-earles-ln-newtown-square.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-earles-ln-newtown-square",
  title: "2 Earles Ln, Newtown Square",
  description:
    "2 Earles Ln in Newtown Square — listing photography for Lavinia Smerconish, April 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-30",
      source: { system: "hdphotohub", siteId: 2168070 },
    },
  ],

  address: "2 Earles Ln, Newtown Square, PA",
  locality: "Newtown Square, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lavinia Smerconish's listing in April 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2 Earles Ln, Newtown Square — photo 1"),
    image("main", "02-photo-02.jpg", "2 Earles Ln, Newtown Square — photo 2"),
    image("main", "03-photo-03.jpg", "2 Earles Ln, Newtown Square — photo 3"),
    image("main", "04-photo-04.jpg", "2 Earles Ln, Newtown Square — photo 4"),
    image("main", "05-photo-05.jpg", "2 Earles Ln, Newtown Square — photo 5"),
    image("main", "06-photo-06.jpg", "2 Earles Ln, Newtown Square — photo 6"),
    image("main", "07-photo-07.jpg", "2 Earles Ln, Newtown Square — photo 7"),
    image("main", "08-photo-08.jpg", "2 Earles Ln, Newtown Square — photo 8"),
  ],
};
