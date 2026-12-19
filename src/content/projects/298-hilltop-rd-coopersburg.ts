import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/298-hilltop-rd-coopersburg";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/298-hilltop-rd-coopersburg/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/298-hilltop-rd-coopersburg.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "298-hilltop-rd-coopersburg",
  title: "298 Hilltop Rd, Coopersburg",
  description:
    "A stone farmhouse in Coopersburg with a red bank barn, stables, fenced pastures and an apartment under the barn's timber roof.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-06-15",
      source: { system: "hdphotohub", siteId: 289365 },
    },
  ],

  address: "298 Hilltop Rd, Coopersburg, PA",
  locality: "Coopersburg, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Petrina Unger",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A farm property with real character: a stone house with a curving stair against an exposed stone wall, a carved-wood fireplace and a red-walled kitchen; a bank barn with horse stalls and a timber-roofed apartment; and fenced pastures under big trees.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone farmhouse"),
    image("main", "02-barn.jpg", "The red bank barn"),
    image("main", "03-pasture.jpg", "The fenced pastures"),
    image("main", "04-kitchen.jpg", "The kitchen"),
    image("main", "05-stair.jpg", "The stone wall and stair"),
    image("main", "06-fireplace.jpg", "The carved fireplace"),
    image("main", "07-dining.jpg", "The dining room"),
    image("main", "08-stable.jpg", "The stable aisle"),
    image("main", "09-barn-apartment.jpg", "The barn apartment"),
    image("main", "10-deck.jpg", "The back deck"),
  ],
};
