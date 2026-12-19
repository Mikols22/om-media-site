import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/vela-restaurant-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/vela-restaurant-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/vela-restaurant-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "vela-restaurant-doylestown",
  title: "Vela",
  description:
    "Food and cocktail photography for Vela in Doylestown — bright, styled plates and drinks for the menu and social.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "June 2022",
      date: "2022-06-28",
      source: { system: "hdphotohub", siteId: 545062 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],

  credits: [
    {
      name: "Vela",
      role: "Client",
    },
  ],

  intro: [
    "Shot against light backgrounds for a clean, modern look: the cocktails, the shared plates and the table settings.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Vela — photo 1"),
    image("main", "02-photo-02.jpg", "Vela — photo 2"),
    image("main", "03-photo-03.jpg", "Vela — photo 3"),
    image("main", "04-photo-04.jpg", "Vela — photo 4"),
    image("main", "05-photo-05.jpg", "Vela — photo 5"),
    image("main", "06-photo-06.jpg", "Vela — photo 6"),
    image("main", "07-photo-07.jpg", "Vela — photo 7"),
    image("main", "08-photo-08.jpg", "Vela — photo 8"),
  ],
};
