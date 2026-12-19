import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/197-station-dr-dublin";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/197-station-dr-dublin/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/197-station-dr-dublin.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "197-station-dr-dublin",
  title: "197 Station Dr, Dublin",
  description:
    "197 Station Dr in Dublin — listing photography for Cary Simons, March 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-12",
      source: { system: "hdphotohub", siteId: 1353251 },
    },
  ],

  address: "197 Station Dr, Dublin, PA",
  locality: "Dublin, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in March 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "197 Station Dr, Dublin — photo 1"),
    image("main", "02-photo-02.jpg", "197 Station Dr, Dublin — photo 2"),
    image("main", "03-photo-03.jpg", "197 Station Dr, Dublin — photo 3"),
    image("main", "04-photo-04.jpg", "197 Station Dr, Dublin — photo 4"),
    image("main", "05-photo-05.jpg", "197 Station Dr, Dublin — photo 5"),
    image("main", "06-photo-06.jpg", "197 Station Dr, Dublin — photo 6"),
    image("main", "07-photo-07.jpg", "197 Station Dr, Dublin — photo 7"),
    image("main", "08-photo-08.jpg", "197 Station Dr, Dublin — photo 8"),
  ],
};
