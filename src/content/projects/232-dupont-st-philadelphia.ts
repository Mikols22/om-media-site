import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/232-dupont-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/232-dupont-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/232-dupont-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "232-dupont-st-philadelphia",
  title: "232 Dupont St, Philadelphia",
  description:
    "Real estate photography of 232 Dupont St, a Manayunk rowhome with hardwood floors and a screened back porch in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-04",
      source: { system: "hdphotohub", siteId: 947291 },
    },
  ],

  address: "232 Dupont St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Philadelphia listing in May 2023.",
    "The photos show a stone rowhome on a hillside street, a white staircase and granite kitchen, warm hardwood floors throughout, a screened porch facing the trees and a terraced backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone rowhomes on a hillside street"),
    image("main", "02-photo-02.jpg", "Living room with white staircase and kitchen beyond"),
    image("main", "03-photo-03.jpg", "Kitchen with white cabinets and granite counters"),
    image("main", "04-photo-04.jpg", "Room with built-in shelving and ceiling fan"),
    image("main", "05-photo-05.jpg", "Room with hardwood floor and staircase"),
    image("main", "06-photo-06.jpg", "Bedroom with window and hardwood floor"),
    image("main", "07-photo-07.jpg", "Screened porch facing the trees"),
    image("main", "08-photo-08.jpg", "Rear of the rowhomes with terraced yard"),
  ],
};
