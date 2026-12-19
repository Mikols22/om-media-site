import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/301-s-broad-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/301-s-broad-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/301-s-broad-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "301-s-broad-st-philadelphia",
  title: "301 S Broad St, Philadelphia",
  description:
    "301 S Broad St in Philadelphia — listing photography for Doug Pearson, March 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-06",
      source: { system: "hdphotohub", siteId: 882088 },
    },
  ],

  address: "301 S Broad St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Doug Pearson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Doug Pearson's listing in March 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "301 S Broad St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "301 S Broad St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "301 S Broad St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "301 S Broad St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "301 S Broad St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "301 S Broad St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "301 S Broad St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "301 S Broad St, Philadelphia — photo 8"),
  ],
};
