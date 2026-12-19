import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3700-christopher-day-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3700-christopher-day-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3700-christopher-day-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3700-christopher-day-rd-doylestown",
  title: "3700 Christopher Day Rd, Doylestown",
  description:
    "3700 Christopher Day Rd in Doylestown — listing photography for Robyn O'Hara, September 2021.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2021",
      date: "2021-09-29",
      source: { system: "hdphotohub", siteId: 387209 },
    },
  ],

  address: "3700 Christopher Day Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Robyn O'Hara",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Robyn O'Hara's listing in September 2021: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "3700 Christopher Day Rd, Doylestown — photo 1"),
    image("main", "02-photo-02.jpg", "3700 Christopher Day Rd, Doylestown — photo 2"),
    image("main", "03-photo-03.jpg", "3700 Christopher Day Rd, Doylestown — photo 3"),
    image("main", "04-photo-04.jpg", "3700 Christopher Day Rd, Doylestown — photo 4"),
    image("main", "05-photo-05.jpg", "3700 Christopher Day Rd, Doylestown — photo 5"),
    image("main", "06-photo-06.jpg", "3700 Christopher Day Rd, Doylestown — photo 6"),
    image("main", "07-photo-07.jpg", "3700 Christopher Day Rd, Doylestown — photo 7"),
    image("main", "08-photo-08.jpg", "3700 Christopher Day Rd, Doylestown — photo 8"),
  ],
};
