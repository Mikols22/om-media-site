import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1345-n-mascher-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1345-n-mascher-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1345-n-mascher-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1345-n-mascher-st-philadelphia",
  title: "1345 N Mascher St, Philadelphia",
  description:
    "Real estate photography of 1345 N Mascher St, a renovated rowhome with a blue front door in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2024",
      date: "2024-05-28",
      source: { system: "hdphotohub", siteId: 1508214 },
    },
  ],

  address: "1345 N Mascher St, Philadelphia, PA",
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
    "OM Media photographed 1345 N Mascher St in May 2024.",
    "The photos show a rowhome with a blue door, an open living and dining space with wood floors, a modern staircase, crisp white baths and a white kitchen with stainless appliances.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Rowhome façade with a blue front door"),
    image("main", "02-photo-02.jpg", "Open living and dining area with a modern stair railing"),
    image("main", "03-photo-03.jpg", "Staircase with dark treads and white walls"),
    image("main", "04-photo-04.jpg", "Bathroom with white tile and a glass shower"),
    image("main", "05-photo-05.jpg", "Bathroom with a white vanity and toilet"),
    image("main", "06-photo-06.jpg", "Bathroom with a white tub and tile"),
    image("main", "07-photo-07.jpg", "White kitchen with stainless appliances and a staircase"),
    image("main", "08-photo-08.jpg", "Living room with a blue sofa and colorful rug"),
  ],
};
