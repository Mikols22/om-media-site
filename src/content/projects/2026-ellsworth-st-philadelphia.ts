import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2026-ellsworth-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2026-ellsworth-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2026-ellsworth-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2026-ellsworth-st-philadelphia",
  title: "2026 Ellsworth St, Philadelphia",
  description:
    "2026 Ellsworth St in Philadelphia — listing photography for Juliana Martell, February 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-11",
      source: { system: "hdphotohub", siteId: 1949768 },
    },
  ],

  address: "2026 Ellsworth St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in February 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2026 Ellsworth St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "2026 Ellsworth St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "2026 Ellsworth St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "2026 Ellsworth St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "2026 Ellsworth St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "2026 Ellsworth St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "2026 Ellsworth St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "2026 Ellsworth St, Philadelphia — photo 8"),
  ],
};
