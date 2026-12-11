import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/170-iron-hill-rd-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/170-iron-hill-rd-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/170-iron-hill-rd-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project cmo7ldbhw0001if04zxp8vn58. */
export const project: Project = {
  slug: "170-iron-hill-rd-doylestown",
  title: "170 Iron Hill Rd, Doylestown",
  description:
    "An older farmhouse on Iron Hill Road with a creek through the property, photographed empty in early spring.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-04-29",
      source: { system: "crm", projectId: "cmo7ldbhw0001if04zxp8vn58" },
    },
  ],

  address: "170 Iron Hill Rd, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Clinton Polchan",
      role: "Listing Agent",
      company: "Class-Harlan Real Estate",
    },
  ],

  intro: [
    "Not a restored house — a sound older one, empty and honest, with a wood stove in the living room and a knotty pine dining room that has clearly been there sixty years.",
    "The creek is the thing worth driving out for, and it gets its own frame.",
    "Photographed vacant in late April, before the trees closed in.",
  ],

  images: [
    image("main", "01-house-from-lawn.jpg", "The farmhouse seen from the lawn"),
    image("main", "02-house-stone-wall.jpg", "The house behind its stone retaining wall"),
    image("main", "03-creek.jpg", "The creek running through the property"),
    image("main", "04-lawn-trees.jpg", "The open lawn under mature trees"),
    image("main", "05-mint-kitchen.jpg", "The mint-green kitchen"),
    image("main", "06-kitchen-far-end.jpg", "The kitchen from the far end"),
    image("main", "07-living-wood-stove.jpg", "The living room with its wood stove"),
    image("main", "08-pine-dining.jpg", "Knotty pine dining room with a stone fireplace"),
    image("main", "09-bath.jpg", "Bath with subway tile and a timber vanity"),
    image("main", "10-drive.jpg", "The drive running up to the house"),
  ],
};
