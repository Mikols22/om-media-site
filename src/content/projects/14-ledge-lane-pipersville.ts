import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/14-ledge-lane-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/14-ledge-lane-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/14-ledge-lane-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "14-ledge-lane-pipersville",
  title: "14 Ledge Lane, Pipersville",
  description:
    "14 Ledge Lane in Pipersville — listing photography for Georgi Sensing, February 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2025",
      date: "2025-02-18",
      source: { system: "hdphotohub", siteId: 1991387 },
    },
  ],

  address: "14 Ledge Lane, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Georgi Sensing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Georgi Sensing's listing in February 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "14 Ledge Lane, Pipersville — photo 1"),
    image("main", "02-photo-02.jpg", "14 Ledge Lane, Pipersville — photo 2"),
    image("main", "03-photo-03.jpg", "14 Ledge Lane, Pipersville — photo 3"),
    image("main", "04-photo-04.jpg", "14 Ledge Lane, Pipersville — photo 4"),
    image("main", "05-photo-05.jpg", "14 Ledge Lane, Pipersville — photo 5"),
    image("main", "06-photo-06.jpg", "14 Ledge Lane, Pipersville — photo 6"),
    image("main", "07-photo-07.jpg", "14 Ledge Lane, Pipersville — photo 7"),
    image("main", "08-photo-08.jpg", "14 Ledge Lane, Pipersville — photo 8"),
  ],
};
