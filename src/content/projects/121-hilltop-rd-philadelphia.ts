import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/121-hilltop-rd-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/121-hilltop-rd-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/121-hilltop-rd-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "121-hilltop-rd-philadelphia",
  title: "121 Hilltop Rd, Philadelphia",
  description:
    "121 Hilltop Rd in Philadelphia — listing photography for Kim Whetzel, April 2025.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2025",
      date: "2025-04-14",
      source: { system: "hdphotohub", siteId: 2136972 },
    },
  ],

  address: "121 Hilltop Rd, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kim Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kim Whetzel's listing in April 2025: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "121 Hilltop Rd, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "121 Hilltop Rd, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "121 Hilltop Rd, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "121 Hilltop Rd, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "121 Hilltop Rd, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "121 Hilltop Rd, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "121 Hilltop Rd, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "121 Hilltop Rd, Philadelphia — photo 8"),
  ],
};
