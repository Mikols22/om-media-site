import { getAssetUrl } from "@/lib/assets";
import type { Project, ProjectImage } from "@/content/projects/types";

const PREFIX = "Galleries/projects/modern-house-avalon-herlan";

function image(shoot: string, file: string, alt: string): ProjectImage {
  return {
    src: getAssetUrl(`${PREFIX}/${shoot}/${file}`, `/images/projects/modern-house-avalon-herlan/${shoot}/${file}`),
    alt,
    shootId: shoot,
  };
}

/** Generated from project-selections/modern-house-avalon-herlan.json — edit that, then re-run
 *  scripts/generate-project-pages.mjs. Source: CRM project undefined. */
export const project: Project = {
  slug: "modern-house-avalon-herlan",
  title: "A Modern Grey House — Avalon",
  description:
    "Architectural and interior photography of a modern grey house in Avalon, NJ, designed by Asher + Slaunwhite with interiors by Outside Interiors, photographed by OM Media.",
  type: "Commercial",

  shoots: [
    {
      id: "main",
      label: "May 2023",
      date: "2023-05-03",
      source: { system: "hdphotohub", siteId: 1034274 },
    },
    {
      id: "s876090",
      label: "May 2023",
      date: "2023-05-03",
      source: { system: "hdphotohub", siteId: 876090 },
    },
  ],

  locality: "Avalon, NJ",

  industries: ["architecture", "interior-design"],
  services: ["Architectural photography", "Interior photography"],

  credits: [
    {
      name: "Susan Asher",
      role: "Architect",
      company: "Asher + Slaunwhite Architects",
    },
    {
      name: "Outside Interiors",
      role: "Interior Designer",
    },
  ],

  intro: [
    "OM Media photographed this Avalon house in May 2023.",
    "Dark cladding and crisp cubic forms outside give way to white rooms under exposed timber trusses, a marble kitchen and a rear deck with a pool and fire pit.",
  ],

  images: [
    image("main", "01-photo-01.jpg", "Modern grey two-storey house with dark cladding and an attached garage under a blue sky in Avalon"),
    image("main", "02-photo-02.jpg", "Front entry steps leading up to the dark-clad facade"),
    image("main", "03-photo-03.jpg", "Corner view of the modern grey house and its landscaped front yard"),
    image("main", "04-photo-04.jpg", "Entry wall with the house name ELEVEN beside the front door"),
    image("main", "05-photo-05.jpg", "Living area with a surfboard artwork on a dark feature wall"),
    image("main", "06-photo-06.jpg", "Open living and dining room under exposed timber roof trusses with tall windows"),
    image("main", "07-photo-07.jpg", "White kitchen with a marble-clad island and pendant lights"),
    image("main", "08-photo-08.jpg", "Glass doors opening from the living space onto the deck"),
    image("s876090", "01-photo-01.jpg", "Street view of the grey modern house among neighbouring shore homes"),
    image("s876090", "02-photo-02.jpg", "Rear deck with a pool, fire pit and lounge seating"),
    image("s876090", "03-photo-03.jpg", "Sculptural driftwood artwork lit in a wall niche"),
    image("s876090", "04-photo-04.jpg", "Bathroom with a frameless glass shower and pale tile"),
    image("s876090", "05-photo-05.jpg", "Great room with a dining table beneath timber trusses and a statement pendant"),
    image("s876090", "06-photo-06.jpg", "White marble kitchen island seen from the dining area"),
    image("s876090", "07-photo-07.jpg", "Abstract black-and-white artwork on a white wall"),
    image("s876090", "08-photo-08.jpg", "Surfboard artwork detail against a dark wall"),
  ],
};
