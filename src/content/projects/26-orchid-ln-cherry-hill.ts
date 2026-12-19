import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/26-orchid-ln-cherry-hill";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/26-orchid-ln-cherry-hill/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/26-orchid-ln-cherry-hill.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "26-orchid-ln-cherry-hill",
  title: "26 Orchid Ln, Cherry Hill",
  description:
    "26 Orchid Ln in Cherry Hill — listing photography for Juliana Martell, June 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2024",
      date: "2024-06-26",
      source: { system: "hdphotohub", siteId: 1562494 },
    },
  ],

  address: "26 Orchid Ln, Cherry Hill, NJ",
  locality: "Cherry Hill, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Juliana Martell's listing in June 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "26 Orchid Ln, Cherry Hill — photo 1"),
    image("main", "02-photo-02.jpg", "26 Orchid Ln, Cherry Hill — photo 2"),
    image("main", "03-photo-03.jpg", "26 Orchid Ln, Cherry Hill — photo 3"),
    image("main", "04-photo-04.jpg", "26 Orchid Ln, Cherry Hill — photo 4"),
    image("main", "05-photo-05.jpg", "26 Orchid Ln, Cherry Hill — photo 5"),
    image("main", "06-photo-06.jpg", "26 Orchid Ln, Cherry Hill — photo 6"),
    image("main", "07-photo-07.jpg", "26 Orchid Ln, Cherry Hill — photo 7"),
    image("main", "08-photo-08.jpg", "26 Orchid Ln, Cherry Hill — photo 8"),
  ],
};
