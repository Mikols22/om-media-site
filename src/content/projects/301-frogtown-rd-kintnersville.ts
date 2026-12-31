import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/301-frogtown-rd-kintnersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/301-frogtown-rd-kintnersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/301-frogtown-rd-kintnersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "301-frogtown-rd-kintnersville",
  title: "301 Frogtown Rd, Kintnersville",
  description:
    "Real estate photography of 301 Frogtown Rd, a farmhouse with a hot tub, beamed bedroom and countryside views in Kintnersville, PA, listed by Petrina Unger and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "June 2021",
      date: "2021-06-29",
      source: { system: "hdphotohub", siteId: 305261 },
    },
  ],

  address: "301 Frogtown Rd, Kintnersville, PA",
  locality: "Kintnersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Petrina Unger",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed this Kintnersville listing in June 2021. The photos show a panelled dining room, a hot tub beside the house, a white kitchen, a wood-beamed bedroom and rolling countryside around the property.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Dining room with wood panelling and a large window"),
    image("main", "02-photo-02.jpg", "Hot tub beside the house and garden"),
    image("main", "03-photo-03.jpg", "Farmhouse with a picket fence and gardens"),
    image("main", "04-photo-04.jpg", "White kitchen with a wood-plank ceiling and island"),
    image("main", "05-photo-05.jpg", "Bedroom with a wood-beamed ceiling and iron bed"),
    image("main", "06-photo-06.jpg", "Barn-style garage with a fenced drive"),
    image("main", "07-photo-07.jpg", "Rolling green countryside"),
    image("main", "08-photo-08.jpg", "Farmhouse with a porch among trees"),
  ],
};
