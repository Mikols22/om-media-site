import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/278-hamilton-ave-princeton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/278-hamilton-ave-princeton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/278-hamilton-ave-princeton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "278-hamilton-ave-princeton",
  title: "278 Hamilton Ave, Princeton",
  description:
    "278 Hamilton Ave in Princeton — listing photography for Yael Zakut, June 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2023",
      date: "2023-06-19",
      source: { system: "hdphotohub", siteId: 1011170 },
    },
  ],

  address: "278 Hamilton Ave, Princeton, NJ",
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
    "Photographed for Yael Zakut's listing in June 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "278 Hamilton Ave, Princeton — photo 1"),
    image("main", "02-photo-02.jpg", "278 Hamilton Ave, Princeton — photo 2"),
    image("main", "03-photo-03.jpg", "278 Hamilton Ave, Princeton — photo 3"),
    image("main", "04-photo-04.jpg", "278 Hamilton Ave, Princeton — photo 4"),
    image("main", "05-photo-05.jpg", "278 Hamilton Ave, Princeton — photo 5"),
    image("main", "06-photo-06.jpg", "278 Hamilton Ave, Princeton — photo 6"),
    image("main", "07-photo-07.jpg", "278 Hamilton Ave, Princeton — photo 7"),
    image("main", "08-photo-08.jpg", "278 Hamilton Ave, Princeton — photo 8"),
  ],
};
