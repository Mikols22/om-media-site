import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/224-wendover-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/224-wendover-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/224-wendover-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "224-wendover-st-philadelphia",
  title: "224 Wendover St, Philadelphia",
  description:
    "Real estate photography of 224 Wendover St, a stone rowhome in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2022",
      date: "2022-05-19",
      source: { system: "hdphotohub", siteId: 576202 },
    },
  ],

  address: "224 Wendover St, Philadelphia, PA",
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
    "OM Media photographed 224 Wendover St in May 2022.",
    "The photos show a stone rowhome on a tree-lined street, a living room with sports memorabilia, a wood kitchen, two colourful bedrooms and a fenced backyard patio.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Stone rowhomes along the street"),
    image("main", "02-photo-02.jpg", "Front of the stone rowhome"),
    image("main", "03-photo-03.jpg", "Living room with a sofa and wall pennants"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets"),
    image("main", "05-photo-05.jpg", "Bedroom with a Union Jack wall hanging"),
    image("main", "06-photo-06.jpg", "Bedroom with a bookcase and TV"),
    image("main", "07-photo-07.jpg", "Fenced backyard patio"),
    image("main", "08-photo-08.jpg", "Backyard with a wood fence"),
  ],
};
