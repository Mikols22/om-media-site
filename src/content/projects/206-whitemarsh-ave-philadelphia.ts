import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/206-whitemarsh-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/206-whitemarsh-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/206-whitemarsh-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "206-whitemarsh-ave-philadelphia",
  title: "206 Whitemarsh Ave, Philadelphia",
  description:
    "A columned stone colonial in Chestnut Hill with a sunken circular garden, a long pool and original woodwork throughout.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-10-07",
      source: { system: "hdphotohub", siteId: 755341 },
    },
  ],

  address: "206 Whitemarsh Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Team Whetzel",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A stately old house with a remarkable garden: a sunken circular lawn with a pond in front of the columns, and a long pool set in lawns behind. Inside, the original stair, wide boards and fireplaces are intact.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone house and its sunken garden"),
    image("main", "02-columns.jpg", "The columned front"),
    image("main", "03-aerial.jpg", "The house and garden from the air"),
    image("main", "04-hall.jpg", "The hall and stair"),
    image("main", "05-living-room.jpg", "The living room and fireplace"),
    image("main", "06-family-room.jpg", "The family room and timber wall"),
    image("main", "07-sitting-room.jpg", "A sitting room"),
    image("main", "08-dining.jpg", "The dining room"),
    image("main", "09-pool.jpg", "The long pool"),
    image("main", "10-terrace.jpg", "The terrace and pool"),
  ],
};
