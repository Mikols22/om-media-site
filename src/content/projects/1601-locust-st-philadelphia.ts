import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1601-locust-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1601-locust-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1601-locust-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1601-locust-st-philadelphia",
  title: "1601 Locust St, Philadelphia",
  description:
    "1601 Locust St in Philadelphia — listing photography for Valerie Patterson, May 2023.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-11",
      source: { system: "hdphotohub", siteId: 956684 },
    },
    {
      id: "s513904",
      label: "March 2022",
      date: "2022-03-22",
      source: { system: "hdphotohub", siteId: 513904 },
    },
  ],

  address: "1601 Locust St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Valerie Patterson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Valerie Patterson's listing in May 2023: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1601 Locust St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1601 Locust St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1601 Locust St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1601 Locust St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1601 Locust St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1601 Locust St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1601 Locust St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1601 Locust St, Philadelphia — photo 8"),
    image("s513904", "01-photo-01.jpg", "1601 Locust St, Philadelphia — photo 1"),
    image("s513904", "02-photo-02.jpg", "1601 Locust St, Philadelphia — photo 2"),
    image("s513904", "03-photo-03.jpg", "1601 Locust St, Philadelphia — photo 3"),
    image("s513904", "04-photo-04.jpg", "1601 Locust St, Philadelphia — photo 4"),
    image("s513904", "05-photo-05.jpg", "1601 Locust St, Philadelphia — photo 5"),
    image("s513904", "06-photo-06.jpg", "1601 Locust St, Philadelphia — photo 6"),
    image("s513904", "07-photo-07.jpg", "1601 Locust St, Philadelphia — photo 7"),
    image("s513904", "08-photo-08.jpg", "1601 Locust St, Philadelphia — photo 8"),
  ],
};
