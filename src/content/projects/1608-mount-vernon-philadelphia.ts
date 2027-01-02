import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/1608-mount-vernon-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/1608-mount-vernon-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/1608-mount-vernon-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "1608-mount-vernon-philadelphia",
  title: "1608 Mount Vernon, Philadelphia",
  description:
    "Real estate photography of 1608 Mount Vernon, a classic red-brick rowhome with tall windows, original hardwood floors and a copper soaking tub in Philadelphia, PA, listed by Ryan Cortez. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2021",
      date: "2021-03-08",
      source: { system: "hdphotohub", siteId: 219097 },
    },
  ],

  address: "1608 Mount Vernon, Philadelphia, PA",
  locality: "Philadelphia, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 1608 Mount Vernon for Ryan Cortez in March 2021.",
    "The photos show the red-brick facade, sunlit rooms with tall windows and a marble fireplace, and a statement copper clawfoot tub.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Red-brick rowhome with tall windows and green front doors"),
    image("main", "02-photo-02.jpg", "Street view of the brick rowhomes on Mount Vernon"),
    image("main", "03-photo-03.jpg", "Room with white walls, grey carpet and double windows"),
    image("main", "04-photo-04.jpg", "Room with hardwood floors, teal curtains and a marble fireplace"),
    image("main", "05-photo-05.jpg", "Long room with hardwood floors and windows at the far end"),
    image("main", "06-photo-06.jpg", "Rear courtyard between brick buildings"),
    image("main", "07-photo-07.jpg", "Copper clawfoot soaking tub with a white curtain"),
    image("main", "08-photo-08.jpg", "Brick facade with white-trimmed windows and a dark front door"),
  ],
};
