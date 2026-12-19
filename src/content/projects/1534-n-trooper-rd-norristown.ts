import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1534-n-trooper-rd-norristown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1534-n-trooper-rd-norristown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1534-n-trooper-rd-norristown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1534-n-trooper-rd-norristown",
  title: "1534 N Trooper Rd, Norristown",
  description:
    "A brick estate in Norristown on rolling grounds — a fountain court, ponds with swans, a red barn, and formal rooms full of detail.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-09-06",
      source: { system: "hdphotohub", siteId: 1118153 },
    },
  ],

  address: "1534 N Trooper Rd, Norristown, PA",
  locality: "Norristown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Wendie Steffens",
      role: "Listing Agent",
    },
  ],

  intro: [
    "An estate with a landscape to match: gated entry, a fountain court, ponds with fountains and swans, sports courts and a red barn, best understood from the air. Inside, painted ceilings, a mural in the dining room, two kitchens and a billiards room, all richly finished.",
  ],

  images: [
    image("main", "01-gates.jpg", "The estate gates"),
    image("main", "02-fountain.jpg", "The fountain court"),
    image("main", "03-aerial.jpg", "The house and its lawns from the air"),
    image("main", "04-ponds.jpg", "The ponds from above"),
    image("main", "05-foyer.jpg", "The marble foyer"),
    image("main", "06-dining.jpg", "The dining room and its mural"),
    image("main", "07-living-room.jpg", "The living room"),
    image("main", "08-kitchen.jpg", "The kitchen in blue"),
    image("main", "09-billiards.jpg", "The billiards room"),
    image("main", "10-second-kitchen.jpg", "The cream kitchen and red range"),
    image("main", "11-pond.jpg", "A pond and its fountain"),
    image("main", "12-barn.jpg", "The red barn"),
  ],
};
