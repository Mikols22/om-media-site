import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1725-rodman-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1725-rodman-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1725-rodman-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1725-rodman-st-philadelphia",
  title: "1725 Rodman St, Philadelphia",
  description:
    "Real estate photography of 1725 Rodman St, a brick rowhome with exposed-brick walls, a fireplace and a private patio in Philadelphia, PA, listed by Cary Simons and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "May 2025",
      date: "2025-05-12",
      source: { system: "hdphotohub", siteId: 2214737 },
    },
  ],

  address: "1725 Rodman St, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1725 Rodman St in Philadelphia in May 2025.",
    "The photos show the classic brick façade, a brick-paved patio, a living room with a brick fireplace, hardwood floors and an exposed-brick bedroom wall.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhome façade on a tree-lined city street"),
    image("main", "02-photo-02.jpg", "Close view of the brick front with a black door"),
    image("main", "03-photo-03.jpg", "Brick-paved rear patio with a wood fence"),
    image("main", "04-photo-04.jpg", "Living room with a brick fireplace and a pedestal sink beyond"),
    image("main", "05-photo-05.jpg", "Room with hardwood floors and two windows"),
    image("main", "06-photo-06.jpg", "Bathroom with a white tub, dark vanity and framed mirror"),
    image("main", "07-photo-07.jpg", "Bedroom with an exposed-brick wall and ceiling fan"),
    image("main", "08-photo-08.jpg", "Rooftop or upper deck beside the stucco wall"),
  ],
};
