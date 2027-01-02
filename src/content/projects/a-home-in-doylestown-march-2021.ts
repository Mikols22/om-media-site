import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-doylestown-march-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-doylestown-march-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-doylestown-march-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-doylestown-march-2021",
  title: "A Brick Corner Building with a Restaurant Bar — Doylestown",
  description:
    "Photography of a three-storey brick corner building with a restaurant bar, commercial kitchen and spacious upper floors in Doylestown, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-05",
      source: { system: "hdphotohub", siteId: 221129 },
    },
  ],

  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Doylestown building in March 2021.",
    "The photos show its brick exterior, a long bar with red accent walls and a warm wood staircase, and a stainless commercial kitchen.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Three-storey brick building on a street corner"),
    image("main", "02-photo-02.jpg", "Entry door opening onto a bar with stools"),
    image("main", "03-photo-03.jpg", "Long bar with red accent walls and a wood staircase"),
    image("main", "04-photo-04.jpg", "Commercial kitchen with stainless counters and equipment"),
    image("main", "05-photo-05.jpg", "Wood staircase seen from above"),
    image("main", "06-photo-06.jpg", "Open upper-floor room with a round mirror"),
    image("main", "07-photo-07.jpg", "Powder room with a red wall, green vanity and round mirror"),
    image("main", "08-photo-08.jpg", "Lower-level storage area with shelving and a workbench"),
  ],
};
