import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/743-s-2nd-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/743-s-2nd-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/743-s-2nd-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "743-s-2nd-st-philadelphia",
  title: "743 S 2nd ST, Philadelphia",
  description:
    "743 S 2nd ST in Philadelphia — listing photography for Melanie Stecura, July 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-19",
      source: { system: "hdphotohub", siteId: 1053746 },
    },
  ],

  address: "743 S 2nd ST, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Melanie Stecura's listing in July 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "743 S 2nd ST, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "743 S 2nd ST, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "743 S 2nd ST, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "743 S 2nd ST, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "743 S 2nd ST, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "743 S 2nd ST, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "743 S 2nd ST, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "743 S 2nd ST, Philadelphia — photo 8"),
  ],
};
