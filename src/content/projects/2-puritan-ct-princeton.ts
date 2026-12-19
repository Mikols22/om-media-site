import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2-puritan-ct-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2-puritan-ct-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2-puritan-ct-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2-puritan-ct-princeton",
  title: "2 Puritan Ct, Princeton",
  description:
    "2 Puritan Ct in Princeton — listing photography for Yael Zakut, April 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-12",
      source: { system: "hdphotohub", siteId: 1405546 },
    },
  ],

  address: "2 Puritan Ct, Princeton, NJ",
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
    "Photographed for Yael Zakut's listing in April 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2 Puritan Ct, Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "2 Puritan Ct, Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "2 Puritan Ct, Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "2 Puritan Ct, Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "2 Puritan Ct, Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "2 Puritan Ct, Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "2 Puritan Ct, Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "2 Puritan Ct, Princeton — photo 8"),
  ],
};
