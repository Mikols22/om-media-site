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
      label: "August 2025",
      date: "2025-08-07",
      source: { system: "hdphotohub", siteId: 2424937 },
    },
    {
      id: "s1130258",
      date: "2023-09-14",
      source: { system: "hdphotohub", siteId: 1130258 },
    },
  ],

  address: "15 S Main St, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate", "food-and-bev"],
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
    image("main", "01-photo-01.jpg", "15 S Main St, New Hope — photo 1"),
    image("main", "02-photo-02.jpg", "15 S Main St, New Hope — photo 2"),
    image("main", "03-photo-03.jpg", "15 S Main St, New Hope — photo 3"),
    image("main", "04-photo-04.jpg", "15 S Main St, New Hope — photo 4"),
    image("main", "05-photo-05.jpg", "15 S Main St, New Hope — photo 5"),
    image("main", "06-photo-06.jpg", "15 S Main St, New Hope — photo 6"),
    image("main", "07-photo-07.jpg", "15 S Main St, New Hope — photo 7"),
    image("main", "08-photo-08.jpg", "15 S Main St, New Hope — photo 8"),
    image("s1130258", "01-church.jpg", "The converted stone church"),
    image("s1130258", "02-entrance.jpg", "The entrance and its awning"),
    image("s1130258", "03-bar.jpg", "The bar"),
    image("s1130258", "04-dining.jpg", "The dining room under stained glass"),
    image("s1130258", "05-mosaic.jpg", "The mosaic floor"),
    image("s1130258", "06-sanctuary.jpg", "The main dining room in the old sanctuary"),
    image("s1130258", "07-stair.jpg", "The gilded stair rail"),
    image("s1130258", "08-stained-glass.jpg", "Stained glass along the gallery"),
    image("s1130258", "09-gallery-view.jpg", "The sanctuary from the gallery"),
    image("s1130258", "10-back-bar.jpg", "The carved back bar"),
  ],
};
