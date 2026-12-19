import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/15-s-main-st-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/15-s-main-st-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/15-s-main-st-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "15-s-main-st-new-hope",
  title: "15 S Main St, New Hope",
  description:
    "A converted stone church in the middle of New Hope, sold as a restaurant — stained glass, a gilded stair and a dining room in the old sanctuary.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2023-09-14",
      source: { system: "hdphotohub", siteId: 1130258 },
    },
  ],

  address: "15 S Main St, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Revi Haviv",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A commercial listing of an extraordinary building: a 19th-century stone church on Main Street turned into a restaurant, with the sanctuary as the main dining room, the stained glass intact, a gilded stair to the gallery and two bars. The photographs are lit to keep the colour of the glass and the gold.",
  ],

  images: [
    image("main", "01-church.jpg", "The converted stone church"),
    image("main", "02-entrance.jpg", "The entrance and its awning"),
    image("main", "03-bar.jpg", "The bar"),
    image("main", "04-dining.jpg", "The dining room under stained glass"),
    image("main", "05-mosaic.jpg", "The mosaic floor"),
    image("main", "06-sanctuary.jpg", "The main dining room in the old sanctuary"),
    image("main", "07-stair.jpg", "The gilded stair rail"),
    image("main", "08-stained-glass.jpg", "Stained glass along the gallery"),
    image("main", "09-gallery-view.jpg", "The sanctuary from the gallery"),
    image("main", "10-back-bar.jpg", "The carved back bar"),
  ],
};
