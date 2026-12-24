import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/chambers-19-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/chambers-19-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/chambers-19-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "chambers-19-doylestown",
  title: "Chambers 19",
  description:
    "Restaurant and bar photography of Chambers 19 on Main Street in Doylestown, PA — plated food, cocktails, the bar and the dining room — photographed by OM Media across two shoots.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "September 2023",
      date: "2023-09-21",
      source: { system: "hdphotohub", siteId: 1097681 },
    },
    {
      id: "s508390",
      label: "March 2022",
      date: "2022-03-19",
      source: { system: "hdphotohub", siteId: 508390 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["food-and-bev", "hospitality"],
  services: ["Food photography", "Restaurant photography"],

  credits: [
    {
      name: "Chambers 19",
      role: "Client",
    },
  ],

  intro: [
    "OM Media photographed Chambers 19 in September 2023 and March 2022.",
    "The photos show steak and fries, tacos, burgers and craft beer on rustic wood tables, a cocktail being poured, the brick building on Main Street, an aerial view of downtown Doylestown and the wood-panelled bar and dining rooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Steak, fries and drinks on a rustic wooden table"),
    image("main", "02-photo-02.jpg", "Glass of white wine on the table"),
    image("main", "03-photo-03.jpg", "Tacos and a salad with a glass of white wine"),
    image("main", "04-photo-04.jpg", "Spread of plates with steak, nachos and red wine"),
    image("main", "05-photo-05.jpg", "Burger with a pint of beer on a dark table"),
    image("main", "06-photo-06.jpg", "Bartender pouring an orange cocktail into a coupe"),
    image("main", "07-photo-07.jpg", "Overhead spread of dishes and drinks"),
    image("main", "08-photo-08.jpg", "Hand holding a pulled-pork sandwich over fries"),
    image("s508390", "01-photo-01.jpg", "Brick building on Main Street at golden hour"),
    image("s508390", "02-photo-02.jpg", "Aerial view of downtown Doylestown at sunset"),
    image("s508390", "03-photo-03.jpg", "Bar with stools and pendant lighting"),
    image("s508390", "04-photo-04.jpg", "Dining room with booths and wood floors"),
    image("s508390", "05-photo-05.jpg", "Bar area with high-top tables and televisions"),
    image("s508390", "06-photo-06.jpg", "Window seating with a red curtain and street view"),
    image("s508390", "07-photo-07.jpg", "Wood-panelled bar with a long counter"),
    image("s508390", "08-photo-08.jpg", "Bar and dining room with televisions and wood ceiling"),
  ],
};
