import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2024-green-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2024-green-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2024-green-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2024-green-st-philadelphia",
  title: "2024 Green St, Philadelphia",
  description:
    "2024 Green St in Philadelphia — listing photography for Cary Simons, February 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-21",
      source: { system: "hdphotohub", siteId: 1985288 },
    },
    {
      id: "s1678257",
      label: "August 2024",
      date: "2024-08-22",
      source: { system: "hdphotohub", siteId: 1678257 },
    },
  ],

  address: "2024 Green St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in February 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2024 Green St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "2024 Green St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "2024 Green St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "2024 Green St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "2024 Green St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "2024 Green St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "2024 Green St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "2024 Green St, Philadelphia — photo 8"),
    image("s1678257", "01-photo-01.jpg", "2024 Green St, Philadelphia — photo 1"),
    image("s1678257", "02-photo-02.jpg", "2024 Green St, Philadelphia — photo 2"),
    image("s1678257", "03-photo-03.jpg", "2024 Green St, Philadelphia — photo 3"),
    image("s1678257", "04-photo-04.jpg", "2024 Green St, Philadelphia — photo 4"),
    image("s1678257", "05-photo-05.jpg", "2024 Green St, Philadelphia — photo 5"),
    image("s1678257", "06-photo-06.jpg", "2024 Green St, Philadelphia — photo 6"),
    image("s1678257", "07-photo-07.jpg", "2024 Green St, Philadelphia — photo 7"),
    image("s1678257", "08-photo-08.jpg", "2024 Green St, Philadelphia — photo 8"),
  ],
};
