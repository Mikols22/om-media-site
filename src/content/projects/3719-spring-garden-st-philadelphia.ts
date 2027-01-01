import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/3719-spring-garden-st-philadelphia";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/3719-spring-garden-st-philadelphia/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/3719-spring-garden-st-philadelphia.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "3719-spring-garden-st-philadelphia",
  title: "3719 Spring Garden St, Philadelphia",
  description:
    "Real estate photography of 3719 Spring Garden St, a Victorian rowhome with a tin-tile kitchen and bright rooms in Philadelphia, PA, listed by Melanie Stecura.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "April 2021",
      date: "2021-04-14",
      source: { system: "hdphotohub", siteId: 242332 },
    },
  ],

  address: "3719 Spring Garden St, Philadelphia, PA",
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
    "OM Media photographed 3719 Spring Garden St in Philadelphia in April 2021.",
    "A Victorian facade with a front porch, a kitchen with a pressed-tin backsplash, freshly painted white rooms and warm hardwood floors stand out.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Victorian rowhome with a front porch and spring tree"),
    image("main", "02-photo-02.jpg", "Entry with a staircase and console table"),
    image("main", "03-photo-03.jpg", "Kitchen with a pressed-tin backsplash and glass cabinets"),
    image("main", "04-photo-04.jpg", "Kitchen with white appliances and a small dining table"),
    image("main", "05-photo-05.jpg", "Bedroom with white walls and a closet"),
    image("main", "06-photo-06.jpg", "Hallway with hardwood floors leading to a bright room"),
    image("main", "07-photo-07.jpg", "Bathroom with a white vanity and mirror"),
    image("main", "08-photo-08.jpg", "Brick side passage with a window"),
  ],
};
