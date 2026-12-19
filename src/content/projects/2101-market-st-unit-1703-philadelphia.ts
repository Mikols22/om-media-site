import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2101-market-st-unit-1703-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2101-market-st-unit-1703-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2101-market-st-unit-1703-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2101-market-st-unit-1703-philadelphia",
  title: "2101 Market St unit 1703, Philadelphia",
  description:
    "2101 Market St unit 1703 in Philadelphia — listing photography for Jason Kravitz, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-02",
      source: { system: "hdphotohub", siteId: 237513 },
    },
  ],

  address: "2101 Market St unit 1703, Philadelphia, PA",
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
    "Photographed for Jason Kravitz's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2101 Market St unit 1703, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "2101 Market St unit 1703, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "2101 Market St unit 1703, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "2101 Market St unit 1703, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "2101 Market St unit 1703, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "2101 Market St unit 1703, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "2101 Market St unit 1703, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "2101 Market St unit 1703, Philadelphia — photo 8"),
  ],
};
