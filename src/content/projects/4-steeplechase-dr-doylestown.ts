import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4-steeplechase-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4-steeplechase-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4-steeplechase-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4-steeplechase-dr-doylestown",
  title: "4 Steeplechase Dr, Doylestown",
  description:
    "4 Steeplechase Dr in Doylestown — listing photography for Caitlin Deppeler, May 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-05",
      source: { system: "hdphotohub", siteId: 2157638 },
    },
  ],

  address: "4 Steeplechase Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Caitlin Deppeler",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Caitlin Deppeler's listing in May 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4 Steeplechase Dr, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "4 Steeplechase Dr, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "4 Steeplechase Dr, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "4 Steeplechase Dr, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "4 Steeplechase Dr, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "4 Steeplechase Dr, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "4 Steeplechase Dr, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "4 Steeplechase Dr, Doylestown — photo 8"),
  ],
};
