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
    image("main", "01-street.jpg", "The house on Bainbridge Street"),
    image("main", "02-living.jpg", "The open main floor"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-kitchen-island.jpg", "The island"),
    image("main", "05-room.jpg", "A front room"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-primary-bath.jpg", "The primary bath"),
    image("main", "08-roof-deck.jpg", "The roof deck and skyline"),
    image("main", "09-roof.jpg", "The roof deck"),
    image("main", "10-patio.jpg", "The rear patio"),
  ],
};
