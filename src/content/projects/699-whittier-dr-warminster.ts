import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/699-whittier-dr-warminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/699-whittier-dr-warminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/699-whittier-dr-warminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "699-whittier-dr-warminster",
  title: "699 Whittier Dr, Warminster",
  description:
    "699 Whittier Dr in Warminster — listing photography for Cary Simons, June 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-12",
      source: { system: "hdphotohub", siteId: 1007871 },
    },
  ],

  address: "699 Whittier Dr, Warminster, PA",
  locality: "Warminster, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in June 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "699 Whittier Dr, Warminster — photo 1"),
    image("main", "02-photo-02.jpg", "699 Whittier Dr, Warminster — photo 2"),
    image("main", "03-photo-03.jpg", "699 Whittier Dr, Warminster — photo 3"),
    image("main", "04-photo-04.jpg", "699 Whittier Dr, Warminster — photo 4"),
    image("main", "05-photo-05.jpg", "699 Whittier Dr, Warminster — photo 5"),
    image("main", "06-photo-06.jpg", "699 Whittier Dr, Warminster — photo 6"),
    image("main", "07-photo-07.jpg", "699 Whittier Dr, Warminster — photo 7"),
    image("main", "08-photo-08.jpg", "699 Whittier Dr, Warminster — photo 8"),
  ],
};
