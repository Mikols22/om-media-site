import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/2650-e-huntingdon-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/2650-e-huntingdon-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/2650-e-huntingdon-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "2650-e-huntingdon-st-philadelphia",
  title: "2650 E Huntingdon St, Philadelphia",
  description:
    "A new-build townhome in Port Richmond with a roof deck pointed straight at Center City.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-02-16",
      source: { system: "hdphotohub", siteId: 2818444 },
    },
  ],

  address: "2650 E Huntingdon St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Interior photography", "Aerial photography", "Architectural photography"],

  credits: [
    {
      name: "Ali Jankowski",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The house is new, white-walled and bright, and on its own it looks like a hundred other new builds. What it has that they don't is the skyline, and the whole shoot is organised around getting that into the frame as often as honestly possible.",
    "So the aerials come first and go up high enough to put Center City behind the roofline, the roof deck is shot toward the towers rather than back at the stair bulkhead, and the bedrooms are framed to keep the windows in shot.",
    "Interiors in a new build need very little: white walls bounce everything, so the job is mostly keeping the colour honest between the warm floors and the cool daylight, and not letting the rooms go flat.",
  ],

  images: [
    image("main", "01-aerial-row.jpg", "The townhome row with Center City behind"),
    image("main", "02-skyline.jpg", "Center City from above the block"),
    image("main", "03-exterior.jpg", "The front of the house"),
    image("main", "04-living-room.jpg", "The living room and the open stair"),
    image("main", "05-dining.jpg", "Dining through to the kitchen"),
    image("main", "06-kitchen.jpg", "The kitchen in white and stainless"),
    image("main", "07-primary-bath.jpg", "The double vanity in the primary bath"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom and its windows"),
    image("main", "09-roof-deck.jpg", "The roof deck set for dinner"),
    image("main", "10-roof-view.jpg", "Looking out from the roof deck"),
  ],
};
