import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/8201-fenton-rd-glenside";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/8201-fenton-rd-glenside/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/8201-fenton-rd-glenside.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "8201-fenton-rd-glenside",
  title: "8201 Fenton Rd, Glenside",
  description:
    "A historic stone manor in Glenside — a curving stair, a dining room wrapped in a scenic mural, a double gallery and a pool garden.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2022-01-14",
      source: { system: "hdphotohub", siteId: 451328 },
    },
  ],

  address: "8201 Fenton Rd, Glenside, PA",
  locality: "Glenside, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Ryan Cortez",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A grand old stone house with outbuildings, shot from the forecourt to the attic. Inside: an oval stair hall, arched window seats, a dining room papered in a hand-painted scenic mural; outside, a double-decker gallery, terraces and a pool with a spa.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone manor and its forecourt"),
    image("main", "02-garden-front.jpg", "The garden front"),
    image("main", "03-rear.jpg", "The double gallery"),
    image("main", "04-pool.jpg", "The pool and spa"),
    image("main", "05-aerial.jpg", "The estate from the air"),
    image("main", "06-hall.jpg", "The entrance hall and stair"),
    image("main", "07-stair.jpg", "The stair from above"),
    image("main", "08-window-seat.jpg", "The arched window seat"),
    image("main", "09-mural.jpg", "The dining room mural"),
    image("main", "10-study.jpg", "The beamed sitting room"),
  ],
};
