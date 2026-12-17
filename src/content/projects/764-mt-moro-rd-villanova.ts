import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/764-mt-moro-rd-villanova";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/764-mt-moro-rd-villanova/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/764-mt-moro-rd-villanova.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project null. */
export const project: Project = {
  slug: "764-mt-moro-rd-villanova",
  title: "764 Mt Moro Rd, Villanova",
  description:
    "A Tudor on Mt Moro Road with a tile roof, an ironwork terrace, and the Philadelphia skyline on the horizon.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2026-03-31",
      source: { system: "hdphotohub", siteId: 2936625 },
    },
  ],

  address: "764 Mt Moro Rd, Villanova, PA",
  locality: "Villanova, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Lavinia Smerconish",
      role: "Listing Agent",
    },
  ],

  intro: [
    "The view is the listing. From the lawn the city sits on the far ridge, twelve miles off and small, and that is the kind of thing a camera flattens into nothing unless it is shot long and late enough in the day to separate the towers from the haze.",
    "So the skyline is taken twice — once on its own, and once from inside through a window, which is the version that matters. A view is only worth something to a buyer if they can see where they would be standing when they look at it.",
    "The house itself is stone and brick under red tile, with an arched entry, a panelled room off the hall and a terrace railed in ironwork. The interiors are bright and mostly white, so they are let alone rather than warmed up.",
  ],

  images: [
    image("main", "01-front-elevation.jpg", "The Tudor front elevation under its tile roof"),
    image("main", "02-aerial.jpg", "The roofline and grounds from above"),
    image("main", "03-entry-hall.jpg", "The arched entry hall"),
    image("main", "04-panelled-room.jpg", "The panelled room and its fireplace"),
    image("main", "05-skyline-window.jpg", "The Philadelphia skyline seen from inside the house"),
    image("main", "06-sunroom.jpg", "The sunroom, glazed on two sides"),
    image("main", "07-kitchen.jpg", "The kitchen, white with a centre island"),
    image("main", "08-dining-room.jpg", "The dining room"),
    image("main", "09-terrace.jpg", "The brick terrace and its ironwork railing"),
    image("main", "10-skyline.jpg", "Philadelphia on the horizon from the property"),
  ],
};
