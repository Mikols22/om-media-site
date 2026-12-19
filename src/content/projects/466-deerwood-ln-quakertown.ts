import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/466-deerwood-ln-quakertown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/466-deerwood-ln-quakertown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/466-deerwood-ln-quakertown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "466-deerwood-ln-quakertown",
  title: "466 Deerwood Ln, Quakertown",
  description:
    "A log home on 12 acres in Quakertown — a gambrel barn, a stable, a pond, and timber-beamed rooms with a stone fireplace.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2025-10-06",
      source: { system: "hdphotohub", siteId: 2561904 },
    },
  ],

  address: "466 Deerwood Ln, Quakertown, PA",
  locality: "Quakertown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A country property, so the land comes first: aerials in full autumn colour show the twelve acres, the pond, the stable and the barns. Inside, the log construction is the character — timber beams overhead, log walls and a big stone fireplace.",
  ],

  images: [
    image("main", "01-front.jpg", "The log house and its gambrel barn"),
    image("main", "02-aerial.jpg", "The property from the air in autumn"),
    image("main", "03-pond.jpg", "The pond"),
    image("main", "04-great-room.jpg", "The great room under log beams"),
    image("main", "05-kitchen.jpg", "The kitchen"),
    image("main", "06-fireplace.jpg", "The stone fireplace"),
    image("main", "07-porch.jpg", "The covered porch"),
    image("main", "08-stable.jpg", "The stable"),
    image("main", "09-barn.jpg", "The equipment barn"),
    image("main", "10-acreage.jpg", "The 12-acre lot from the air"),
  ],
};
