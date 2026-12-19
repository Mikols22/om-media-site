import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3836-smoke-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3836-smoke-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3836-smoke-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "3836-smoke-rd-doylestown",
  title: "3836 Smoke Rd, Doylestown",
  description:
    "A long, low mid-century house in the woods off Smoke Road — exposed rafters, teal walls, a stone chimney and a glass-roofed sunroom.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-04-06",
      source: { system: "hdphotohub", siteId: 2953127 },
    },
  ],

  address: "3836 Smoke Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate", "architecture"],
  services: ["Architectural photography", "Interior photography", "Exterior photography"],

  credits: [
    {
      name: "Orly Reitkop",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Oxblood siding against bare April woods is a hard combination to photograph and a wonderful one to look at. The house is nearly the colour of the leaf litter around it, so the exteriors are framed to use the vertical trunks as structure and let the long horizontal of the building cut across them.",
    "Inside, the ceilings open to exposed rafters and the owners have painted into it rather than around it — deep teal on the end walls, wood everywhere else. Shot neutral, that teal turns grey immediately. Every interior frame here is balanced to hold it.",
    "The sunroom under its glass roof is the one space that cannot be shot at midday without blowing out, so it was taken later, when the light came in sideways through the trees.",
  ],

  images: [
    image("main", "01-elevation.jpg", "The long elevation through the trees"),
    image("main", "02-living-room.jpg", "The living room under exposed rafters"),
    image("main", "03-living-windows.jpg", "The living room and its window wall"),
    image("main", "04-dining.jpg", "The dining end and the stone chimney"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-bedroom.jpg", "A bedroom facing the woods"),
    image("main", "07-bath.jpg", "The bath and its vanity"),
    image("main", "08-sunroom.jpg", "The sunroom under its glass roof"),
    image("main", "09-deck.jpg", "The deck"),
    image("main", "10-patio.jpg", "The stone patio beside the house"),
  ],
};
