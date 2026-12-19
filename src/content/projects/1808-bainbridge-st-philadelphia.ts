import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1808-bainbridge-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1808-bainbridge-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1808-bainbridge-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1808-bainbridge-st-philadelphia",
  title: "1808 Bainbridge St, Philadelphia",
  description:
    "A newer townhouse in Graduate Hospital with an open main floor, a white kitchen and a roof deck facing the skyline.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "September 2024",
      date: "2024-09-30",
      source: { system: "hdphotohub", siteId: 1753397 },
    },
    {
      id: "s337001",
      date: "2021-08-03",
      source: { system: "hdphotohub", siteId: 337001 },
    },
  ],

  address: "1808 Bainbridge St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Jason Kravitz",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A modern row house: dark wood floors and a steel-railed stair, a white kitchen with an island, a primary suite with a soaking tub, and a furnished roof deck with the full Center City skyline in view.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "1808 Bainbridge St, Philadelphia — photo 1"),
    image("main", "02-photo-02.jpg", "1808 Bainbridge St, Philadelphia — photo 2"),
    image("main", "03-photo-03.jpg", "1808 Bainbridge St, Philadelphia — photo 3"),
    image("main", "04-photo-04.jpg", "1808 Bainbridge St, Philadelphia — photo 4"),
    image("main", "05-photo-05.jpg", "1808 Bainbridge St, Philadelphia — photo 5"),
    image("main", "06-photo-06.jpg", "1808 Bainbridge St, Philadelphia — photo 6"),
    image("main", "07-photo-07.jpg", "1808 Bainbridge St, Philadelphia — photo 7"),
    image("main", "08-photo-08.jpg", "1808 Bainbridge St, Philadelphia — photo 8"),
    image("s337001", "01-street.jpg", "The house on Bainbridge Street"),
    image("s337001", "02-living.jpg", "The open main floor"),
    image("s337001", "03-kitchen.jpg", "The kitchen"),
    image("s337001", "04-kitchen-island.jpg", "The island"),
    image("s337001", "05-room.jpg", "A front room"),
    image("s337001", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("s337001", "07-primary-bath.jpg", "The primary bath"),
    image("s337001", "08-roof-deck.jpg", "The roof deck and skyline"),
    image("s337001", "09-roof.jpg", "The roof deck"),
    image("s337001", "10-patio.jpg", "The rear patio"),
  ],
};
