import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/c1-zoning-jamison";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/c1-zoning-jamison/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/c1-zoning-jamison.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "c1-zoning-jamison",
  title: "A Commercial Property — Jamison",
  description:
    "C1 ZONING*** in Jamison — listing photography for Lisa Povlow, July 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2024",
      date: "2024-07-15",
      source: { system: "hdphotohub", siteId: 1592309 },
    },
  ],

  address: "C1 ZONING***, Jamison, PA",
  locality: "Jamison, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Lisa Povlow",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Lisa Povlow's listing in July 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "A Commercial Property — Jamison — photo 1"),
    image("main", "02-photo-02.jpg", "A Commercial Property — Jamison — photo 2"),
    image("main", "03-photo-03.jpg", "A Commercial Property — Jamison — photo 3"),
    image("main", "04-photo-04.jpg", "A Commercial Property — Jamison — photo 4"),
    image("main", "05-photo-05.jpg", "A Commercial Property — Jamison — photo 5"),
    image("main", "06-photo-06.jpg", "A Commercial Property — Jamison — photo 6"),
    image("main", "07-photo-07.jpg", "A Commercial Property — Jamison — photo 7"),
    image("main", "08-photo-08.jpg", "A Commercial Property — Jamison — photo 8"),
  ],
};
