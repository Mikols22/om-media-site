import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/711-lippincott-ave-moorestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/711-lippincott-ave-moorestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/711-lippincott-ave-moorestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "711-lippincott-ave-moorestown",
  title: "711 Lippincott Ave, Moorestown",
  description:
    "711 Lippincott Ave in Moorestown — listing photography for Cary Simons, July 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2024",
      date: "2024-07-31",
      source: { system: "hdphotohub", siteId: 1634136 },
    },
  ],

  address: "711 Lippincott Ave, Moorestown, NJ",
  locality: "Moorestown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in July 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "711 Lippincott Ave, Moorestown — photo 1"),
    image("main", "02-photo-02.jpg", "711 Lippincott Ave, Moorestown — photo 2"),
    image("main", "03-photo-03.jpg", "711 Lippincott Ave, Moorestown — photo 3"),
    image("main", "04-photo-04.jpg", "711 Lippincott Ave, Moorestown — photo 4"),
    image("main", "05-photo-05.jpg", "711 Lippincott Ave, Moorestown — photo 5"),
    image("main", "06-photo-06.jpg", "711 Lippincott Ave, Moorestown — photo 6"),
    image("main", "07-photo-07.jpg", "711 Lippincott Ave, Moorestown — photo 7"),
    image("main", "08-photo-08.jpg", "711 Lippincott Ave, Moorestown — photo 8"),
  ],
};
