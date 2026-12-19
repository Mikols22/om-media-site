import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1234-hamilton-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1234-hamilton-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1234-hamilton-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1234-hamilton-st-philadelphia",
  title: "1234 Hamilton St, Philadelphia",
  description:
    "1234 Hamilton St in Philadelphia — listing photography for Jason Kravitz, July 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2021",
      date: "2021-07-01",
      source: { system: "hdphotohub", siteId: 306728 },
    },
  ],

  address: "1234 Hamilton St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Jason Kravitz's listing in July 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1234 Hamilton St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1234 Hamilton St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1234 Hamilton St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1234 Hamilton St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1234 Hamilton St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1234 Hamilton St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1234 Hamilton St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1234 Hamilton St, Philadelphia — photo 8"),
  ],
};
