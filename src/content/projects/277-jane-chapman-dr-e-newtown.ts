import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/277-jane-chapman-dr-e-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/277-jane-chapman-dr-e-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/277-jane-chapman-dr-e-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "277-jane-chapman-dr-e-newtown",
  title: "277 Jane Chapman Dr E, Newtown",
  description:
    "A stone-front colonial in Newtown with a double staircase, a two-storey family room with a stone fireplace and open fields behind.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-01-06",
      source: { system: "hdphotohub", siteId: 194162 },
    },
  ],

  address: "277 Jane Chapman Dr E, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A big new-construction colonial on an open lot: twin curving stairs in the foyer, a two-storey family room with a stone fireplace, a cherry kitchen and breakfast room, and a panelled study.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone-front colonial"),
    image("main", "02-aerial.jpg", "The house and its lot from the air"),
    image("main", "03-foyer.jpg", "The double stair"),
    image("main", "04-family-room.jpg", "The two-storey family room"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-breakfast.jpg", "The breakfast room"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-study.jpg", "The study"),
    image("main", "09-primary-bedroom.jpg", "The primary bedroom"),
    image("main", "10-rear.jpg", "The back of the house"),
  ],
};
