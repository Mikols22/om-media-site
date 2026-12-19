import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/833-camp-wawa-rd-schwenksville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/833-camp-wawa-rd-schwenksville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/833-camp-wawa-rd-schwenksville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "833-camp-wawa-rd-schwenksville",
  title: "833 Camp Wawa Rd, Schwenksville",
  description:
    "833 Camp Wawa Rd in Schwenksville — listing photography for Petrina Unger, July 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-12",
      source: { system: "hdphotohub", siteId: 1042712 },
    },
  ],

  address: "833 Camp Wawa Rd, Schwenksville, PA",
  locality: "Schwenksville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Petrina Unger",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Petrina Unger's listing in July 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "833 Camp Wawa Rd, Schwenksville — photo 1"),
    image("main", "02-photo-02.jpg", "833 Camp Wawa Rd, Schwenksville — photo 2"),
    image("main", "03-photo-03.jpg", "833 Camp Wawa Rd, Schwenksville — photo 3"),
    image("main", "04-photo-04.jpg", "833 Camp Wawa Rd, Schwenksville — photo 4"),
    image("main", "05-photo-05.jpg", "833 Camp Wawa Rd, Schwenksville — photo 5"),
    image("main", "06-photo-06.jpg", "833 Camp Wawa Rd, Schwenksville — photo 6"),
    image("main", "07-photo-07.jpg", "833 Camp Wawa Rd, Schwenksville — photo 7"),
    image("main", "08-photo-08.jpg", "833 Camp Wawa Rd, Schwenksville — photo 8"),
  ],
};
