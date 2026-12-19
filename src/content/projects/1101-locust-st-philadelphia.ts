import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1101-locust-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1101-locust-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1101-locust-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1101-locust-st-philadelphia",
  title: "1101 Locust St, Philadelphia",
  description:
    "A loft condominium on Locust Street in Washington Square West — dark wood floors, a raised living area, a balcony and a full-service building.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "October 2023",
      date: "2023-10-04",
      source: { system: "hdphotohub", siteId: 1163029 },
    },
    {
      id: "s387211",
      date: "2021-10-06",
      source: { system: "hdphotohub", siteId: 387211 },
    },
  ],

  address: "1101 Locust St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A condo in a converted industrial building: tall windows, cherry floors and a split-level living space, a small balcony over the rooftops, and the building's lobby, gym and garage.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1101 Locust St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1101 Locust St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1101 Locust St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1101 Locust St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1101 Locust St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1101 Locust St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1101 Locust St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1101 Locust St, Philadelphia — photo 8"),
    image("s387211", "01-building.jpg", "The converted building"),
    image("s387211", "02-street.jpg", "The building on Locust Street"),
    image("s387211", "03-living.jpg", "The open living space"),
    image("s387211", "04-kitchen.jpg", "The kitchen"),
    image("s387211", "05-steps.jpg", "The raised living area"),
    image("s387211", "06-balcony.jpg", "The balcony"),
    image("s387211", "07-lobby.jpg", "The lobby"),
    image("s387211", "08-fitness.jpg", "The fitness room"),
  ],
};
