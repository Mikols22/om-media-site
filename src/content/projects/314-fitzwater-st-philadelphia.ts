import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/314-fitzwater-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/314-fitzwater-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/314-fitzwater-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "314-fitzwater-st-philadelphia",
  title: "314 Fitzwater St, Philadelphia",
  description:
    "A converted brick building in Queen Village, Philadelphia — exposed joists and brick walls, an open main floor, and a private courtyard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-03-26",
      source: { system: "hdphotohub", siteId: 2870192 },
    },
  ],

  address: "314 Fitzwater St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Eric Feinberg",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The original structure is the selling point: old timber joists and brick walls left exposed over a wide, open main floor. The set opens with the skyline from above the neighbourhood to place it, then works through the loft-like rooms, and ends in the courtyard, which in this part of the city is rare.",
  ],

  images: [
    image("main", "01-skyline.jpg", "The Philadelphia skyline from above Queen Village"),
    image("main", "02-front.jpg", "The brick front on Fitzwater Street"),
    image("main", "03-great-room.jpg", "The great room under timber joists and brick"),
    image("main", "04-kitchen.jpg", "The kitchen and dining area"),
    image("main", "05-ceiling.jpg", "Exposed timber joists over the main floor"),
    image("main", "06-den.jpg", "A den against the brick wall"),
    image("main", "07-study.jpg", "A study with built-in shelves"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom and fireplace"),
    image("main", "09-bath.jpg", "A bath with a glass shower"),
    image("main", "10-courtyard.jpg", "The rear courtyard"),
  ],
};
