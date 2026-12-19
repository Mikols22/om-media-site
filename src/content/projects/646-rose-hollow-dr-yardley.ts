import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/646-rose-hollow-dr-yardley";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/646-rose-hollow-dr-yardley/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/646-rose-hollow-dr-yardley.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "646-rose-hollow-dr-yardley",
  title: "646 Rose Hollow Dr, Yardley",
  description:
    "646 Rose Hollow Dr in Yardley — listing photography for Mary Mazza, January 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2025",
      date: "2025-01-21",
      source: { system: "hdphotohub", siteId: 1927374 },
    },
  ],

  address: "646 Rose Hollow Dr, Yardley, PA",
  locality: "Yardley, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Mary Mazza's listing in January 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "646 Rose Hollow Dr, Yardley — photo 1"),
    image("main", "02-photo-02.jpg", "646 Rose Hollow Dr, Yardley — photo 2"),
    image("main", "03-photo-03.jpg", "646 Rose Hollow Dr, Yardley — photo 3"),
    image("main", "04-photo-04.jpg", "646 Rose Hollow Dr, Yardley — photo 4"),
    image("main", "05-photo-05.jpg", "646 Rose Hollow Dr, Yardley — photo 5"),
    image("main", "06-photo-06.jpg", "646 Rose Hollow Dr, Yardley — photo 6"),
    image("main", "07-photo-07.jpg", "646 Rose Hollow Dr, Yardley — photo 7"),
    image("main", "08-photo-08.jpg", "646 Rose Hollow Dr, Yardley — photo 8"),
  ],
};
