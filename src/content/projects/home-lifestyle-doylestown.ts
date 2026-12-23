import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/home-lifestyle-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/home-lifestyle-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/home-lifestyle-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "home-lifestyle-doylestown",
  title: "Home Lifestyle — Doylestown",
  description:
    "Lifestyle photography made in new homes in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "November 2023",
      date: "2023-11-28",
      source: { system: "hdphotohub", siteId: 1216091 },
    },
    {
      id: "s452581",
      label: "January 2022",
      date: "2022-01-17",
      source: { system: "hdphotohub", siteId: 452581 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["lifestyle"],
  services: ["Lifestyle photography", "Portrait photography"],


  intro: [
    "OM Media photographed these Doylestown lifestyle sessions in January 2022 and November 2023.",
    "The photos show a homeowner hanging a holiday wreath at a brick colonial's front door, a family gathered around a kitchen island and close details of crisp white millwork and fixtures.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Homeowner at the front door of a brick home"),
    image("main", "02-photo-02.jpg", "Homeowner on the front steps beneath a flag"),
    image("main", "03-photo-03.jpg", "Brick colonial surrounded by trees"),
    image("main", "04-photo-04.jpg", "Brick colonial with a landscaped front walk"),
    image("main", "05-photo-05.jpg", "Homeowner hanging a wreath on the front door"),
    image("main", "06-photo-06.jpg", "Homeowner adjusting a holiday wreath"),
    image("s452581", "01-photo-01.jpg", "Family gathered at a white kitchen island"),
    image("s452581", "02-photo-02.jpg", "Black faucet against a window view"),
    image("s452581", "03-photo-03.jpg", "White cabinet door detail"),
    image("s452581", "04-photo-04.jpg", "Wood counter stool against a white wall"),
    image("s452581", "05-photo-05.jpg", "Close-up of white trim detail"),
    image("s452581", "06-photo-06.jpg", "White kitchen cabinetry"),
  ],
};
