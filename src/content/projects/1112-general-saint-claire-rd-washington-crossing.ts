import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1112-general-saint-claire-rd-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1112-general-saint-claire-rd-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1112-general-saint-claire-rd-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "1112-general-saint-claire-rd-washington-crossing",
  title: "1112 General Saint Claire Rd, Washington Crossing",
  description:
    "A long, low mid-century house in Washington Crossing, shot in February — rust siding, clerestory glass, and bookshelves on every wall.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-02-16",
      source: { system: "hdphotohub", siteId: 2817574 },
    },
  ],

  address: "1112 General Saint Claire Rd, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate", "architecture"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Mary Mazza",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house is one storey and very long, set among trees with a deck running most of its length. Winter is the right time to photograph it: with the leaves off, the horizontal line of the roof reads all the way across, which is the whole idea of the building and is invisible in July.",
    "Inside it is wood, slate and glass, and books — floor-to-ceiling on nearly every wall, which eats light and makes a room feel smaller than it is. Those frames are taken wide and from low, with the window wall left bright rather than pulled down, so the glass still does what the architect built it to do.",
    "The aerial is of the canal rather than the house. Washington Crossing in snow is most of what the address means.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "The long low elevation in snow"),
    image("main", "02-side-elevation.jpg", "The horizontal roofline through the trees"),
    image("main", "03-living-room.jpg", "The living room and its window wall"),
    image("main", "04-library.jpg", "Bookshelves to the ceiling beside the fireplace"),
    image("main", "05-kitchen.jpg", "The kitchen, in wood with a centre island"),
    image("main", "06-dining.jpg", "The dining table, walled in books"),
    image("main", "07-fireplace-room.jpg", "The fireplace and the corner windows"),
    image("main", "08-bedroom.jpg", "A bedroom with its own fireplace"),
    image("main", "09-deck.jpg", "The deck and the stacked firewood"),
    image("main", "10-aerial-canal.jpg", "The canal at Washington Crossing under snow"),
  ],
};
