import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/rittenhouse-square-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/rittenhouse-square-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/rittenhouse-square-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "rittenhouse-square-philadelphia",
  title: "Rittenhouse Square, Philadelphia",
  description:
    "Rittenhouse Square in Philadelphia — listing photography for Alon Seltzer, April 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-22",
      source: { system: "hdphotohub", siteId: 1436015 },
    },
    {
      id: "s767572",
      label: "October 2022",
      date: "2022-10-18",
      source: { system: "hdphotohub", siteId: 767572 },
    },
  ],

  address: "Rittenhouse Square, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Alon Seltzer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Alon Seltzer's listing in April 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Rittenhouse Square, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "Rittenhouse Square, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "Rittenhouse Square, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "Rittenhouse Square, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "Rittenhouse Square, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "Rittenhouse Square, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "Rittenhouse Square, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "Rittenhouse Square, Philadelphia — photo 8"),
    image("s767572", "01-photo-01.jpg", "Rittenhouse Square, Philadelphia — photo 1"),
    image("s767572", "02-photo-02.jpg", "Rittenhouse Square, Philadelphia — photo 2"),
    image("s767572", "03-photo-03.jpg", "Rittenhouse Square, Philadelphia — photo 3"),
    image("s767572", "04-photo-04.jpg", "Rittenhouse Square, Philadelphia — photo 4"),
    image("s767572", "05-photo-05.jpg", "Rittenhouse Square, Philadelphia — photo 5"),
    image("s767572", "06-photo-06.jpg", "Rittenhouse Square, Philadelphia — photo 6"),
    image("s767572", "07-photo-07.jpg", "Rittenhouse Square, Philadelphia — photo 7"),
    image("s767572", "08-photo-08.jpg", "Rittenhouse Square, Philadelphia — photo 8"),
  ],
};
