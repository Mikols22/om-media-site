import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1263-bear-tavern-rd-titusville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1263-bear-tavern-rd-titusville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1263-bear-tavern-rd-titusville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1263-bear-tavern-rd-titusville",
  title: "1263 Bear Tavern Rd, Titusville",
  description:
    "1263 Bear Tavern Rd in Titusville — listing photography for Stefan Dahlmark, January 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "January 2023",
      date: "2023-01-12",
      source: { system: "hdphotohub", siteId: 828102 },
    },
  ],

  address: "1263 Bear Tavern Rd, Titusville, NJ",
  locality: "Titusville, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Stefan Dahlmark",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Stefan Dahlmark's listing in January 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1263 Bear Tavern Rd, Titusville — photo 1"),
    image("main", "02-photo-02.jpg", "1263 Bear Tavern Rd, Titusville — photo 2"),
    image("main", "03-photo-03.jpg", "1263 Bear Tavern Rd, Titusville — photo 3"),
    image("main", "04-photo-04.jpg", "1263 Bear Tavern Rd, Titusville — photo 4"),
    image("main", "05-photo-05.jpg", "1263 Bear Tavern Rd, Titusville — photo 5"),
    image("main", "06-photo-06.jpg", "1263 Bear Tavern Rd, Titusville — photo 6"),
    image("main", "07-photo-07.jpg", "1263 Bear Tavern Rd, Titusville — photo 7"),
    image("main", "08-photo-08.jpg", "1263 Bear Tavern Rd, Titusville — photo 8"),
  ],
};
