import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1706-rittenhouse-square-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1706-rittenhouse-square-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1706-rittenhouse-square-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1706-rittenhouse-square-philadelphia",
  title: "1706 Rittenhouse Square, Philadelphia",
  description:
    "1706 Rittenhouse Square in Philadelphia — listing photography for Kristen Foote, March 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-18",
      source: { system: "hdphotohub", siteId: 501398 },
    },
    {
      id: "s454579",
      label: "January 2022",
      date: "2022-01-13",
      source: { system: "hdphotohub", siteId: 454579 },
    },
  ],

  address: "1706 Rittenhouse Square, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Kristen Foote",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Kristen Foote's listing in March 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1706 Rittenhouse Square, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1706 Rittenhouse Square, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1706 Rittenhouse Square, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1706 Rittenhouse Square, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1706 Rittenhouse Square, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1706 Rittenhouse Square, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1706 Rittenhouse Square, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1706 Rittenhouse Square, Philadelphia — photo 8"),
    image("s454579", "01-photo-01.jpg", "1706 Rittenhouse Square, Philadelphia — photo 1"),
    image("s454579", "02-photo-02.jpg", "1706 Rittenhouse Square, Philadelphia — photo 2"),
    image("s454579", "03-photo-03.jpg", "1706 Rittenhouse Square, Philadelphia — photo 3"),
    image("s454579", "04-photo-04.jpg", "1706 Rittenhouse Square, Philadelphia — photo 4"),
    image("s454579", "05-photo-05.jpg", "1706 Rittenhouse Square, Philadelphia — photo 5"),
    image("s454579", "06-photo-06.jpg", "1706 Rittenhouse Square, Philadelphia — photo 6"),
    image("s454579", "07-photo-07.jpg", "1706 Rittenhouse Square, Philadelphia — photo 7"),
    image("s454579", "08-photo-08.jpg", "1706 Rittenhouse Square, Philadelphia — photo 8"),
  ],
};
