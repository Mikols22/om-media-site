import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1101-washington-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1101-washington-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1101-washington-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1101-washington-ave-philadelphia",
  title: "1101 Washington Ave, Philadelphia",
  description:
    "1101 Washington Ave in Philadelphia — listing photography for Melanie Stecura, April 2024.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2024",
      date: "2024-04-09",
      source: { system: "hdphotohub", siteId: 1403577 },
    },
    {
      id: "s361291",
      label: "September 2021",
      date: "2021-09-03",
      source: { system: "hdphotohub", siteId: 361291 },
    },
  ],

  address: "1101 Washington Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Melanie Stecura's listing in April 2024: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1101 Washington Ave, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1101 Washington Ave, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1101 Washington Ave, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1101 Washington Ave, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1101 Washington Ave, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1101 Washington Ave, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1101 Washington Ave, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1101 Washington Ave, Philadelphia — photo 8"),
    image("s361291", "01-photo-01.jpg", "1101 Washington Ave, Philadelphia — photo 1"),
    image("s361291", "02-photo-02.jpg", "1101 Washington Ave, Philadelphia — photo 2"),
    image("s361291", "03-photo-03.jpg", "1101 Washington Ave, Philadelphia — photo 3"),
    image("s361291", "04-photo-04.jpg", "1101 Washington Ave, Philadelphia — photo 4"),
    image("s361291", "05-photo-05.jpg", "1101 Washington Ave, Philadelphia — photo 5"),
    image("s361291", "06-photo-06.jpg", "1101 Washington Ave, Philadelphia — photo 6"),
    image("s361291", "07-photo-07.jpg", "1101 Washington Ave, Philadelphia — photo 7"),
    image("s361291", "08-photo-08.jpg", "1101 Washington Ave, Philadelphia — photo 8"),
  ],
};
