import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/9335-stenton-ave-glenside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/9335-stenton-ave-glenside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/9335-stenton-ave-glenside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "9335-stenton-ave-glenside",
  title: "9335 Stenton Ave, Glenside",
  description:
    "Real estate photography of 9335 Stenton Ave, a white center-hall colonial with a red dining room and fireplace in Glenside, PA, listed by Franz Rabauer and photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "November 2022",
      date: "2022-11-20",
      source: { system: "hdphotohub", siteId: 798293 },
    },
  ],

  address: "9335 Stenton Ave, Glenside, PA",
  locality: "Glenside, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Franz Rabauer",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 9335 Stenton Ave in November 2022.",
    "The photos show a white colonial on a sunny lawn, a red dining room with wainscoting and a brass chandelier, built-in shelving, a fireplace room and a spacious lower level.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial home on a sunny lawn"),
    image("main", "02-photo-02.jpg", "Dining room with red walls, white wainscoting and a brass chandelier"),
    image("main", "03-photo-03.jpg", "Built-in white shelving beside a checkerboard floor"),
    image("main", "04-photo-04.jpg", "Bedroom with hardwood floors and a ceiling fan"),
    image("main", "05-photo-05.jpg", "Entry hall with a white staircase and hardwood floors"),
    image("main", "06-photo-06.jpg", "Roofline and chimney against blue sky"),
    image("main", "07-photo-07.jpg", "Room with a brick fireplace and twin windows"),
    image("main", "08-photo-08.jpg", "Finished lower level with painted ceiling joists"),
  ],
};
