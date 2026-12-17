import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9-w-bridge-st-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9-w-bridge-st-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9-w-bridge-st-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "9-w-bridge-st-new-hope",
  title: "9 W Bridge St, New Hope",
  description:
    "The pink corner building on Bridge Street — a shop at street level, finished apartments above, photographed empty.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-02-18",
      source: { system: "hdphotohub", siteId: 2823124 },
    },
  ],

  address: "9 W Bridge St, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate", "commercial"],
  services: ["Interior photography", "Architectural photography", "Exterior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Mixed use is two listings in one building and they want opposite treatments. The shop downstairs has exposed brick, raw pine shelving and a green wall, and it photographs warm and full. The apartments above are empty, grey-floored and white, and nothing in them is warm at all.",
    "Rather than average the two, the set keeps them apart: the retail frames hold their colour and their clutter, the residential frames are kept cool, square and plain. A buyer reads them as two things because they are two things.",
    "Empty apartments are the harder half. With no furniture the only structure in the frame is the spiral stair, so most of the upstairs pictures are composed around it.",
  ],

  images: [
    image("main", "01-corner-building.jpg", "The pink corner building from Bridge Street"),
    image("main", "02-facade.jpg", "The facade in late winter"),
    image("main", "03-shop.jpg", "The shop at street level"),
    image("main", "04-shop-brick.jpg", "Brick and pine shelving in the shop"),
    image("main", "05-shop-green.jpg", "The green wall at the back of the shop"),
    image("main", "06-spiral-stair.jpg", "The spiral stair and the kitchen beyond"),
    image("main", "07-kitchen.jpg", "An apartment kitchen"),
    image("main", "08-shiplap-room.jpg", "A room with a shiplap wall"),
    image("main", "09-bath.jpg", "The bath and vanity"),
    image("main", "10-upper-floor.jpg", "The top floor and its railing"),
  ],
};
