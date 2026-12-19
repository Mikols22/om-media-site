import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2101-market-st-3902-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2101-market-st-3902-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2101-market-st-3902-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2101-market-st-3902-philadelphia",
  title: "2101 Market St #3902, Philadelphia",
  description:
    "2101 Market St #3902 in Philadelphia — listing photography for Jason Kravitz, December 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2023",
      date: "2023-12-05",
      source: { system: "hdphotohub", siteId: 1232128 },
    },
  ],

  address: "2101 Market St #3902, Philadelphia, PA",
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
    "Photographed for Jason Kravitz's listing in December 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2101 Market St #3902, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "2101 Market St #3902, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "2101 Market St #3902, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "2101 Market St #3902, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "2101 Market St #3902, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "2101 Market St #3902, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "2101 Market St #3902, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "2101 Market St #3902, Philadelphia — photo 8"),
  ],
};
