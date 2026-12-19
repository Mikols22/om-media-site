import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/175-wiltshire-ln-warminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/175-wiltshire-ln-warminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/175-wiltshire-ln-warminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "175-wiltshire-ln-warminster",
  title: "175 Wiltshire Ln, Warminster",
  description:
    "175 Wiltshire Ln in Warminster — listing photography for Stacy Hilman, April 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-04",
      source: { system: "hdphotohub", siteId: 2029751 },
    },
  ],

  address: "175 Wiltshire Ln, Warminster, PA",
  locality: "Warminster, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stacy Hilman",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Stacy Hilman's listing in April 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "175 Wiltshire Ln, Warminster — photo 1"),
    image("main", "02-photo-02.jpg", "175 Wiltshire Ln, Warminster — photo 2"),
    image("main", "03-photo-03.jpg", "175 Wiltshire Ln, Warminster — photo 3"),
    image("main", "04-photo-04.jpg", "175 Wiltshire Ln, Warminster — photo 4"),
    image("main", "05-photo-05.jpg", "175 Wiltshire Ln, Warminster — photo 5"),
    image("main", "06-photo-06.jpg", "175 Wiltshire Ln, Warminster — photo 6"),
    image("main", "07-photo-07.jpg", "175 Wiltshire Ln, Warminster — photo 7"),
    image("main", "08-photo-08.jpg", "175 Wiltshire Ln, Warminster — photo 8"),
  ],
};
