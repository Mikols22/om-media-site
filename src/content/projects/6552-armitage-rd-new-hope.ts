import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/6552-armitage-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/6552-armitage-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/6552-armitage-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "6552-armitage-rd-new-hope",
  title: "6552 Armitage Rd, New Hope",
  description:
    "Real estate photography of 6552 Armitage Rd, a stone-walled country home with an in-ground pool and countryside views in New Hope, PA, listed by Dana Lansing and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "August 2023",
      date: "2023-08-17",
      source: { system: "hdphotohub", siteId: 1078980 },
    },
  ],

  address: "6552 Armitage Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 6552 Armitage Rd in August 2023.",
    "The photos show the home behind stone garden walls, ivy-covered steps, a pool set against greenery, a kitchen with a farmhouse table, a bunk room, a bright bedroom with a beamed ceiling and an aerial view of the rolling land.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Country home behind stone garden walls"),
    image("main", "02-photo-02.jpg", "Ivy-covered stone steps in the garden"),
    image("main", "03-photo-03.jpg", "Side of the home with a dormer and driveway"),
    image("main", "04-photo-04.jpg", "In-ground pool surrounded by greenery"),
    image("main", "05-photo-05.jpg", "Kitchen with a farmhouse table and white beams"),
    image("main", "06-photo-06.jpg", "Bunk room with built-in beds"),
    image("main", "07-photo-07.jpg", "Bedroom with a white beamed ceiling"),
    image("main", "08-photo-08.jpg", "Aerial view of the property and rolling fields"),
  ],
};
