import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/new-house-rehoboth-beach";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/new-house-rehoboth-beach/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/new-house-rehoboth-beach.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "new-house-rehoboth-beach",
  title: "A New House — Rehoboth Beach",
  description:
    "A new house in Rehoboth Beach by Colonial Construction — coral front doors, white oak inside, and a screened porch onto the pines.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2025-06-27",
      source: { system: "hdphotohub", siteId: 2312644 },
    },
  ],

  locality: "Rehoboth Beach, DE",

  industries: ["commercial"],
  services: ["Architectural photography", "Interior photography", "Detail photography"],

  credits: [
    {
      name: "Joey Fragomele",
      role: "Builder",
      company: "Colonial Construction",
    },
  ],

  intro: [
    "The house is quiet on the outside — white siding, black windows, a pair of coral doors — so the exteriors are kept simple and symmetrical, and the colour does the talking.",
    "Inside it gets louder: a fish-print wallpaper in the bath, a bright painting over every room, rattan pendants, and a lit quartzite counter that glows from behind. The builder's finish shows in the oak floors, the stair and the detail at the counter edge, so those get their own frames.",
  ],

  images: [
    image("main", "01-front.jpg", "The house across the lawn under the pines"),
    image("main", "02-entry.jpg", "The entry with coral double doors"),
    image("main", "03-great-room.jpg", "The great room and kitchen under rattan pendants"),
    image("main", "04-kitchen.jpg", "The kitchen island and range"),
    image("main", "05-living-room.jpg", "Living room around a low coffee table"),
    image("main", "06-dining.jpg", "Round dining table by black-framed doors"),
    image("main", "07-bedroom.jpg", "A bedroom in white and coral"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom under a tray ceiling"),
    image("main", "09-bath.jpg", "A freestanding tub against floral wallpaper"),
    image("main", "10-porch.jpg", "The screened porch onto the trees"),
    image("main", "11-lit-quartzite.jpg", "Backlit quartzite on the counter"),
  ],
};
