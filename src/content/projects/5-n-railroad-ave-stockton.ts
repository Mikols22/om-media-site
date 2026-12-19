import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5-n-railroad-ave-stockton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5-n-railroad-ave-stockton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5-n-railroad-ave-stockton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5-n-railroad-ave-stockton",
  title: "5 N. Railroad ave, Stockton",
  description:
    "5 N. Railroad ave in Stockton — listing photography for Stefan Dahlmark, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-26",
      source: { system: "hdphotohub", siteId: 982210 },
    },
  ],

  address: "5 N. Railroad ave, Stockton, NJ",
  locality: "Stockton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Stefan Dahlmark's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "5 N. Railroad ave, Stockton — photo 1"),
    image("main", "02-photo-02.jpg", "5 N. Railroad ave, Stockton — photo 2"),
    image("main", "03-photo-03.jpg", "5 N. Railroad ave, Stockton — photo 3"),
    image("main", "04-photo-04.jpg", "5 N. Railroad ave, Stockton — photo 4"),
    image("main", "05-photo-05.jpg", "5 N. Railroad ave, Stockton — photo 5"),
    image("main", "06-photo-06.jpg", "5 N. Railroad ave, Stockton — photo 6"),
    image("main", "07-photo-07.jpg", "5 N. Railroad ave, Stockton — photo 7"),
    image("main", "08-photo-08.jpg", "5 N. Railroad ave, Stockton — photo 8"),
  ],
};
