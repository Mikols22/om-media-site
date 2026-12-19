import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/25-bowen-ave-woodstown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/25-bowen-ave-woodstown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/25-bowen-ave-woodstown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "25-bowen-ave-woodstown",
  title: "25 Bowen Ave, Woodstown",
  description:
    "25 Bowen Ave in Woodstown — listing photography for Juliana Martell, April 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-11",
      source: { system: "hdphotohub", siteId: 915228 },
    },
  ],

  address: "25 Bowen Ave, Woodstown, NJ",
  locality: "Woodstown, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in April 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "25 Bowen Ave, Woodstown — photo 1"),
    image("main", "02-photo-02.jpg", "25 Bowen Ave, Woodstown — photo 2"),
    image("main", "03-photo-03.jpg", "25 Bowen Ave, Woodstown — photo 3"),
    image("main", "04-photo-04.jpg", "25 Bowen Ave, Woodstown — photo 4"),
    image("main", "05-photo-05.jpg", "25 Bowen Ave, Woodstown — photo 5"),
    image("main", "06-photo-06.jpg", "25 Bowen Ave, Woodstown — photo 6"),
    image("main", "07-photo-07.jpg", "25 Bowen Ave, Woodstown — photo 7"),
    image("main", "08-photo-08.jpg", "25 Bowen Ave, Woodstown — photo 8"),
  ],
};
