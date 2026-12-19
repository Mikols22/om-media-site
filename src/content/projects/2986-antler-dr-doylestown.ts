import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2986-antler-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2986-antler-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2986-antler-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "2986-antler-dr-doylestown",
  title: "2986 Antler Dr, Doylestown",
  description:
    "2986 Antler Dr in Doylestown — listing photography for Marissa Holmes, October 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2024",
      date: "2024-10-02",
      source: { system: "hdphotohub", siteId: 1758994 },
    },
  ],

  address: "2986 Antler Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Marissa Holmes",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Marissa Holmes's listing in October 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "2986 Antler Dr, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "2986 Antler Dr, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "2986 Antler Dr, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "2986 Antler Dr, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "2986 Antler Dr, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "2986 Antler Dr, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "2986 Antler Dr, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "2986 Antler Dr, Doylestown — photo 8"),
  ],
};
