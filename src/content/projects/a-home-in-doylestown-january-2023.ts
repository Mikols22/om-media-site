import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-january-2023";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-january-2023/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-january-2023.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-january-2023",
  title: "A Wooded Country Retreat — Doylestown",
  description:
    "Real estate photography of a country home on wooded grounds with a pond in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-24",
      source: { system: "hdphotohub", siteId: 839872 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown, PA property in January 2023.",
    "The photos show mature trees and a pond around the house, warm wood floors, a bedroom with a fireplace and a sunlit room lined with windows.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Exterior of the home seen across a pond, framed by tall bare trees"),
    image("main", "02-photo-02.jpg", "Wide lawn and mature trees surrounding the house"),
    image("main", "03-photo-03.jpg", "Wood-framed glass doors opening to a view of the grounds"),
    image("main", "04-photo-04.jpg", "Open living space with hardwood floors and a staircase"),
    image("main", "05-photo-05.jpg", "Bedroom with a fireplace, hardwood floors and a king bed"),
    image("main", "06-photo-06.jpg", "Bright room with a long run of windows over a radiator"),
    image("main", "07-photo-07.jpg", "Aerial view of the wooded property and pond"),
    image("main", "08-photo-08.jpg", "Black-and-white portrait of a man in a white hat"),
  ],
};
