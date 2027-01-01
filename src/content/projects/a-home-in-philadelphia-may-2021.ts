import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-may-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-may-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-may-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-may-2021",
  title: "A Bright Brick Townhome — Philadelphia",
  description:
    "Photography of a brick townhome with sunny open rooms, hardwood floors and a compact kitchen in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2021",
      date: "2021-05-27",
      source: { system: "hdphotohub", siteId: 279483 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia townhome in May 2021.",
    "Sunlit rooms with honey-toned hardwood floors, a kitchen with dark wood cabinets and a bright bedroom with a home-office corner stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Brick townhome exterior with a parking pad"),
    image("main", "02-photo-02.jpg", "Living room with hardwood floors, a staircase and a front door"),
    image("main", "03-photo-03.jpg", "Kitchen with dark wood cabinets and a small table"),
    image("main", "04-photo-04.jpg", "Bedroom with a double closet and hardwood floors"),
    image("main", "05-photo-05.jpg", "Open room with a kitchen island and bright windows"),
    image("main", "06-photo-06.jpg", "Lower level with a staircase and white door"),
    image("main", "07-photo-07.jpg", "Bathroom with a tub and white door"),
    image("main", "08-photo-08.jpg", "Bright room with a desk chair and window"),
  ],
};
