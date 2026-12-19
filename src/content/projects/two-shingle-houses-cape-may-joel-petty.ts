import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/two-shingle-houses-cape-may-joel-petty";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/two-shingle-houses-cape-may-joel-petty/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/two-shingle-houses-cape-may-joel-petty.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "two-shingle-houses-cape-may-joel-petty",
  title: "Two Shingle Houses — Cape May",
  description:
    "Two Cape May houses by Joel Petty Architect — a cedar-shingled gambrel on the beach block, and a white farmhouse renovation.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      date: "2021-04-29",
      source: { system: "hdphotohub", siteId: 256125 },
    },
  ],

  locality: "Cape May, NJ",

  industries: ["architecture"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Joel Petty",
      role: "Architect",
      company: "Joel Petty Architect",
    },
  ],

  intro: [
    "The first house is classic Cape May shingle style, a big gambrel in weathered cedar with a carriage house behind and a screened porch facing the ocean; the second is a white farmhouse given a new kitchen and an open stair.",
    "Both are shot square on from the street, because their façades are the point, and inside the frames favour what the architect changed: the screened porch, the timber-lined kitchen, and a stair photographed up its well.",
  ],

  images: [
    image("main", "01-shingle-house.jpg", "The cedar-shingled house from the street"),
    image("main", "02-shingle-corner.jpg", "The house from the corner"),
    image("main", "03-carriage-house.jpg", "The carriage house and its hammock"),
    image("main", "04-porch.jpg", "The screened porch"),
    image("main", "05-family-room.jpg", "The family room in navy"),
    image("main", "06-kitchen.jpg", "The kitchen in wood and white"),
    image("main", "07-farmhouse.jpg", "The white farmhouse"),
    image("main", "08-farmhouse-dining.jpg", "The farmhouse dining room"),
    image("main", "09-farmhouse-kitchen.jpg", "The farmhouse kitchen"),
    image("main", "10-stair.jpg", "Looking up the stair"),
  ],
};
