import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/meadow-rd-west-windsor-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/meadow-rd-west-windsor-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/meadow-rd-west-windsor-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "meadow-rd-west-windsor-township",
  title: "Meadow Rd, West Windsor Township",
  description:
    "Aerial real estate photography of wooded land on Meadow Rd in West Windsor Township, NJ, listed by Janet Stefandl of Compass and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-04",
      source: { system: "hdphotohub", siteId: 1332622 },
    },
  ],

  address: "Meadow Rd, West Windsor Township, NJ",
  locality: "West Windsor Township, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Janet Stefandl-Compass",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed the Meadow Rd property in March 2024.",
    "The drone photos show the wooded acreage, its clearings and access path, and how the land sits among nearby roads, fields and neighborhoods.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of wooded land with a cleared path"),
    image("main", "02-photo-02.jpg", "Aerial view of the property beside a road"),
    image("main", "03-photo-03.jpg", "Aerial view of woodland near nearby buildings"),
    image("main", "04-photo-04.jpg", "Aerial view looking across the wooded parcel"),
    image("main", "05-photo-05.jpg", "Overhead view of trees and clearings"),
    image("main", "06-photo-06.jpg", "Aerial view of the parcel's edge and tree line"),
    image("main", "07-photo-07.jpg", "Wide aerial view of the land and surrounding area"),
    image("main", "08-photo-08.jpg", "Cleared path through the woods"),
  ],
};
