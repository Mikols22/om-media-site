import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/11-shull-farm-rd-erwinna";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/11-shull-farm-rd-erwinna/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/11-shull-farm-rd-erwinna.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "11-shull-farm-rd-erwinna",
  title: "11 Shull Farm Rd, Erwinna",
  description:
    "11 Shull Farm Rd in Erwinna — listing photography for Cary Simons, September 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-16",
      source: { system: "hdphotohub", siteId: 1131418 },
    },
  ],

  address: "11 Shull Farm Rd, Erwinna, PA",
  locality: "Erwinna, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in September 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "11 Shull Farm Rd, Erwinna — photo 1"),
    image("main", "02-photo-02.jpg", "11 Shull Farm Rd, Erwinna — photo 2"),
    image("main", "03-photo-03.jpg", "11 Shull Farm Rd, Erwinna — photo 3"),
    image("main", "04-photo-04.jpg", "11 Shull Farm Rd, Erwinna — photo 4"),
    image("main", "05-photo-05.jpg", "11 Shull Farm Rd, Erwinna — photo 5"),
    image("main", "06-photo-06.jpg", "11 Shull Farm Rd, Erwinna — photo 6"),
    image("main", "07-photo-07.jpg", "11 Shull Farm Rd, Erwinna — photo 7"),
    image("main", "08-photo-08.jpg", "11 Shull Farm Rd, Erwinna — photo 8"),
  ],
};
