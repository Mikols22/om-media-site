import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/681-upper-mainland-rd-lower-salford-township";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/681-upper-mainland-rd-lower-salford-township/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/681-upper-mainland-rd-lower-salford-township.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "681-upper-mainland-rd-lower-salford-township",
  title: "681 Upper Mainland Rd, Lower Salford Township",
  description:
    "A large estate in Lower Salford — a carved-door entry, an arched sunroom, a chef's kitchen, a pond with a fountain, a boulder-edged pool and a stone courtyard.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2020-10-06",
      source: { system: "hdphotohub", siteId: 159697 },
    },
  ],

  address: "681 Upper Mainland Rd, Lower Salford Township, PA",
  locality: "Lower Salford Township, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Cary Simons",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A sprawling house on open countryside with gardens to match: a pond and fountain, a pool set among boulders, a walled stone courtyard with a pergola. Inside, coffered ceilings, a sunroom of arched windows, a big white kitchen and a marble primary bath.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The estate and countryside from the air"),
    image("main", "02-front.jpg", "The columned entrance"),
    image("main", "03-door.jpg", "The carved double doors"),
    image("main", "04-sunroom.jpg", "The arched sunroom"),
    image("main", "05-great-room.jpg", "The great room"),
    image("main", "06-kitchen.jpg", "The kitchen"),
    image("main", "07-pond.jpg", "The pond and fountain"),
    image("main", "08-pool.jpg", "The pool among the boulders"),
    image("main", "09-courtyard.jpg", "The stone courtyard"),
    image("main", "10-primary-bath.jpg", "The primary bath"),
  ],
};
