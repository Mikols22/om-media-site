import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-olivia-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-olivia-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-olivia-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-olivia-dr-yardley",
  title: "7 Olivia Dr, Yardley",
  description:
    "7 Olivia Dr in Yardley — listing photography for Martin Millner, March 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2024",
      date: "2024-03-18",
      source: { system: "hdphotohub", siteId: 1363664 },
    },
  ],

  address: "7 Olivia Dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Martin Millner",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Martin Millner's listing in March 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "7 Olivia Dr, Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "7 Olivia Dr, Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "7 Olivia Dr, Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "7 Olivia Dr, Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "7 Olivia Dr, Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "7 Olivia Dr, Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "7 Olivia Dr, Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "7 Olivia Dr, Yardley — photo 8"),
  ],
};
