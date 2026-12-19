import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/708-n-american-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/708-n-american-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/708-n-american-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "708-n-american-st-philadelphia",
  title: "708 N American St, Philadelphia",
  description:
    "708 N American St in Philadelphia — listing photography for Alon Seltzer, January 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2022",
      date: "2022-01-27",
      source: { system: "hdphotohub", siteId: 451824 },
    },
  ],

  address: "708 N American St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Alon Seltzer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Alon Seltzer's listing in January 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "708 N American St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "708 N American St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "708 N American St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "708 N American St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "708 N American St, Philadelphia — photo 5"),
  ],
};
