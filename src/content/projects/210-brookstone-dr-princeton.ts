import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/210-brookstone-dr-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/210-brookstone-dr-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/210-brookstone-dr-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "210-brookstone-dr-princeton",
  title: "210 Brookstone Dr, Princeton",
  description:
    "210 Brookstone Dr in Princeton — listing photography for Yael Zakut, March 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-27",
      source: { system: "hdphotohub", siteId: 880449 },
    },
  ],

  address: "210 Brookstone Dr, Princeton, NJ",
  locality: "Princeton, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Yael Zakut",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Yael Zakut's listing in March 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "210 Brookstone Dr, Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "210 Brookstone Dr, Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "210 Brookstone Dr, Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "210 Brookstone Dr, Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "210 Brookstone Dr, Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "210 Brookstone Dr, Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "210 Brookstone Dr, Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "210 Brookstone Dr, Princeton — photo 8"),
  ],
};
