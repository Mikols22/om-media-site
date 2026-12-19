import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/5780-fox-valley-dr-doylestown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/5780-fox-valley-dr-doylestown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/5780-fox-valley-dr-doylestown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "5780-fox-valley-dr-doylestown",
  title: "5780 Fox Valley Dr, Doylestown",
  description:
    "A large brick-and-stone colonial in Doylestown with a fountain court, a two-storey great room, a curving iron stair and a lower level with theatre and bar.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2021-03-10",
      source: { system: "hdphotohub", siteId: 221818 },
    },
  ],

  address: "5780 Fox Valley Dr, Doylestown, PA",
  locality: "Doylestown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Gina Spaziano",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A grand family house approached around a fountain: a sweeping iron-railed stair, a two-storey great room with a stone fireplace, a cherry kitchen with a big island, and a finished lower level with a home theatre, gym and bar.",
  ],

  images: [
    image("main", "01-front.jpg", "The house and its fountain court"),
    image("main", "02-aerial.jpg", "The house and grounds from the air"),
    image("main", "03-foyer.jpg", "The curving stair"),
    image("main", "04-study.jpg", "The study"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-great-room.jpg", "The two-storey great room"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-primary-bath.jpg", "The primary bath"),
    image("main", "09-theater.jpg", "The home theatre"),
    image("main", "10-bar.jpg", "The lower-level bar"),
  ],
};
