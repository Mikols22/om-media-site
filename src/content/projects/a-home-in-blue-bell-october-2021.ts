import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/a-home-in-blue-bell-october-2021";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/a-home-in-blue-bell-october-2021/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/a-home-in-blue-bell-october-2021.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "a-home-in-blue-bell-october-2021",
  title: "A Gracious White Colonial — Blue Bell",
  description:
    "Photography of a white colonial home with two fireplaces and classic millwork in Blue Bell, PA, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "October 2021",
      date: "2021-10-07",
      source: { system: "hdphotohub", siteId: 391342 },
    },
  ],

  locality: "Blue Bell, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],


  intro: [
    "OM Media photographed this Blue Bell home in October 2021. The photos show a stately white colonial on a landscaped lawn, a dining room with wainscoting, cozy fireplace sitting rooms and a kitchen island with Windsor stools.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "White colonial with black shutters and a curving front walk"),
    image("main", "02-photo-02.jpg", "Lawn and large tree beside the home"),
    image("main", "03-photo-03.jpg", "Entry hall with wainscoting opening to the dining room"),
    image("main", "04-photo-04.jpg", "Sitting room with a fireplace and a white armchair"),
    image("main", "05-photo-05.jpg", "Family room with a plaid ottoman and built-in shelving"),
    image("main", "06-photo-06.jpg", "Fireplace beside a staircase"),
    image("main", "07-photo-07.jpg", "Kitchen island with a Windsor stool"),
    image("main", "08-photo-08.jpg", "Bathroom with a tub and tile floor"),
  ],
};
