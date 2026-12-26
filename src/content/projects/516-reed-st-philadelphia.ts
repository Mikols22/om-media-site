import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/516-reed-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/516-reed-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/516-reed-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "516-reed-st-philadelphia",
  title: "516 Reed St, Philadelphia",
  description:
    "Real estate photography of 516 Reed St, a renovated brick rowhome in Philadelphia, PA, listed by Melanie Stecura and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2023",
      date: "2023-04-18",
      source: { system: "hdphotohub", siteId: 920880 },
    },
  ],

  address: "516 Reed St, Philadelphia, PA",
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
    "OM Media photographed 516 Reed St in April 2023.",
    "The listing shows a classic brick facade, wood pocket doors, a white kitchen with a patterned tile backsplash, a vivid orange study and a sage-green bedroom.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick rowhomes along Reed Street in Philadelphia"),
    image("main", "02-photo-02.jpg", "Brick facade of the rowhome on a corner"),
    image("main", "03-photo-03.jpg", "Wood pocket doors opening to a staircase"),
    image("main", "04-photo-04.jpg", "Living room with white cabinetry, a TV and houseplants"),
    image("main", "05-photo-05.jpg", "Kitchen with a patterned tile backsplash and gooseneck faucet"),
    image("main", "06-photo-06.jpg", "Narrow carpeted staircase with white walls"),
    image("main", "07-photo-07.jpg", "Orange-walled study with a desk and bay windows"),
    image("main", "08-photo-08.jpg", "Sage-green bedroom with a large bed and ceiling fan"),
  ],
};
