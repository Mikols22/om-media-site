import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/shopping-day-peddlers-village";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/shopping-day-peddlers-village/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/shopping-day-peddlers-village.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "shopping-day-peddlers-village",
  title: "A Day at Peddler's Village",
  description:
    "Lifestyle photography at Peddler's Village in New Hope, PA, showing friends shopping, sharing lunch on a garden terrace and riding the carousel in summer, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "July 2023",
      date: "2023-07-17",
      source: { system: "hdphotohub", siteId: 929743 },
    },
  ],

  locality: "New Hope, PA",

  industries: ["lifestyle", "hospitality"],
  services: ["Lifestyle photography", "Portrait photography"],

  credits: [
    {
      name: "Peddler's Village",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed this summer lifestyle shoot at Peddler's Village in July 2023.",
    "The set follows a day out through boutique shops, brick garden paths, a lively terrace lunch, the village green and the carousel.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Friends browsing a bright boutique interior"),
    image("main", "02-photo-02.jpg", "Two women looking at clothing in a shop"),
    image("main", "03-photo-03.jpg", "Shoppers resting on a bench outside a shop with bags"),
    image("main", "04-photo-04.jpg", "Friends walking a brick garden path under an American flag"),
    image("main", "05-photo-05.jpg", "Group laughing over lunch on a stone terrace"),
    image("main", "06-photo-06.jpg", "Friends strolling past colourful shopfronts with bags"),
    image("main", "07-photo-07.jpg", "Child running across the green village lawn by a gazebo"),
    image("main", "08-photo-08.jpg", "Riders on the carousel's painted horses"),
  ],
};
