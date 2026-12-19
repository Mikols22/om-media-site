import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1203-waverly-walkway-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1203-waverly-walkway-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1203-waverly-walkway-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1203-waverly-walkway-philadelphia",
  title: "1203 Waverly Walkway, Philadelphia",
  description:
    "1203 Waverly Walkway in Philadelphia — listing photography for Ryan Cortez, March 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-11",
      source: { system: "hdphotohub", siteId: 220979 },
    },
  ],

  address: "1203 Waverly Walkway, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ryan Cortez's listing in March 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1203 Waverly Walkway, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1203 Waverly Walkway, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1203 Waverly Walkway, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1203 Waverly Walkway, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1203 Waverly Walkway, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1203 Waverly Walkway, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1203 Waverly Walkway, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1203 Waverly Walkway, Philadelphia — photo 8"),
  ],
};
