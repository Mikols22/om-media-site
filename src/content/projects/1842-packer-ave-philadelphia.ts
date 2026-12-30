import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1842-packer-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1842-packer-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1842-packer-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1842-packer-ave-philadelphia",
  title: "1842 Packer Ave, Philadelphia",
  description:
    "Real estate photography of 1842 Packer Ave, a brick rowhome with a finished basement and an open kitchen in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "December 2021",
      date: "2021-12-17",
      source: { system: "hdphotohub", siteId: 439538 },
    },
  ],

  address: "1842 Packer Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Juliana Martell",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1842 Packer Ave for Juliana Martell in December 2021. The listing shows a brick rowhome with a garage, an open-tread staircase into the living room, a dining area beside the kitchen and a cozy finished basement.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhomes with garages and cars along the street"),
    image("main", "02-photo-02.jpg", "Hallway with a powder room and bedroom beyond"),
    image("main", "03-photo-03.jpg", "Shower with a gold-framed glass door beside a mirror"),
    image("main", "04-photo-04.jpg", "Finished basement with leather sofas and a staircase"),
    image("main", "05-photo-05.jpg", "Dining area with a dark table and chairs and framed art"),
    image("main", "06-photo-06.jpg", "Kitchen with a stainless refrigerator and wine fridge"),
    image("main", "07-photo-07.jpg", "Living room with an open-tread staircase and a mounted TV"),
    image("main", "08-photo-08.jpg", "Rear view of the brick rowhomes and gardens"),
  ],
};
