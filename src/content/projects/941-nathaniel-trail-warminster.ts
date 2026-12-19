import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/941-nathaniel-trail-warminster";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/941-nathaniel-trail-warminster/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/941-nathaniel-trail-warminster.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "941-nathaniel-trail-warminster",
  title: "941 Nathaniel Trail, Warminster",
  description:
    "A carriage home in a Warminster 55+ community — a two-storey family room, a first-floor primary suite, a games room and a deck over open space.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-04-06",
      source: { system: "hdphotohub", siteId: 920948 },
    },
  ],

  address: "941 Nathaniel Trail, Warminster, PA",
  locality: "Warminster, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An easy-living house in an active-adult community, shown warm and well kept: a two-storey family room, a cherry kitchen, a first-floor primary suite, a lower level with a pool table, and a deck over open space.",
  ],

  images: [
    image("main", "01-front.jpg", "The house in its community"),
    image("main", "02-living-room.jpg", "The living room"),
    image("main", "03-family-room.jpg", "The two-storey family room"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-fireplace.jpg", "The family room fireplace"),
    image("main", "06-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "07-lower-level.jpg", "The lower-level games room"),
    image("main", "08-deck.jpg", "The deck"),
    image("main", "09-view.jpg", "The view over the open space"),
  ],
};
