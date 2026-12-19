import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/130-e-court-st-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/130-e-court-st-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/130-e-court-st-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "130-e-court-st-doylestown",
  title: "130 E Court St, Doylestown",
  description:
    "130 E Court St in Doylestown — listing photography for Lisa Povlow, February 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2023",
      date: "2023-02-21",
      source: { system: "hdphotohub", siteId: 858459 },
    },
  ],

  address: "130 E Court St, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lisa Povlow's listing in February 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "130 E Court St, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "130 E Court St, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "130 E Court St, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "130 E Court St, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "130 E Court St, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "130 E Court St, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "130 E Court St, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "130 E Court St, Doylestown — photo 8"),
  ],
};
