import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/105-glenwood-dr-washington-crossing";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/105-glenwood-dr-washington-crossing/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/105-glenwood-dr-washington-crossing.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "105-glenwood-dr-washington-crossing",
  title: "105 Glenwood Dr, Washington Crossing",
  description:
    "A colonial in Washington Crossing with a sunroom, a billiards room and a deck — near the river and the village.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-01-20",
      source: { system: "hdphotohub", siteId: 1934100 },
    },
  ],

  address: "105 Glenwood Dr, Washington Crossing, PA",
  locality: "Washington Crossing, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "Shot after a snowfall, at dusk and by day. Inside, a renovated white kitchen opens to a sunroom and a family room with a brick fireplace, and there is a billiards room off the foyer. The aerial at the end shows the village and the Delaware close by.",
  ],

  images: [
    image("main", "01-dusk.jpg", "The house at dusk in the snow"),
    image("main", "02-foyer.jpg", "The foyer"),
    image("main", "03-billiards.jpg", "The billiards room"),
    image("main", "04-living-room.jpg", "The living room"),
    image("main", "05-sunroom.jpg", "The sunroom"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-family-room.jpg", "The family room and brick fireplace"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-deck.jpg", "The deck"),
    image("main", "10-town.jpg", "Washington Crossing and the river from the air"),
  ],
};
