import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7-barclay-ct-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7-barclay-ct-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7-barclay-ct-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7-barclay-ct-newtown",
  title: "7 Barclay Ct, Newtown",
  description:
    "A brick Georgian townhouse in Newtown — a long living room with a fireplace, a white kitchen and a walled garden terrace under the trees.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-08-03",
      source: { system: "hdphotohub", siteId: 334281 },
    },
  ],

  address: "7 Barclay Ct, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Linda Danese",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A townhouse in a handsome brick row, decorated in fresh greens and creams: a long living room with a marble fireplace, a white kitchen opening to a leafy walled garden, and a finished lower level with its own brick fireplace.",
  ],

  images: [
    image("main", "01-front.jpg", "The brick townhouse"),
    image("main", "02-living-room.jpg", "The living room and fireplace"),
    image("main", "03-living-long.jpg", "The long living room"),
    image("main", "04-dining.jpg", "The breakfast area"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-garden.jpg", "The walled garden"),
    image("main", "07-terrace.jpg", "The garden terrace"),
    image("main", "08-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "09-primary-bath.jpg", "The primary bath"),
    image("main", "10-lower-level.jpg", "The lower level and brick fireplace"),
  ],
};
