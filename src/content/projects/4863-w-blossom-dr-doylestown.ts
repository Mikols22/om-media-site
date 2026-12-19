import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4863-w-blossom-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4863-w-blossom-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4863-w-blossom-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4863-w-blossom-dr-doylestown",
  title: "4863 W Blossom Dr, Doylestown",
  description:
    "4863 W Blossom Dr in Doylestown — listing photography for Laurie Dau, December 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2024",
      date: "2024-12-18",
      source: { system: "hdphotohub", siteId: 1878656 },
    },
  ],

  address: "4863 W Blossom Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Laurie Dau",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Laurie Dau's listing in December 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "4863 W Blossom Dr, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "4863 W Blossom Dr, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "4863 W Blossom Dr, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "4863 W Blossom Dr, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "4863 W Blossom Dr, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "4863 W Blossom Dr, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "4863 W Blossom Dr, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "4863 W Blossom Dr, Doylestown — photo 8"),
  ],
};
