import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/909-new-brunswick-ave-phillipsburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/909-new-brunswick-ave-phillipsburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/909-new-brunswick-ave-phillipsburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmvs49bcr0003jp082ns9651m. */
export const project: Project = {
  slug: "909-new-brunswick-ave-phillipsburg",
  title: "909 New Brunswick Ave, Phillipsburg",
  description:
    "A colonial farmhouse and its stone outbuilding in Warren County — strong period colour inside, photographed in early November.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-11-02",
      source: { system: "crm", projectId: "cmvs49bcr0003jp082ns9651m" },
    },
  ],

  address: "909 New Brunswick Ave, Phillipsburg, NJ",
  locality: "Phillipsburg, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Tara DiBianca",
      role: "Listing Agent",
      company: "Coldwell Banker Hearthside",
    },
  ],

  intro: [
    "Two buildings: a white colonial farmhouse with black shutters, and a stone outbuilding of the same age standing across the drive. We shot the stone building into the sun deliberately — it is the older structure and the flare is what the morning actually looked like.",
    "Inside, the previous owners committed to colour and it suits the house: a red stair hall, a yellow dining room, a blue living room with a brick fireplace. There is a point where neutralising a period interior in post is dishonest, and this house is well past it.",
    "The knotty-pine back stair and the panelled office with the map wallpaper are the kind of rooms that get cut from a ten-photo set. On a house like this they are the reason someone drives out to see it.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "White colonial farmhouse behind a red maple on an open lawn"),
    image("main", "02-stone-outbuilding.jpg", "Stone outbuilding across the gravel drive with the sun breaking behind it"),
    image("main", "03-red-stair-hall.jpg", "Stair hall with red patterned wallpaper, white balusters and a round rug"),
    image("main", "04-dining-room.jpg", "Dining room in yellow with a traditional table and a chandelier above"),
    image("main", "05-living-room-blue.jpg", "Blue living room with a brick fireplace, leather sofas and a patterned rug"),
    image("main", "06-kitchen.jpg", "Kitchen with timber cabinetry, a breakfast table and a navy accent wall"),
    image("main", "07-sunroom.jpg", "Sunroom with a bench, plants and a black glazed door to the garden"),
    image("main", "08-fireplace-mantel.jpg", "Brick fireplace with a white mantel against a blue wall"),
    image("main", "09-bedroom.jpg", "Bedroom with a four-poster, timber floors and a stair rising beside it"),
    image("main", "10-office-wallpaper.jpg", "Panelled office with map-patterned wallpaper, a desk and built-in bookshelves"),
    image("main", "11-pine-back-stair.jpg", "Looking down a knotty-pine back stair with patterned paper on the wall"),
    image("main", "12-grounds.jpg", "The grounds in early November, bare trees and low sun across the grass"),
  ],
};
