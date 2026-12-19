import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2106-cross-creek-rd-macungie";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2106-cross-creek-rd-macungie/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2106-cross-creek-rd-macungie.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2106-cross-creek-rd-macungie",
  title: "2106 Cross Creek Rd, Macungie",
  description:
    "2106 Cross Creek Rd in Macungie — listing photography for Katie Werner, November 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-06",
      source: { system: "hdphotohub", siteId: 1197296 },
    },
  ],

  address: "2106 Cross Creek Rd, Macungie, PA",
  locality: "Macungie, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Katie Werner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Katie Werner's listing in November 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2106 Cross Creek Rd, Macungie — photo 1"),
    image("main", "02-photo-02.jpg", "2106 Cross Creek Rd, Macungie — photo 2"),
    image("main", "03-photo-03.jpg", "2106 Cross Creek Rd, Macungie — photo 3"),
    image("main", "04-photo-04.jpg", "2106 Cross Creek Rd, Macungie — photo 4"),
    image("main", "05-photo-05.jpg", "2106 Cross Creek Rd, Macungie — photo 5"),
    image("main", "06-photo-06.jpg", "2106 Cross Creek Rd, Macungie — photo 6"),
    image("main", "07-photo-07.jpg", "2106 Cross Creek Rd, Macungie — photo 7"),
    image("main", "08-photo-08.jpg", "2106 Cross Creek Rd, Macungie — photo 8"),
  ],
};
