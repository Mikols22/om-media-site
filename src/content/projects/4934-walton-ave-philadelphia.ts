import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/4934-walton-ave-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/4934-walton-ave-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/4934-walton-ave-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "4934-walton-ave-philadelphia",
  title: "4934 Walton Ave, Philadelphia",
  description:
    "Real estate photography of 4934 Walton Ave, a refreshed brick rowhome with hardwood floors and a decorative fireplace in Philadelphia, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "February 2022",
      date: "2022-02-01",
      source: { system: "hdphotohub", siteId: 465123 },
    },
  ],

  address: "4934 Walton Ave, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melanie Stecura",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 4934 Walton Ave for Melanie Stecura in February 2022. The listing shows a brick front porch, bright white rooms with gleaming hardwood floors, a decorative fireplace mantel and a fenced backyard.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick front porch with a security door and a turquoise planter"),
    image("main", "02-photo-02.jpg", "Brick rowhomes along the block in the snow"),
    image("main", "03-photo-03.jpg", "Long white hallway with hardwood floors"),
    image("main", "04-photo-04.jpg", "Bathroom with a white tub, orchids and a window"),
    image("main", "05-photo-05.jpg", "Living room with hardwood floors and a decorative fireplace opening to the kitchen"),
    image("main", "06-photo-06.jpg", "Front room with hardwood floors and a wood entry door"),
    image("main", "07-photo-07.jpg", "Fenced backyard covered in snow"),
    image("main", "08-photo-08.jpg", "Open living and kitchen area with a ceiling fan and hardwood floors"),
  ],
};
