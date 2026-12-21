import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/7700-east-ln-wyndmoor";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/7700-east-ln-wyndmoor/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/7700-east-ln-wyndmoor.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "7700-east-ln-wyndmoor",
  title: "7700 East Ln, Wyndmoor",
  description:
    "Real estate photography of 7700 East Ln, a classic home with a carved fireplace, a sunny kitchen and a garden shed in Wyndmoor, PA, listed by Melissa Klick and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2025",
      date: "2025-03-27",
      source: { system: "hdphotohub", siteId: 2065236 },
    },
  ],

  address: "7700 East Ln, Wyndmoor, PA",
  locality: "Wyndmoor, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Melissa Klick",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 7700 East Ln in Wyndmoor in March 2025.",
    "The photos show an aerial view of the home on a tree-lined corner, a living room with a white carved mantel, a sunny yellow dining room, a kitchen with a cream island and copper sink, a patterned powder room and a navy home office.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view of the home on a tree-lined corner lot"),
    image("main", "02-photo-02.jpg", "Living room with a white carved fireplace mantel"),
    image("main", "03-photo-03.jpg", "Yellow dining room with a chandelier and tall windows"),
    image("main", "04-photo-04.jpg", "Kitchen with wood cabinets, a cream island and yellow walls"),
    image("main", "05-photo-05.jpg", "Cream island with a copper sink and bridge faucet"),
    image("main", "06-photo-06.jpg", "Powder room with toile wallpaper and a pedestal sink"),
    image("main", "07-photo-07.jpg", "Home office with navy walls, a desk and leather sofa"),
    image("main", "08-photo-08.jpg", "Shingled garden shed with a white door"),
  ],
};
