import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/254-cafferty-rd-pipersville";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/254-cafferty-rd-pipersville/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/254-cafferty-rd-pipersville.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "254-cafferty-rd-pipersville",
  title: "254 Cafferty Rd, Pipersville",
  description:
    "A Mediterranean estate on a bluff above the Delaware in Pipersville — a columned great room, a bar, a pool and a terrace over the river.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-08-02",
      source: { system: "hdphotohub", siteId: 1047378 },
    },
  ],

  address: "254 Cafferty Rd, Pipersville, PA",
  locality: "Pipersville, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The view is what this house was built for: it sits high on a bluff with the Delaware winding below, which the aerials make the opening frames. Inside, mahogany panelling, a columned great room, a billiards room and a bar; outside, a pool and a long terrace over the river.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The estate high above the Delaware"),
    image("main", "02-river.jpg", "The river bend from above"),
    image("main", "03-pool.jpg", "The house and pool from above"),
    image("main", "04-front.jpg", "The house across its lawn"),
    image("main", "05-hall.jpg", "The panelled entrance hall"),
    image("main", "06-great-room.jpg", "The columned great room"),
    image("main", "07-billiards.jpg", "The billiards room"),
    image("main", "08-bar.jpg", "The bar"),
    image("main", "09-dining.jpg", "The dining room over the river"),
    image("main", "10-terrace.jpg", "The terrace over the river"),
  ],
};
