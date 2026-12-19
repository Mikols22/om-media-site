import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/12-watson-mill-ln-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/12-watson-mill-ln-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/12-watson-mill-ln-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "12-watson-mill-ln-newtown",
  title: "12 Watson Mill Ln, Newtown",
  description:
    "A brick townhouse in Newtown with a striking cobalt-blue kitchen, a living room with a fireplace, and a lower level with a wine wall.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-02-20",
      source: { system: "hdphotohub", siteId: 1314692 },
    },
  ],

  address: "12 Watson Mill Ln, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The kitchen is the showstopper — high-gloss cobalt cabinets and stainless steel under open shelves — and the rest of the house is bright and modern, with a lower-level lounge and a wall of wine.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick townhouse"),
    image("main", "02-town.jpg", "The neighbourhood from the air"),
    image("main", "03-entrance.jpg", "The entrance"),
    image("main", "04-dining.jpg", "The dining room"),
    image("main", "05-kitchen.jpg", "The kitchen in cobalt blue"),
    image("main", "06-living-room.jpg", "The living room"),
    image("main", "07-lower-level.jpg", "The lower-level lounge"),
    image("main", "08-wine.jpg", "The wine wall"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-deck.jpg", "The deck"),
  ],
};
