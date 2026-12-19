import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/260-41st-st-avalon";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/260-41st-st-avalon/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/260-41st-st-avalon.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "260-41st-st-avalon",
  title: "260 41st St, Avalon",
  description:
    "A new shore house in Avalon — a floating stair, a vaulted great room upstairs, a navy bar, and covered porches on two levels.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-10-17",
      source: { system: "hdphotohub", siteId: 2611881 },
    },
  ],

  address: "260 41st St, Avalon, NJ",
  locality: "Avalon, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Built for summers with a crowd: a family room and bar on the first floor, a vaulted great room and kitchen upstairs where the light is best, and covered porches on both levels. Shot bright and clean to match the house.",
  ],

  images: [
    image("main", "01-front.jpg", "The house from the street"),
    image("main", "02-porch.jpg", "The front porch"),
    image("main", "03-stair.jpg", "The floating stair"),
    image("main", "04-family-room.jpg", "The family room"),
    image("main", "05-bar.jpg", "The bar in navy"),
    image("main", "06-great-room.jpg", "The great room under a vaulted ceiling"),
    image("main", "07-kitchen.jpg", "The kitchen and island"),
    image("main", "08-bunk-room.jpg", "A bedroom with twin beds"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-deck.jpg", "The covered deck"),
  ],
};
