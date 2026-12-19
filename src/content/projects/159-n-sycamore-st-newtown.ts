import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/159-n-sycamore-st-newtown";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/159-n-sycamore-st-newtown/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/159-n-sycamore-st-newtown.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "159-n-sycamore-st-newtown",
  title: "159 N Sycamore St, Newtown",
  description:
    "A historic building on a corner in Newtown borough — beamed rooms, brick chimneys, built-ins and a sunroom.",
  type: "Real Estate",

  shoots: [
    {
      id: "main",
      date: "2024-06-13",
      source: { system: "hdphotohub", siteId: 1530603 },
    },
  ],

  address: "159 N Sycamore St, Newtown, PA",
  locality: "Newtown, PA",

  industries: ["real-estate"],
  services: ["Architectural photography", "Interior photography", "Aerial photography"],

  credits: [
    {
      name: "Madeline Jones",
      role: "Listing Agent",
    },
  ],

  intro: [
    "A historic building in the middle of town, marked by its plaque out front, with exposed beams, brick chimneys and a lot of original woodwork. The aerials show its corner position in the borough.",
  ],

  images: [
    image("main", "01-corner.jpg", "The building on its corner"),
    image("main", "02-plaque.jpg", "The historic marker"),
    image("main", "03-main-room.jpg", "The main room under its beams"),
    image("main", "04-upper-room.jpg", "The upper room and brick chimney"),
    image("main", "05-fireplace-room.jpg", "The room with built-ins and a fireplace"),
    image("main", "06-sunroom.jpg", "The sunroom"),
    image("main", "07-built-ins.jpg", "Built-in shelving around the fireplace"),
    image("main", "08-rear.jpg", "The back of the building"),
    image("main", "09-aerial.jpg", "The building in town from the air"),
  ],
};
