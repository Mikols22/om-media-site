import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/901-n-penn-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/901-n-penn-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/901-n-penn-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "901-n-penn-st-philadelphia",
  title: "901 N Penn St, Philadelphia",
  description:
    "901 N Penn St in Philadelphia — listing photography for Cary Simons, May 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-12",
      source: { system: "hdphotohub", siteId: 2201126 },
    },
  ],

  address: "901 N Penn St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in May 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "901 N Penn St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "901 N Penn St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "901 N Penn St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "901 N Penn St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "901 N Penn St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "901 N Penn St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "901 N Penn St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "901 N Penn St, Philadelphia — photo 8"),
  ],
};
