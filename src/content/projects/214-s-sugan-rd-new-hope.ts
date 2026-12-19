import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/214-s-sugan-rd-new-hope";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/214-s-sugan-rd-new-hope/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/214-s-sugan-rd-new-hope.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "214-s-sugan-rd-new-hope",
  title: "214 S Sugan Rd, New Hope",
  description:
    "A stone and clapboard colonial in New Hope with a pool, a garden, a finished lower level with a bar and library, and a big kitchen.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      label: "Interiors",
      date: "2023-10-20",
      source: { system: "hdphotohub", siteId: 1178183 },
    },
    {
      id: "shoot-2",
      label: "Exteriors",
      date: "2023-10-13",
      source: { system: "hdphotohub", siteId: 1176770 },
    },
  ],

  address: "214 S Sugan Rd, New Hope, PA",
  locality: "New Hope, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Dana Lansing",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A family house on a planted lot, shot in full autumn colour. Inside it is warm and lived-in — a two-storey foyer, a family room around a stone fireplace, a big cherry kitchen — and the lower level adds a bar and a library.",
  ],

  images: [
    image("main", "01-front.jpg", "The stone and clapboard colonial"),
    image("main", "02-aerial.jpg", "The house and pool from above"),
    image("main", "03-foyer.jpg", "The foyer and stair"),
    image("main", "04-family-room.jpg", "The family room"),
    image("main", "05-dining.jpg", "The dining room"),
    image("main", "06-living-room.jpg", "The living room and stone fireplace"),
    image("main", "07-kitchen.jpg", "The kitchen"),
    image("main", "08-lower-level.jpg", "The lower-level bar and library"),
    image("main", "09-garden.jpg", "The garden"),
    image("main", "10-rear.jpg", "The back of the house"),
    image("shoot-2", "01-aerial.jpg", "The house, pool and gardens from the air in autumn"),
    image("shoot-2", "02-pool.jpg", "The pool and its terrace"),
    image("shoot-2", "03-patio.jpg", "The patio and awning at the back of the house"),
  ],
};
