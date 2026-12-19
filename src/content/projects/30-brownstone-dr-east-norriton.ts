import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/30-brownstone-dr-east-norriton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/30-brownstone-dr-east-norriton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/30-brownstone-dr-east-norriton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "30-brownstone-dr-east-norriton",
  title: "30 Brownstone Dr, East Norriton",
  description:
    "30 Brownstone Dr in East Norriton — listing photography for Cary Simons, July 2022.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "July 2022",
      date: "2022-07-18",
      source: { system: "hdphotohub", siteId: 656931 },
    },
    {
      id: "s187914",
      label: "December 2020",
      date: "2020-12-21",
      source: { system: "hdphotohub", siteId: 187914 },
    },
  ],

  address: "30 Brownstone Dr, East Norriton, PA",
  locality: "East Norriton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Photographed for Cary Simons's listing in July 2022: the outside first, then the main rooms, the kitchen and baths, and the details buyers ask about.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "30 Brownstone Dr, East Norriton — photo 1"),
    image("main", "02-photo-02.jpg", "30 Brownstone Dr, East Norriton — photo 2"),
    image("main", "03-photo-03.jpg", "30 Brownstone Dr, East Norriton — photo 3"),
    image("main", "04-photo-04.jpg", "30 Brownstone Dr, East Norriton — photo 4"),
    image("main", "05-photo-05.jpg", "30 Brownstone Dr, East Norriton — photo 5"),
    image("main", "06-photo-06.jpg", "30 Brownstone Dr, East Norriton — photo 6"),
    image("main", "07-photo-07.jpg", "30 Brownstone Dr, East Norriton — photo 7"),
    image("main", "08-photo-08.jpg", "30 Brownstone Dr, East Norriton — photo 8"),
    image("s187914", "01-photo-01.jpg", "30 Brownstone Dr, East Norriton — photo 1"),
    image("s187914", "02-photo-02.jpg", "30 Brownstone Dr, East Norriton — photo 2"),
    image("s187914", "03-photo-03.jpg", "30 Brownstone Dr, East Norriton — photo 3"),
    image("s187914", "04-photo-04.jpg", "30 Brownstone Dr, East Norriton — photo 4"),
    image("s187914", "05-photo-05.jpg", "30 Brownstone Dr, East Norriton — photo 5"),
    image("s187914", "06-photo-06.jpg", "30 Brownstone Dr, East Norriton — photo 6"),
    image("s187914", "07-photo-07.jpg", "30 Brownstone Dr, East Norriton — photo 7"),
    image("s187914", "08-photo-08.jpg", "30 Brownstone Dr, East Norriton — photo 8"),
  ],
};
