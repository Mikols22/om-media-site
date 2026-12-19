import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/the-waterworks-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/the-waterworks-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/the-waterworks-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "the-waterworks-new-hope",
  title: "The Waterworks, New Hope",
  description:
    "A unit at The Waterworks in New Hope, built out over the Delaware at the dam.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-03-30",
      source: { system: "hdphotohub", siteId: 2931966 },
    },
  ],

  address: "The Waterworks, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate", "architecture"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Louise Williamson",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The Waterworks is built along the river wall at the New Hope dam, so the water is not a view from this building, it is underneath it. The aerials are the honest way to explain that, and they come first: the long run of the complex, the dam line, the falls, and the old red mill at the end of it.",
    "Inside, the unit is a hard-surfaced loft — black floors, maple cabinetry, glass block — and it was photographed mostly unfurnished. Empty rooms are unforgiving: there is nothing to break up a wall and nothing to set the scale, so the frames are built on the window wall and the river beyond it, which is the only thing in the room that a buyer is actually paying for.",
    "The balcony frames are the ones to look at twice. You are standing directly over moving water.",
  ],

  images: [
    image("main", "01-mill-from-river.jpg", "The red mill building seen from the water"),
    image("main", "02-complex-dam.jpg", "The Waterworks along the dam"),
    image("main", "03-aerial-valley.jpg", "The river valley from the air"),
    image("main", "04-window-wall.jpg", "The window wall over the river"),
    image("main", "05-balcony.jpg", "From the balcony above the dam"),
    image("main", "06-kitchen.jpg", "The kitchen and its bar seating"),
    image("main", "07-dining.jpg", "Dining in front of the windows"),
    image("main", "08-bath.jpg", "The bath and its glass shower"),
    image("main", "09-entrance-sign.jpg", "The Waterworks entrance"),
    image("main", "10-courtyard.jpg", "The brick courtyard and stair"),
  ],
};
