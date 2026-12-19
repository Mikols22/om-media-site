import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6279-pa-412-riegelsville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6279-pa-412-riegelsville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6279-pa-412-riegelsville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6279-pa-412-riegelsville",
  title: "6279 PA-412, Riegelsville",
  description:
    "6279 PA-412 in Riegelsville — listing photography for Ali Jankowski, February 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2021",
      date: "2021-02-04",
      source: { system: "hdphotohub", siteId: 203439 },
    },
  ],

  address: "6279 PA-412, Riegelsville, PA",
  locality: "Riegelsville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Jankowski's listing in February 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "6279 PA-412, Riegelsville — photo 1"),
    image("main", "02-photo-02.jpg", "6279 PA-412, Riegelsville — photo 2"),
    image("main", "03-photo-03.jpg", "6279 PA-412, Riegelsville — photo 3"),
    image("main", "04-photo-04.jpg", "6279 PA-412, Riegelsville — photo 4"),
    image("main", "05-photo-05.jpg", "6279 PA-412, Riegelsville — photo 5"),
    image("main", "06-photo-06.jpg", "6279 PA-412, Riegelsville — photo 6"),
    image("main", "07-photo-07.jpg", "6279 PA-412, Riegelsville — photo 7"),
    image("main", "08-photo-08.jpg", "6279 PA-412, Riegelsville — photo 8"),
  ],
};
