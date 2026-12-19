import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-heritage-hills-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-heritage-hills-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-heritage-hills-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-heritage-hills-washington-crossing",
  title: "30 Heritage Hills, Washington Crossing",
  description:
    "30 Heritage Hills in Washington Crossing — listing photography for Madeline Jones, April 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-02",
      source: { system: "hdphotohub", siteId: 235893 },
    },
  ],

  address: "30 Heritage Hills, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Madeline Jones's listing in April 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "30 Heritage Hills, Washington Crossing — photo 1"),
    image("main", "02-photo-02.jpg", "30 Heritage Hills, Washington Crossing — photo 2"),
    image("main", "03-photo-03.jpg", "30 Heritage Hills, Washington Crossing — photo 3"),
    image("main", "04-photo-04.jpg", "30 Heritage Hills, Washington Crossing — photo 4"),
    image("main", "05-photo-05.jpg", "30 Heritage Hills, Washington Crossing — photo 5"),
    image("main", "06-photo-06.jpg", "30 Heritage Hills, Washington Crossing — photo 6"),
    image("main", "07-photo-07.jpg", "30 Heritage Hills, Washington Crossing — photo 7"),
    image("main", "08-photo-08.jpg", "30 Heritage Hills, Washington Crossing — photo 8"),
  ],
};
