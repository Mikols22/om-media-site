import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-philadelphia-march-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-philadelphia-march-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-philadelphia-march-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-philadelphia-march-2021",
  title: "A Classic Brick Townhome — Philadelphia",
  description:
    "Photography of a three-storey brick townhome with a gas fireplace, hardwood floors and a tiled walk-in shower in Philadelphia, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-23",
      source: { system: "hdphotohub", siteId: 225922 },
    },
  ],

  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Philadelphia townhome in March 2021.",
    "The photos show a brick exterior, a living room with a white-mantel fireplace and built-in shelves, and warm, bright bedrooms.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Three-storey brick townhomes along a private lane"),
    image("main", "02-photo-02.jpg", "Living room with a white-mantel fireplace, built-in shelves and hardwood floors"),
    image("main", "03-photo-03.jpg", "Stair landing with white doors and a wood handrail"),
    image("main", "04-photo-04.jpg", "Walk-in shower with earth-toned tile"),
    image("main", "05-photo-05.jpg", "Brick townhome facade with garages below"),
    image("main", "06-photo-06.jpg", "Living room with a wall-mounted TV above the fireplace"),
    image("main", "07-photo-07.jpg", "Bedroom with golden walls, a ceiling fan and a patterned bedspread"),
    image("main", "08-photo-08.jpg", "Home office with a wood desk beside a short staircase"),
  ],
};
