import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/11-broad-street-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/11-broad-street-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/11-broad-street-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "11-broad-street-stockton",
  title: "11 Broad Street, Stockton",
  description:
    "11 Broad Street in Stockton — listing photography for Beth Danese, March 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-11",
      source: { system: "hdphotohub", siteId: 223013 },
    },
  ],

  address: "11 Broad Street, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Beth Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Beth Danese's listing in March 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "11 Broad Street, Stockton — photo 1"),
    image("main", "02-photo-02.jpg", "11 Broad Street, Stockton — photo 2"),
    image("main", "03-photo-03.jpg", "11 Broad Street, Stockton — photo 3"),
    image("main", "04-photo-04.jpg", "11 Broad Street, Stockton — photo 4"),
    image("main", "05-photo-05.jpg", "11 Broad Street, Stockton — photo 5"),
    image("main", "06-photo-06.jpg", "11 Broad Street, Stockton — photo 6"),
    image("main", "07-photo-07.jpg", "11 Broad Street, Stockton — photo 7"),
    image("main", "08-photo-08.jpg", "11 Broad Street, Stockton — photo 8"),
  ],
};
