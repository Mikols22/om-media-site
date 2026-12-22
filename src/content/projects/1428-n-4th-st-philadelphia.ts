import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1428-n-4th-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1428-n-4th-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1428-n-4th-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1428-n-4th-st-philadelphia",
  title: "1428 N 4th St, Philadelphia",
  description:
    "Real estate photography of 1428 N 4th St, a brick rowhome with exposed-brick interiors and a roof deck in Philadelphia, PA, listed by Juliana Martell and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2024",
      date: "2024-08-13",
      source: { system: "hdphotohub", siteId: 1657599 },
    },
  ],

  address: "1428 N 4th St, Philadelphia, PA",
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
    "OM Media photographed 1428 N 4th St in August 2024.",
    "The photos show a red-brick rowhome, a living room with exposed brick and a red sofa, a floating staircase, a modern bath, bright wood-floored rooms and a deck with city views.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick rowhome on a tree-lined city street"),
    image("main", "02-photo-02.jpg", "Living room with an exposed brick wall and red sofa"),
    image("main", "03-photo-03.jpg", "Living space with exposed brick and a floating staircase"),
    image("main", "04-photo-04.jpg", "Open staircase with dark treads and a modern railing"),
    image("main", "05-photo-05.jpg", "Bathroom with wood-look tile and a glass shower"),
    image("main", "06-photo-06.jpg", "Bright room with an exposed brick wall and wood floors"),
    image("main", "07-photo-07.jpg", "Deck overlooking neighboring rooftops"),
    image("main", "08-photo-08.jpg", "Room with a washer, dryer and clothing rack"),
  ],
};
