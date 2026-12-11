import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/152-woodstream-ct-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/152-woodstream-ct-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/152-woodstream-ct-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmppwfmzf0002jk04243wzma7. */
export const project: Project = {
  slug: "152-woodstream-ct-new-hope",
  title: "152 Woodstream Ct, New Hope",
  description:
    "A New Hope house hung with art — a double-height living room, a white kitchen and blue-and-white vessel basins in the bathrooms.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-05-28",
      source: { system: "crm", projectId: "cmppwfmzf0002jk04243wzma7" },
    },
  ],

  address: "152 Woodstream Ct, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Mandee Hammerstein",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The owners collect and hang, so the main room is a two-storey gallery with a balcony running round it.",
    "The frame shot down into the dining room from the landing is the one that explains how the house is put together; from the ground floor it just reads as a tall room.",
    "The blue-and-white vessel basins are the small decision that gives the bathrooms their character.",
  ],

  images: [
    image("main", "01-living-double-height.jpg", "The double-height living room with its gallery hang"),
    image("main", "02-living-dining-stair.jpg", "The open living and dining with the stair beyond"),
    image("main", "03-white-kitchen.jpg", "White kitchen with a hood and stools at the counter"),
    image("main", "04-dining-from-above.jpg", "The dining room seen from the landing above"),
    image("main", "05-media-room.jpg", "The media room with leather seating"),
    image("main", "06-media-hide-rug.jpg", "The media room with a hide rug"),
    image("main", "07-vessel-basin.jpg", "Powder room with a blue-and-white vessel basin"),
    image("main", "08-twin-basins.jpg", "Twin pedestal basins below a portrait"),
    image("main", "09-living-to-bar.jpg", "The living room looking through to the bar"),
    image("main", "10-shower.jpg", "The glazed shower"),
  ],
};
