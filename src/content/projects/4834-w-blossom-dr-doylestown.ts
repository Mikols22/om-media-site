import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4834-w-blossom-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4834-w-blossom-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4834-w-blossom-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4834-w-blossom-dr-doylestown",
  title: "4834 W Blossom Dr, Doylestown",
  description:
    "4834 W Blossom Dr in Doylestown — listing photography for Sarah Peters, March 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2023",
      date: "2023-03-08",
      source: { system: "hdphotohub", siteId: 883649 },
    },
  ],

  address: "4834 W Blossom Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Sarah Peters",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Sarah Peters's listing in March 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4834 W Blossom Dr, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "4834 W Blossom Dr, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "4834 W Blossom Dr, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "4834 W Blossom Dr, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "4834 W Blossom Dr, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "4834 W Blossom Dr, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "4834 W Blossom Dr, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "4834 W Blossom Dr, Doylestown — photo 8"),
  ],
};
