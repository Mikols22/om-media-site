import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/73-belmont-station-southampton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/73-belmont-station-southampton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/73-belmont-station-southampton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "73-belmont-station-southampton",
  title: "73 Belmont Station, Southampton",
  description:
    "A ground-floor condo in Southampton with a fireplace, an updated kitchen and a private patio.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-06-18",
      source: { system: "hdphotohub", siteId: 2306182 },
    },
  ],

  address: "73 Belmont Station, Southampton, PA",
  locality: "Southampton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An easy, single-level home in an established community, shown simply: the living room with its fireplace, the updated kitchen, the bedrooms and the private patio.",
  ],

  images: [
    image("main", "01-front.jpg", "The condo entrance"),
    image("main", "02-living-room.jpg", "The living room and fireplace"),
    image("main", "03-kitchen.jpg", "The kitchen"),
    image("main", "04-dining.jpg", "The dining area"),
    image("main", "05-bedroom.jpg", "A bedroom"),
    image("main", "06-bath.jpg", "The bath"),
    image("main", "07-patio.jpg", "The patio"),
    image("main", "08-community.jpg", "The community entrance"),
  ],
};
