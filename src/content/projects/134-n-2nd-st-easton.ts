import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/134-n-2nd-st-easton";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/134-n-2nd-st-easton/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/134-n-2nd-st-easton.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "134-n-2nd-st-easton",
  title: "134 N 2nd St, Easton",
  description:
    "Real estate photography of 134 N 2nd St, a historic brick rowhome with original woodwork, bold green and blue accent rooms and city views in downtown Easton, PA, listed by Devon LeCompte. Photographed by OM Media.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "March 2022",
      date: "2022-03-20",
      source: { system: "hdphotohub", siteId: 499612 },
    },
  ],

  address: "134 N 2nd St, Easton, PA",
  locality: "Easton, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Devon LeCompte",
      role: "Listing Agent",
    },
  ],

  intro: [
    "OM Media photographed 134 N 2nd St in March 2022.",
    "The photos show aerial views over Easton, rich wood trim and pocket doors, a kitchen with a lime green accent wall and chalkboard, a navy bedroom and a bath with green tile.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Aerial view over downtown Easton's rooftops toward the hills"),
    image("main", "02-photo-02.jpg", "Tall brick rowhome facade"),
    image("main", "03-photo-03.jpg", "Kitchen with a lime green wall, chalkboard and wood staircase"),
    image("main", "04-photo-04.jpg", "Dining room framed by dark wood trim and pocket doors"),
    image("main", "05-photo-05.jpg", "Kitchen with stainless counters and open shelving"),
    image("main", "06-photo-06.jpg", "Bedroom with navy blue walls and bay windows"),
    image("main", "07-photo-07.jpg", "Bathroom with lime green tile and a wood vanity"),
    image("main", "08-photo-08.jpg", "Room with wood floors and original dark wood doors"),
  ],
};
