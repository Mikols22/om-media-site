import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/10-lane-of-acres-haddonfield";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/10-lane-of-acres-haddonfield/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/10-lane-of-acres-haddonfield.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "10-lane-of-acres-haddonfield",
  title: "10 Lane of Acres, Haddonfield",
  description:
    "A new house rising on Lane of Acres in Haddonfield — the wooded lot, the frame going up, and the town and golf course around it from the air.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2020-11-04",
      source: { system: "hdphotohub", siteId: 166689 },
    },
  ],

  address: "10 Lane of Acres, Haddonfield, NJ",
  locality: "Haddonfield, NJ",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Caryn Black",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A listing for a house still under construction: the drone shows the lot among old trees beside the golf course and the town beyond, and the ground shots follow the frame as it goes up.",
  ],

  images: [
    image("main", "01-aerial.jpg", "The lot among the trees and fairways"),
    image("main", "02-town.jpg", "Haddonfield from above"),
    image("main", "03-lane.jpg", "The lane in autumn"),
    image("main", "04-golf.jpg", "The golf course next door"),
    image("main", "05-site.jpg", "The site from the air"),
    image("main", "06-framing.jpg", "The house in frame"),
    image("main", "07-framing-2.jpg", "The framing from the yard"),
    image("main", "08-framing-3.jpg", "The frame against the trees"),
  ],
};
