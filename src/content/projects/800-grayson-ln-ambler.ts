import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/800-grayson-ln-ambler";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/800-grayson-ln-ambler/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/800-grayson-ln-ambler.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "800-grayson-ln-ambler",
  title: "800 Grayson Ln, Ambler",
  description:
    "A new-construction house in an Ambler community — an open great room and kitchen, a deck, and a neighbourhood still being built.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-12-01",
      source: { system: "hdphotohub", siteId: 1222989 },
    },
  ],

  address: "800 Grayson Ln, Ambler, PA",
  locality: "Ambler, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A brand-new house photographed empty, so the finishes carry the listing: wide oak floors, a white kitchen with a dark island and a big hood, a great room with a fireplace, and a marble primary bath. The aerials show the community going up around it.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The new community from the air"),
    image("main", "02-entrance.jpg", "The community entrance"),
    image("main", "03-deck.jpg", "The deck"),
    image("main", "04-foyer.jpg", "The foyer and stair"),
    image("main", "05-living-room.jpg", "The living room"),
    image("main", "06-great-room.jpg", "The great room and fireplace"),
    image("main", "07-kitchen.jpg", "The kitchen and its island"),
    image("main", "08-range.jpg", "The range and its hood"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-overhead.jpg", "The streets from directly above"),
  ],
};
