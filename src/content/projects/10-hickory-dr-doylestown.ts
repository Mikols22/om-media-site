import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-hickory-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-hickory-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-hickory-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-hickory-dr-doylestown",
  title: "10 Hickory Dr, Doylestown",
  description:
    "10 Hickory Dr in Doylestown — listing photography for Ali Jankowski, May 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-20",
      source: { system: "hdphotohub", siteId: 2210216 },
    },
  ],

  address: "10 Hickory Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Ali Jankowski's listing in May 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "10 Hickory Dr, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "10 Hickory Dr, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "10 Hickory Dr, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "10 Hickory Dr, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "10 Hickory Dr, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "10 Hickory Dr, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "10 Hickory Dr, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "10 Hickory Dr, Doylestown — photo 8"),
  ],
};
