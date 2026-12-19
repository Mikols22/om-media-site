import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/217-windsor-way-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/217-windsor-way-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/217-windsor-way-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "217-windsor-way-doylestown",
  title: "217 Windsor Way, Doylestown",
  description:
    "217 Windsor Way in Doylestown — listing photography for Susan Langenstein, August 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-23",
      source: { system: "hdphotohub", siteId: 1088473 },
    },
  ],

  address: "217 Windsor Way, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Susan Langenstein",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Susan Langenstein's listing in August 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "217 Windsor Way, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "217 Windsor Way, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "217 Windsor Way, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "217 Windsor Way, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "217 Windsor Way, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "217 Windsor Way, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "217 Windsor Way, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "217 Windsor Way, Doylestown — photo 8"),
  ],
};
